import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, ExternalLink } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CATEGORIES, type SchemeCategory } from "@/lib/schemes";
import { useSchemes } from "@/lib/store";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/schemes")({ component: SchemesPage });

function SchemesPage() {
  const { t } = useI18n();
  const { schemes } = useSchemes();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<SchemeCategory | "all">("all");

  const filtered = useMemo(() => {
    const term = q.toLowerCase();
    return schemes.filter(
      (s) =>
        (cat === "all" || s.category === cat) &&
        (!term ||
          s.name.toLowerCase().includes(term) ||
          s.benefits.toLowerCase().includes(term) ||
          s.category.toLowerCase().includes(term))
    );
  }, [schemes, q, cat]);

  // Autocomplete suggestions
  const suggestions = useMemo(() => {
    if (!q) return [];
    return schemes
      .filter((s) => s.name.toLowerCase().includes(q.toLowerCase()))
      .slice(0, 5);
  }, [schemes, q]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <div className="text-center">
        <Badge variant="outline">{t("schemes")}</Badge>
        <h1 className="mt-3 text-3xl font-bold md:text-4xl">All Government Schemes</h1>
        <p className="mt-2 text-muted-foreground">Search and filter from {schemes.length} active schemes.</p>
      </div>

      <div className="mt-8 flex flex-col gap-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder={t("search")}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="pl-9"
            list="scheme-suggestions"
          />
          <datalist id="scheme-suggestions">
            {suggestions.map((s) => <option key={s.id} value={s.name} />)}
          </datalist>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button size="sm" variant={cat === "all" ? "default" : "outline"} onClick={() => setCat("all")}>
            {t("filterAll")}
          </Button>
          {CATEGORIES.map((c) => (
            <Button key={c} size="sm" variant={cat === c ? "default" : "outline"} onClick={() => setCat(c)}>
              {c}
            </Button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((s) => (
          <Card key={s.id} className="group transition hover:-translate-y-1 hover:shadow-xl">
            <CardContent className="p-6">
              <Badge className="bg-saffron/15 text-foreground">{s.category}</Badge>
              <h3 className="mt-3 font-semibold">{s.name}</h3>
              <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{s.benefits}</p>
              <div className="mt-3 text-xs text-muted-foreground">
                <span className="font-semibold">Docs:</span> {s.documents.slice(0, 2).join(", ")}
                {s.documents.length > 2 && ` +${s.documents.length - 2}`}
              </div>
              <Button asChild variant="link" className="mt-2 px-0">
                <a href={s.applicationLink} target="_blank" rel="noreferrer">
                  Apply <ExternalLink className="ml-1 h-3 w-3" />
                </a>
              </Button>
            </CardContent>
          </Card>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full py-20 text-center text-muted-foreground">No schemes match your search.</div>
        )}
      </div>
    </div>
  );
}
