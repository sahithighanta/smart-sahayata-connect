import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "te";

const DICT = {
  en: {
    appName: "Sachivalayam Schemes",
    tagline: "Smart Government Scheme Eligibility Checker",
    heroTitle: "Find every scheme you are eligible for — in 30 seconds.",
    heroSub: "An AI-assisted, multilingual eligibility checker for Andhra Pradesh Village & Ward Sachivalayam citizens.",
    checkNow: "Check My Eligibility",
    browseSchemes: "Browse Schemes",
    about: "About",
    benefits: "Benefits",
    schemes: "Schemes",
    how: "How It Works",
    contact: "Contact",
    admin: "Admin",
    home: "Home",
    totalSchemes: "Total Schemes",
    citizensBenefited: "Citizens Benefited",
    popularScheme: "Most Popular Scheme",
    applications: "Applications Processed",
    yourDetails: "Your Details",
    fullName: "Full Name",
    age: "Age",
    gender: "Gender",
    occupation: "Occupation",
    income: "Annual Income (₹)",
    education: "Education",
    category: "Category / Caste",
    disability: "Person with Disability",
    farmer: "Farmer",
    student: "Student",
    widow: "Widow",
    senior: "Senior Citizen",
    district: "District / Village",
    submit: "Check Eligibility",
    eligibilityScore: "Eligibility Match",
    reasons: "Why you qualify",
    unmet: "Conditions not met",
    docs: "Required Documents",
    process: "Application Process",
    applyNow: "Apply Now",
    downloadPdf: "Download PDF",
    search: "Search schemes...",
    filterAll: "All",
    chatTitle: "Scheme Assistant",
    chatPlaceholder: "Ask about any scheme...",
  },
  te: {
    appName: "సచివాలయ పథకాలు",
    tagline: "స్మార్ట్ ప్రభుత్వ పథక అర్హత తనిఖీ",
    heroTitle: "మీకు అర్హత ఉన్న ప్రతి పథకాన్ని 30 సెకన్లలో కనుగొనండి.",
    heroSub: "ఆంధ్రప్రదేశ్ గ్రామ/వార్డు సచివాలయం పౌరుల కోసం బహుభాషా అర్హత తనిఖీ.",
    checkNow: "నా అర్హత తనిఖీ చేయండి",
    browseSchemes: "పథకాలను చూడండి",
    about: "గురించి",
    benefits: "ప్రయోజనాలు",
    schemes: "పథకాలు",
    how: "ఎలా పనిచేస్తుంది",
    contact: "సంప్రదించండి",
    admin: "నిర్వాహకుడు",
    home: "హోమ్",
    totalSchemes: "మొత్తం పథకాలు",
    citizensBenefited: "ప్రయోజనం పొందిన పౌరులు",
    popularScheme: "ప్రముఖ పథకం",
    applications: "ప్రాసెస్ చేసిన దరఖాస్తులు",
    yourDetails: "మీ వివరాలు",
    fullName: "పూర్తి పేరు",
    age: "వయస్సు",
    gender: "లింగం",
    occupation: "వృత్తి",
    income: "వార్షిక ఆదాయం (₹)",
    education: "విద్య",
    category: "కేటగిరీ / కులం",
    disability: "దివ్యాంగుడు",
    farmer: "రైతు",
    student: "విద్యార్థి",
    widow: "వితంతువు",
    senior: "వృద్ధ పౌరుడు",
    district: "జిల్లా / గ్రామం",
    submit: "అర్హత తనిఖీ",
    eligibilityScore: "అర్హత స్కోర్",
    reasons: "మీరు ఎందుకు అర్హులు",
    unmet: "నెరవేరని షరతులు",
    docs: "అవసరమైన పత్రాలు",
    process: "దరఖాస్తు ప్రక్రియ",
    applyNow: "ఇప్పుడే దరఖాస్తు చేయండి",
    downloadPdf: "PDF డౌన్‌లోడ్",
    search: "పథకాలు వెతకండి...",
    filterAll: "అన్నీ",
    chatTitle: "పథక సహాయకుడు",
    chatPlaceholder: "ఏదైనా పథకం గురించి అడగండి...",
  },
} as const;

type Dict = typeof DICT["en"];

const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: (k: keyof Dict) => string }>({
  lang: "en",
  setLang: () => {},
  t: (k) => DICT.en[k],
});

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  useEffect(() => {
    const saved = (typeof window !== "undefined" && localStorage.getItem("lang")) as Lang | null;
    if (saved === "en" || saved === "te") setLangState(saved);
  }, []);
  const setLang = (l: Lang) => {
    setLangState(l);
    if (typeof window !== "undefined") localStorage.setItem("lang", l);
  };
  const t = (k: keyof Dict) => DICT[lang][k] ?? DICT.en[k];
  return <Ctx.Provider value={{ lang, setLang, t }}>{children}</Ctx.Provider>;
}

export const useI18n = () => useContext(Ctx);
