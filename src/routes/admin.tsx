import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { BarChart3, FileSearch, LogOut, PieChart as PieIcon, Plus, Search, Trash2, Users } from "lucide-react";
import {
  Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart, ResponsiveContainer,
  Tooltip, XAxis, YAxis,
} from "recharts";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { toast } from "sonner";
import { CATEGORIES, type Scheme, type SchemeCategory } from "@/lib/schemes";
import { isAdmin, setAdmin, useSchemes, useSearchLog } from "@/lib/store";

export const Route = createFileRoute("/admin")({ component: AdminPage });

function AdminPage() {
  const [authed, setAuthed] = useState(false);
  useEffect(() => setAuthed(isAdmin()), []);
  if (!authed) return <Login onSuccess={() => setAuthed(true)} />;
  return <Dashboard onLogout={() => { setAdmin(false); setAuthed(false); }} />;
}

function Login({ onSuccess }: { onSuccess: () => void }) {
  const [u, setU] = useState("");
  const [p, setP] = useState("");
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (u === "admin" && p === "admin123") {
      setAdmin(true); onSuccess();
      toast.success("Welcome, admin");
    } else toast.error("Invalid credentials. Try admin / admin123");
  };
  return (
    <div className="mx-auto grid min-h-[70vh] max-w-md place-items-center px-4 py-10">
      <Card className="w-full">
        <CardHeader>
          <CardTitle>Admin Login</CardTitle>
          <p className="text-sm text-muted-foreground">Demo: <code>admin / admin123</code></p>
        </CardHeader>
        <CardContent>
          <form onSubmit={submit} className="space-y-3">
            <div><Label>Username</Label><Input value={u} onChange={(e) => setU(e.target.value)} /></div>
            <div><Label>Password</Label><Input type="password" value={p} onChange={(e) => setP(e.target.value)} /></div>
            <Button className="w-full" type="submit">Sign in</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

const COLORS = ["#0f1b3d", "#FF9933", "#138808", "#3b82f6", "#8b5cf6", "#ec4899", "#14b8a6", "#f59e0b"];

function Dashboard({ onLogout }: { onLogout: () => void }) {
  const { schemes, addScheme, updateScheme, deleteScheme, reset } = useSchemes();
  const { logs, clear } = useSearchLog();
  const [q, setQ] = useState("");
  const [editing, setEditing] = useState<Scheme | null>(null);
  const [open, setOpen] = useState(false);

  const filtered = schemes.filter((s) => s.name.toLowerCase().includes(q.toLowerCase()));

  const byCategory = useMemo(() => {
    return CATEGORIES.map((c) => ({ name: c, value: schemes.filter((s) => s.category === c).length }))
      .filter((x) => x.value > 0);
  }, [schemes]);

  const popular = useMemo(() => {
    const counts: Record<string, number> = {};
    logs.forEach((l) => l.matchedIds.forEach((id) => (counts[id] = (counts[id] || 0) + 1)));
    return schemes
      .map((s) => ({ name: s.name.split(" ").slice(0, 3).join(" "), count: counts[s.id] || 0 }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);
  }, [logs, schemes]);

  const totalUsers = logs.length;
  const totalEligibilityHits = logs.reduce((a, l) => a + l.matchedIds.length, 0);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="flex items-center justify-between">
        <div>
          <Badge variant="outline">Admin Dashboard</Badge>
          <h1 className="mt-2 text-3xl font-bold">Sachivalayam Control Panel</h1>
        </div>
        <Button variant="outline" onClick={onLogout}><LogOut className="mr-2 h-4 w-4" /> Log out</Button>
      </div>

      {/* KPIs */}
      <div className="mt-6 grid gap-4 md:grid-cols-4">
        {[
          { label: "Total Schemes", value: schemes.length, icon: FileSearch },
          { label: "Total Searches", value: totalUsers, icon: Users },
          { label: "Eligibility Hits", value: totalEligibilityHits, icon: BarChart3 },
          { label: "Categories", value: new Set(schemes.map((s) => s.category)).size, icon: PieIcon },
        ].map((k) => {
          const Icon = k.icon;
          return (
            <Card key={k.label}>
              <CardContent className="flex items-center justify-between p-6">
                <div>
                  <div className="text-sm text-muted-foreground">{k.label}</div>
                  <div className="text-3xl font-bold">{k.value}</div>
                </div>
                <div className="grid h-10 w-10 place-items-center rounded-md bg-saffron/15 text-primary"><Icon className="h-5 w-5" /></div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts */}
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Category Distribution</CardTitle></CardHeader>
          <CardContent style={{ height: 280 }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie data={byCategory} dataKey="value" nameKey="name" innerRadius={50} outerRadius={90}>
                  {byCategory.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Most Recommended Schemes</CardTitle></CardHeader>
          <CardContent style={{ height: 280 }}>
            <ResponsiveContainer>
              <BarChart data={popular}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} interval={0} angle={-15} textAnchor="end" height={60} />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="count" fill="#FF9933" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Schemes CRUD */}
      <Card className="mt-6">
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <CardTitle>Manage Schemes</CardTitle>
          <div className="flex gap-2">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input className="w-64 pl-9" placeholder="Search schemes..." value={q} onChange={(e) => setQ(e.target.value)} />
            </div>
            <Button variant="outline" onClick={reset}>Reset</Button>
            <Dialog open={open} onOpenChange={(v) => { setOpen(v); if (!v) setEditing(null); }}>
              <DialogTrigger asChild>
                <Button onClick={() => setEditing(null)}><Plus className="mr-1 h-4 w-4" /> Add</Button>
              </DialogTrigger>
              <SchemeDialog
                key={editing?.id ?? "new"}
                initial={editing}
                onSave={(s) => {
                  if (editing) { updateScheme(s); toast.success("Scheme updated"); }
                  else { addScheme(s); toast.success("Scheme added"); }
                  setOpen(false); setEditing(null);
                }}
              />
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Max Income</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((s) => (
                <TableRow key={s.id}>
                  <TableCell className="font-medium">{s.name}</TableCell>
                  <TableCell><Badge variant="outline">{s.category}</Badge></TableCell>
                  <TableCell>{s.eligibility.maxIncome ? `₹${s.eligibility.maxIncome.toLocaleString()}` : "—"}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" onClick={() => { setEditing(s); setOpen(true); }}>Edit</Button>
                    <Button variant="ghost" size="sm" onClick={() => { deleteScheme(s.id); toast.success("Deleted"); }}>
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Recent activity */}
      <Card className="mt-6">
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <CardTitle>Recent Citizen Searches</CardTitle>
          <Button variant="ghost" size="sm" onClick={clear}>Clear</Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>When</TableHead>
                <TableHead>Citizen</TableHead>
                <TableHead>District</TableHead>
                <TableHead>Income</TableHead>
                <TableHead>Matches</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {logs.slice(0, 10).map((l) => (
                <TableRow key={l.id}>
                  <TableCell className="text-xs">{new Date(l.at).toLocaleString()}</TableCell>
                  <TableCell>{l.citizen.name} ({l.citizen.age})</TableCell>
                  <TableCell>{l.citizen.district}</TableCell>
                  <TableCell>₹{l.citizen.income.toLocaleString()}</TableCell>
                  <TableCell><Badge className="bg-india-green text-india-green-foreground">{l.matchedIds.length}</Badge></TableCell>
                </TableRow>
              ))}
              {logs.length === 0 && (
                <TableRow><TableCell colSpan={5} className="py-6 text-center text-muted-foreground">No searches yet. Run an eligibility check to populate this.</TableCell></TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

function SchemeDialog({ initial, onSave }: { initial: Scheme | null; onSave: (s: Scheme) => void }) {
  const [s, setS] = useState<Scheme>(initial ?? {
    id: crypto.randomUUID(),
    name: "", category: "Education",
    benefits: "", documents: [], applicationLink: "", process: "",
    eligibility: {},
  });
  const [docs, setDocs] = useState((initial?.documents ?? []).join(", "));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!s.name.trim() || !s.benefits.trim()) { toast.error("Name & benefits required"); return; }
    onSave({ ...s, documents: docs.split(",").map((x) => x.trim()).filter(Boolean) });
  };

  return (
    <DialogContent className="max-h-[90vh] overflow-y-auto">
      <DialogHeader><DialogTitle>{initial ? "Edit Scheme" : "Add Scheme"}</DialogTitle></DialogHeader>
      <form onSubmit={submit} className="grid gap-3">
        <div><Label>Name</Label><Input value={s.name} onChange={(e) => setS({ ...s, name: e.target.value })} /></div>
        <div>
          <Label>Category</Label>
          <Select value={s.category} onValueChange={(v) => setS({ ...s, category: v as SchemeCategory })}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>{CATEGORIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
          </Select>
        </div>
        <div><Label>Benefits</Label><Textarea value={s.benefits} onChange={(e) => setS({ ...s, benefits: e.target.value })} /></div>
        <div><Label>Documents (comma separated)</Label><Input value={docs} onChange={(e) => setDocs(e.target.value)} /></div>
        <div><Label>Application Link</Label><Input value={s.applicationLink} onChange={(e) => setS({ ...s, applicationLink: e.target.value })} /></div>
        <div><Label>Process</Label><Textarea value={s.process} onChange={(e) => setS({ ...s, process: e.target.value })} /></div>
        <div className="grid grid-cols-2 gap-3">
          <div><Label>Min Age</Label><Input type="number" value={s.eligibility.minAge ?? ""} onChange={(e) => setS({ ...s, eligibility: { ...s.eligibility, minAge: e.target.value ? Number(e.target.value) : undefined } })} /></div>
          <div><Label>Max Age</Label><Input type="number" value={s.eligibility.maxAge ?? ""} onChange={(e) => setS({ ...s, eligibility: { ...s.eligibility, maxAge: e.target.value ? Number(e.target.value) : undefined } })} /></div>
          <div className="col-span-2"><Label>Max Income (₹)</Label><Input type="number" value={s.eligibility.maxIncome ?? ""} onChange={(e) => setS({ ...s, eligibility: { ...s.eligibility, maxIncome: e.target.value ? Number(e.target.value) : undefined } })} /></div>
        </div>
        <Button type="submit">Save scheme</Button>
      </form>
    </DialogContent>
  );
}
