import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { z } from "zod";
import { Award, CheckCircle2, Download, ExternalLink, FileText, Mic, Sparkles, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";
import { useI18n } from "@/lib/i18n";
import { AP_DISTRICTS, matchSchemes, type Citizen, type MatchResult } from "@/lib/schemes";
import { useSchemes, logSearchOnce } from "@/lib/store";

export const Route = createFileRoute("/check")({ component: CheckPage });

const schema = z.object({
  name: z.string().trim().min(2).max(80),
  age: z.coerce.number().int().min(1).max(120),
  gender: z.enum(["Male", "Female", "Other"]),
  occupation: z.string().min(1),
  income: z.coerce.number().min(0).max(100_000_000),
  education: z.string().min(1),
  category: z.string().min(1),
  disability: z.boolean(),
  farmer: z.boolean(),
  student: z.boolean(),
  widow: z.boolean(),
  senior: z.boolean(),
  district: z.string().min(1),
});

const OCCUPATIONS = ["Farmer", "Student", "Daily Wage", "Driver", "Auto Driver", "Cab Driver", "Government Employee", "Private Employee", "Self Employed", "Homemaker", "Unemployed", "Retired"];
const EDUCATION = ["No formal education", "Primary", "Secondary", "Intermediate", "Graduate", "Post Graduate"];
const CATEGORIES = ["OC", "BC", "SC", "ST", "Minority"];

function CheckPage() {
  const { t } = useI18n();
  const { schemes } = useSchemes();

  const [form, setForm] = useState<Citizen>({
    name: "", age: 0, gender: "Male", occupation: "", income: 0,
    education: "", category: "", disability: false, farmer: false,
    student: false, widow: false, senior: false, district: "",
  });
  const [results, setResults] = useState<MatchResult[] | null>(null);
  const [listening, setListening] = useState(false);

  const eligibleCount = useMemo(() => results?.filter((r) => r.score === 100).length ?? 0, [results]);
  const overallScore = useMemo(() => {
    if (!results || !results.length) return 0;
    return Math.round(results.reduce((a, r) => a + r.score, 0) / results.length);
  }, [results]);

  const update = <K extends keyof Citizen>(k: K, v: Citizen[K]) => setForm((f) => ({ ...f, [k]: v }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      toast.error("Please fill all required fields correctly.");
      return;
    }
    const res = matchSchemes(parsed.data as Citizen, schemes);
    setResults(res);
    logSearchOnce({
      id: crypto.randomUUID(), at: Date.now(),
      citizen: parsed.data as Citizen,
      matchedIds: res.filter((r) => r.score === 100).map((r) => r.scheme.id),
    });
    toast.success(`Found ${res.filter((r) => r.score === 100).length} fully eligible schemes`);
    setTimeout(() => document.getElementById("results")?.scrollIntoView({ behavior: "smooth" }), 50);
  };

  const startVoice = () => {
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) { toast.error("Voice input not supported in this browser"); return; }
    const r = new SR();
    r.lang = "en-IN";
    r.onstart = () => setListening(true);
    r.onend = () => setListening(false);
    r.onresult = (e: any) => update("name", e.results[0][0].transcript);
    r.start();
  };

  const downloadPdf = () => {
    if (!results) return;
    const eligible = results.filter((r) => r.score === 100);
    const w = window.open("", "_blank");
    if (!w) return;
    w.document.write(`<!doctype html><html><head><title>Eligible Schemes - ${form.name}</title>
      <style>
        body{font-family:system-ui;padding:32px;color:#0f1b3d}
        h1{border-bottom:3px solid #FF9933;padding-bottom:8px}
        .scheme{border:1px solid #ddd;border-radius:8px;padding:16px;margin:12px 0}
        .tag{display:inline-block;background:#138808;color:#fff;padding:2px 8px;border-radius:4px;font-size:12px}
        ul{margin:8px 0}
        @media print{.no-print{display:none}}
      </style></head><body>
      <h1>Eligible Government Schemes</h1>
      <p><b>Citizen:</b> ${form.name} · Age ${form.age} · ${form.district}</p>
      <p>Total eligible schemes: <b>${eligible.length}</b></p>
      ${eligible.map((r) => `
        <div class="scheme">
          <div><span class="tag">${r.scheme.category}</span></div>
          <h3>${r.scheme.name}</h3>
          <p><b>Benefits:</b> ${r.scheme.benefits}</p>
          <p><b>Documents:</b> ${r.scheme.documents.join(", ")}</p>
          <p><b>Process:</b> ${r.scheme.process}</p>
          <p><b>Apply:</b> ${r.scheme.applicationLink}</p>
        </div>
      `).join("")}
      <button class="no-print" onclick="window.print()">Print / Save as PDF</button>
      </body></html>`);
    w.document.close();
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <div className="mb-8 text-center">
        <Badge variant="outline">{t("checkNow")}</Badge>
        <h1 className="mt-3 text-3xl font-bold md:text-4xl">Tell us about you — see your schemes</h1>
        <p className="mt-2 text-muted-foreground">Your details stay on this device. No account needed.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <Card className="h-fit">
          <CardHeader>
            <CardTitle>{t("yourDetails")}</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={submit} className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <Label htmlFor="name">{t("fullName")}</Label>
                <div className="mt-1 flex gap-2">
                  <Input id="name" value={form.name} onChange={(e) => update("name", e.target.value)} required maxLength={80} />
                  <Button type="button" variant="outline" size="icon" onClick={startVoice} title="Voice input">
                    <Mic className={listening ? "h-4 w-4 animate-pulse text-destructive" : "h-4 w-4"} />
                  </Button>
                </div>
              </div>

              <div>
                <Label htmlFor="age">{t("age")}</Label>
                <Input id="age" type="number" min={1} max={120} value={form.age || ""} onChange={(e) => update("age", Number(e.target.value))} required />
              </div>
              <div>
                <Label>{t("gender")}</Label>
                <Select value={form.gender} onValueChange={(v) => update("gender", v as any)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Male">Male</SelectItem>
                    <SelectItem value="Female">Female</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>{t("occupation")}</Label>
                <Select value={form.occupation} onValueChange={(v) => update("occupation", v)}>
                  <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                  <SelectContent>{OCCUPATIONS.map((o) => <SelectItem key={o} value={o}>{o}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="income">{t("income")}</Label>
                <Input id="income" type="number" min={0} value={form.income || ""} onChange={(e) => update("income", Number(e.target.value))} required />
              </div>

              <div>
                <Label>{t("education")}</Label>
                <Select value={form.education} onValueChange={(v) => update("education", v)}>
                  <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                  <SelectContent>{EDUCATION.map((o) => <SelectItem key={o} value={o}>{o}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div>
                <Label>{t("category")}</Label>
                <Select value={form.category} onValueChange={(v) => update("category", v)}>
                  <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                  <SelectContent>{CATEGORIES.map((o) => <SelectItem key={o} value={o}>{o}</SelectItem>)}</SelectContent>
                </Select>
              </div>

              <div className="col-span-2">
                <Label>{t("district")}</Label>
                <Select value={form.district} onValueChange={(v) => update("district", v)}>
                  <SelectTrigger><SelectValue placeholder="Select district" /></SelectTrigger>
                  <SelectContent>{AP_DISTRICTS.map((o) => <SelectItem key={o} value={o}>{o}</SelectItem>)}</SelectContent>
                </Select>
              </div>

              <div className="col-span-2 grid grid-cols-2 gap-3 rounded-lg border bg-secondary/40 p-3 sm:grid-cols-3">
                {([["farmer", t("farmer")], ["student", t("student")], ["widow", t("widow")], ["senior", t("senior")], ["disability", t("disability")]] as const).map(([k, label]) => (
                  <label key={k} className="flex items-center gap-2 text-sm">
                    <Checkbox checked={form[k]} onCheckedChange={(v) => update(k, Boolean(v))} />
                    {label}
                  </label>
                ))}
              </div>

              <Button type="submit" className="col-span-2 mt-2" size="lg">
                <Sparkles className="mr-2 h-4 w-4" /> {t("submit")}
              </Button>
            </form>
          </CardContent>
        </Card>

        <div id="results" className="space-y-4">
          {!results ? (
            <Card className="grid h-full place-items-center border-dashed">
              <CardContent className="py-16 text-center">
                <Award className="mx-auto h-12 w-12 text-saffron" />
                <p className="mt-4 text-muted-foreground">Fill the form to see your personalised scheme matches.</p>
              </CardContent>
            </Card>
          ) : (
            <>
              <Card>
                <CardContent className="flex items-center justify-between p-6">
                  <div>
                    <div className="text-sm text-muted-foreground">{t("eligibilityScore")}</div>
                    <div className="text-3xl font-bold">{eligibleCount} fully eligible</div>
                    <div className="text-xs text-muted-foreground">Overall match: {overallScore}%</div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" onClick={downloadPdf}>
                      <Download className="mr-2 h-4 w-4" /> {t("downloadPdf")}
                    </Button>
                    <Button asChild variant="secondary">
                      <Link to="/schemes">All schemes</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {results.map((r) => (
                <Card key={r.scheme.id} className={r.score === 100 ? "border-india-green/60" : ""}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline">{r.scheme.category}</Badge>
                          {r.score === 100 && (
                            <Badge className="bg-india-green text-india-green-foreground">
                              <CheckCircle2 className="mr-1 h-3 w-3" /> Eligible
                            </Badge>
                          )}
                          {r.score > 0 && r.score < 100 && (
                            <Badge variant="secondary">Partial match</Badge>
                          )}
                        </div>
                        <h3 className="mt-2 text-lg font-bold">{r.scheme.name}</h3>
                        <p className="mt-1 text-sm text-muted-foreground">{r.scheme.benefits}</p>
                      </div>
                      <div className="w-28 text-right">
                        <div className="text-2xl font-bold">{r.score}%</div>
                        <Progress value={r.score} className="mt-1" />
                      </div>
                    </div>

                    <div className="mt-4 grid gap-3 md:grid-cols-2">
                      <div>
                        <div className="text-xs font-semibold uppercase tracking-wider text-india-green">{t("reasons")}</div>
                        <ul className="mt-1 space-y-1 text-sm">
                          {r.reasons.map((x, i) => (
                            <li key={i} className="flex items-start gap-1"><CheckCircle2 className="mt-0.5 h-3 w-3 text-india-green" /> {x}</li>
                          ))}
                        </ul>
                      </div>
                      {r.unmet.length > 0 && (
                        <div>
                          <div className="text-xs font-semibold uppercase tracking-wider text-destructive">{t("unmet")}</div>
                          <ul className="mt-1 space-y-1 text-sm">
                            {r.unmet.map((x, i) => (
                              <li key={i} className="flex items-start gap-1"><XCircle className="mt-0.5 h-3 w-3 text-destructive" /> {x}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    <div className="mt-4 grid gap-3 md:grid-cols-2">
                      <div className="rounded-lg border bg-secondary/30 p-3">
                        <div className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wider"><FileText className="h-3 w-3" /> {t("docs")}</div>
                        <div className="mt-1 text-sm">{r.scheme.documents.join(", ")}</div>
                      </div>
                      <div className="rounded-lg border bg-secondary/30 p-3">
                        <div className="text-xs font-semibold uppercase tracking-wider">{t("process")}</div>
                        <div className="mt-1 text-sm">{r.scheme.process}</div>
                      </div>
                    </div>

                    <div className="mt-4">
                      <Button asChild className="bg-saffron text-saffron-foreground hover:bg-saffron/90">
                        <a href={r.scheme.applicationLink} target="_blank" rel="noreferrer">
                          {t("applyNow")} <ExternalLink className="ml-2 h-4 w-4" />
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
