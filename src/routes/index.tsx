import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, FileSearch, Sparkles, Users, Languages, ShieldCheck, Tractor, GraduationCap, HeartPulse, Home as HomeIcon, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AnimatedCounter } from "@/components/site/AnimatedCounter";
import { useI18n } from "@/lib/i18n";
import { SEED_SCHEMES } from "@/lib/schemes";

export const Route = createFileRoute("/")({ component: Index });

function Index() {
  const { t } = useI18n();

  const stats = [
    { label: t("totalSchemes"), value: SEED_SCHEMES.length, suffix: "+", icon: FileSearch },
    { label: t("citizensBenefited"), value: 48230, icon: Users },
    { label: t("applications"), value: 12760, icon: CheckCircle2 },
    { label: t("popularScheme"), text: "Rythu Bharosa", icon: Sparkles },
  ];

  const categoryIcons: Record<string, any> = {
    Farmers: Tractor, Education: GraduationCap, Health: HeartPulse,
    Housing: HomeIcon, Employment: Wallet, Pension: ShieldCheck, Women: Sparkles, Students: GraduationCap,
  };

  return (
    <div>
      {/* HERO */}
      <section className="hero-gradient relative overflow-hidden text-primary-foreground">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-20 md:grid-cols-2 md:py-28">
          <div>
            <Badge className="bg-saffron text-saffron-foreground hover:bg-saffron/90">
              Village & Ward Sachivalayam
            </Badge>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight md:text-5xl">
              {t("heroTitle")}
            </h1>
            <p className="mt-4 max-w-xl text-base opacity-90 md:text-lg">{t("heroSub")}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="bg-saffron text-saffron-foreground hover:bg-saffron/90">
                <Link to="/check">
                  {t("checkNow")} <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white/30 bg-white/10 text-white hover:bg-white/20">
                <Link to="/schemes">{t("browseSchemes")}</Link>
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4 text-sm opacity-90">
              <span className="flex items-center gap-1"><ShieldCheck className="h-4 w-4" /> Govt. verified data</span>
              <span className="flex items-center gap-1"><Languages className="h-4 w-4" /> English + తెలుగు</span>
              <span className="flex items-center gap-1"><Sparkles className="h-4 w-4" /> Smart matching</span>
            </div>
          </div>
          <div className="relative">
            <div className="glass-card mx-auto w-full max-w-md rounded-2xl border border-white/20 p-6 text-foreground shadow-2xl">
              <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Live preview</div>
              <div className="mt-2 text-lg font-bold">Your Eligibility Snapshot</div>
              <div className="mt-4 space-y-3">
                {SEED_SCHEMES.slice(0, 3).map((s) => (
                  <div key={s.id} className="flex items-center justify-between rounded-lg border bg-background/60 p-3">
                    <div>
                      <div className="text-sm font-semibold">{s.name}</div>
                      <div className="text-xs text-muted-foreground">{s.category}</div>
                    </div>
                    <Badge className="bg-india-green text-india-green-foreground">Eligible</Badge>
                  </div>
                ))}
              </div>
              <Button asChild className="mt-5 w-full">
                <Link to="/check">Get my real list <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="border-b bg-card">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-12 md:grid-cols-4">
          {stats.map((s, i) => {
            const Icon = s.icon;
            return (
              <Card key={i} className="border-0 bg-transparent shadow-none">
                <CardContent className="p-0">
                  <Icon className="h-6 w-6 text-saffron" />
                  <div className="mt-3 text-3xl font-extrabold tracking-tight">
                    {"value" in s && typeof s.value === "number"
                      ? <AnimatedCounter value={s.value} suffix={s.suffix ?? ""} />
                      : s.text}
                  </div>
                  <div className="text-sm text-muted-foreground">{s.label}</div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="mx-auto max-w-7xl px-4 py-20">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <Badge variant="outline">{t("about")}</Badge>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">A citizen-first welfare discovery tool</h2>
            <p className="mt-4 text-muted-foreground">
              Built as a community service project for the Village/Ward Sachivalayam ecosystem, this
              platform helps citizens stop guessing and start applying. Enter your details once — we
              match you to every state and central scheme you actually qualify for.
            </p>
            <ul className="mt-6 space-y-3">
              {["Smart eligibility engine with explainable reasons",
                "Bilingual interface (English + Telugu)",
                "Offline-friendly, mobile-first design",
                "PDF export of your eligible schemes"].map((x) => (
                <li key={x} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 text-india-green" />
                  <span>{x}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {Object.entries(categoryIcons).map(([cat, Icon]: any) => (
              <Card key={cat} className="transition hover:-translate-y-1 hover:shadow-lg">
                <CardContent className="p-6">
                  <Icon className="h-8 w-8 text-primary" />
                  <div className="mt-3 font-semibold">{cat}</div>
                  <div className="text-xs text-muted-foreground">
                    {SEED_SCHEMES.filter((s) => s.category === cat).length} schemes
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* HOW */}
      <section id="how" className="bg-secondary">
        <div className="mx-auto max-w-7xl px-4 py-20">
          <div className="text-center">
            <Badge variant="outline">{t("how")}</Badge>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">Three steps to your scheme list</h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              { n: "01", t: "Fill your details", d: "Age, income, occupation, category — under a minute." },
              { n: "02", t: "Smart matching", d: "Our engine compares you against every scheme's criteria." },
              { n: "03", t: "Apply with confidence", d: "Get docs, process & official links for each match." },
            ].map((s) => (
              <Card key={s.n} className="relative overflow-hidden">
                <CardContent className="p-6">
                  <div className="text-6xl font-black text-saffron/30">{s.n}</div>
                  <div className="mt-2 text-lg font-semibold">{s.t}</div>
                  <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* SCHEMES PREVIEW */}
      <section id="schemes" className="mx-auto max-w-7xl px-4 py-20">
        <div className="flex items-end justify-between">
          <div>
            <Badge variant="outline">{t("schemes")}</Badge>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">Featured government schemes</h2>
          </div>
          <Button asChild variant="ghost">
            <Link to="/schemes">View all <ArrowRight className="ml-1 h-4 w-4" /></Link>
          </Button>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {SEED_SCHEMES.slice(0, 6).map((s) => (
            <Card key={s.id} className="group transition hover:-translate-y-1 hover:shadow-xl">
              <CardContent className="p-6">
                <Badge className="bg-saffron/15 text-saffron-foreground">{s.category}</Badge>
                <h3 className="mt-3 font-semibold">{s.name}</h3>
                <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{s.benefits}</p>
                <a href={s.applicationLink} target="_blank" rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary group-hover:underline">
                  Official link <ArrowRight className="h-3 w-3" />
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-16 text-center">
          <h2 className="text-3xl font-bold md:text-4xl">Ready to discover your benefits?</h2>
          <p className="max-w-2xl opacity-90">
            Join thousands of citizens who've already found schemes they didn't know existed.
          </p>
          <Button asChild size="lg" className="mt-2 bg-saffron text-saffron-foreground hover:bg-saffron/90">
            <Link to="/check">{t("checkNow")} <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
