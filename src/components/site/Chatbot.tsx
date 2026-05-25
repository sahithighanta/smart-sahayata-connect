import { useState } from "react";
import { MessageCircle, Send, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SEED_SCHEMES } from "@/lib/schemes";

type Msg = { role: "user" | "bot"; text: string };

function answer(q: string): string {
  const s = q.toLowerCase();
  const hit = SEED_SCHEMES.find((x) => s.includes(x.name.toLowerCase().split(" ")[0].toLowerCase()));
  if (hit) return `${hit.name}: ${hit.benefits} Apply at ${hit.applicationLink}`;
  if (/farmer|rythu|రైతు/.test(s)) return "Farmers can apply for YSR Rythu Bharosa (₹13,500/yr). Use the eligibility checker for the full list.";
  if (/student|scholar|విద్యా/.test(s)) return "Students with low income are eligible for Jagananna Vidya Deevena (full tuition reimbursement).";
  if (/pension|వృద్ధ/.test(s)) return "Seniors (60+), widows and PwDs get YSR Pension Kanuka up to ₹3,000/month.";
  if (/women|ఆడ|మహిళ/.test(s)) return "Women have YSR Aasara, YSR Cheyutha and Amma Vodi schemes. Run the eligibility check to see your matches.";
  if (/document|docs|పత్రాలు/.test(s)) return "Most schemes need: Aadhaar, bank passbook, income/caste certificate. Specific schemes list extra docs.";
  return "Try asking about Rythu Bharosa, Amma Vodi, Aarogyasri, pensions, or documents. Or click 'Check My Eligibility' to get personalised matches.";
}

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    { role: "bot", text: "Namaste! I'm your scheme assistant. Ask me about any AP government scheme." },
  ]);
  const [input, setInput] = useState("");

  const send = () => {
    if (!input.trim()) return;
    const q = input.trim();
    setMsgs((m) => [...m, { role: "user", text: q }, { role: "bot", text: answer(q) }]);
    setInput("");
  };

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 grid h-14 w-14 place-items-center rounded-full bg-saffron text-saffron-foreground shadow-2xl transition hover:scale-110"
        aria-label="Open chat"
      >
        {open ? <X /> : <MessageCircle />}
      </button>
      {open && (
        <div className="fixed bottom-24 right-6 z-50 flex h-[480px] w-[340px] flex-col overflow-hidden rounded-2xl border bg-card shadow-2xl">
          <div className="bg-primary px-4 py-3 text-primary-foreground">
            <div className="text-sm font-bold">Scheme Assistant</div>
            <div className="text-xs opacity-80">AI-style FAQ helper</div>
          </div>
          <div className="flex-1 space-y-2 overflow-y-auto p-3">
            {msgs.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[80%] rounded-2xl px-3 py-2 text-sm ${
                  m.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted"
                }`}>{m.text}</div>
              </div>
            ))}
          </div>
          <div className="flex gap-2 border-t p-2">
            <Input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} placeholder="Ask anything..." />
            <Button size="icon" onClick={send}><Send className="h-4 w-4" /></Button>
          </div>
        </div>
      )}
    </>
  );
}
