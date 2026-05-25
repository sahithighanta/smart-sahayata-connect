export type SchemeCategory =
  | "Students"
  | "Farmers"
  | "Women"
  | "Pension"
  | "Education"
  | "Health"
  | "Employment"
  | "Housing";

export type Scheme = {
  id: string;
  name: string;
  nameTe?: string;
  category: SchemeCategory;
  benefits: string;
  benefitsTe?: string;
  documents: string[];
  applicationLink: string;
  process: string;
  eligibility: {
    minAge?: number;
    maxAge?: number;
    gender?: "Male" | "Female" | "Other";
    maxIncome?: number;
    occupation?: string[];
    education?: string[];
    category?: string[];
    disability?: boolean;
    farmer?: boolean;
    student?: boolean;
    widow?: boolean;
    senior?: boolean;
  };
};

export const SEED_SCHEMES: Scheme[] = [
  {
    id: "ysr-rythu-bharosa",
    name: "YSR Rythu Bharosa - PM Kisan",
    nameTe: "వైఎస్‌ఆర్ రైతు భరోసా",
    category: "Farmers",
    benefits: "₹13,500 per year financial assistance to farmer families.",
    benefitsTe: "రైతు కుటుంబాలకు సంవత్సరానికి ₹13,500 ఆర్థిక సహాయం.",
    documents: ["Aadhaar", "Land records (Pattadar Passbook)", "Bank passbook"],
    applicationLink: "https://ysrrythubharosa.ap.gov.in/",
    process: "Apply at your Village Secretariat or online via the YSR Rythu Bharosa portal.",
    eligibility: { farmer: true, minAge: 18 },
  },
  {
    id: "jagananna-vidya-deevena",
    name: "Jagananna Vidya Deevena",
    nameTe: "జగనన్న విద్యా దీవెన",
    category: "Education",
    benefits: "Full reimbursement of tuition fees for eligible students.",
    documents: ["Aadhaar", "Income certificate", "Caste certificate", "Fee receipt"],
    applicationLink: "https://jnanabhumi.ap.gov.in/",
    process: "Register on Jnanabhumi portal; verification at Village/Ward Secretariat.",
    eligibility: { student: true, maxIncome: 250000, minAge: 16, maxAge: 35 },
  },
  {
    id: "ysr-pension-kanuka",
    name: "YSR Pension Kanuka",
    nameTe: "వైఎస్‌ఆర్ పెన్షన్ కానుక",
    category: "Pension",
    benefits: "Monthly pension up to ₹3,000 for seniors, widows and persons with disability.",
    documents: ["Aadhaar", "Bank passbook", "Age/Widow/Disability certificate"],
    applicationLink: "https://gsws-nbm.ap.gov.in/",
    process: "Apply via Volunteer or Village/Ward Secretariat; auto-credited to bank account.",
    eligibility: { senior: true },
  },
  {
    id: "ysr-aasara",
    name: "YSR Aasara - Women SHG Support",
    nameTe: "వైఎస్‌ఆర్ ఆసరా",
    category: "Women",
    benefits: "Financial assistance to women SHG members to repay loans and start enterprises.",
    documents: ["Aadhaar", "SHG membership proof", "Bank account"],
    applicationLink: "https://gramawardsachivalayam.ap.gov.in/",
    process: "Apply through SHG federation at your Village/Ward Secretariat.",
    eligibility: { gender: "Female", minAge: 18 },
  },
  {
    id: "ysr-cheyutha",
    name: "YSR Cheyutha",
    nameTe: "వైఎస్‌ఆర్ చేయూత",
    category: "Women",
    benefits: "₹75,000 over four years to women aged 45-60 from eligible categories.",
    documents: ["Aadhaar", "Caste certificate", "Bank passbook"],
    applicationLink: "https://gsws-nbm.ap.gov.in/",
    process: "Apply at Village/Ward Secretariat with caste & income proof.",
    eligibility: { gender: "Female", minAge: 45, maxAge: 60, category: ["SC", "ST", "BC", "Minority"] },
  },
  {
    id: "disability-pension",
    name: "Disability Pension (Divyangulu)",
    nameTe: "దివ్యాంగుల పెన్షన్",
    category: "Pension",
    benefits: "₹3,000 monthly pension for persons with disability (40%+).",
    documents: ["Aadhaar", "SADAREM disability certificate", "Bank passbook"],
    applicationLink: "https://gsws-nbm.ap.gov.in/",
    process: "SADAREM assessment → application at Village/Ward Secretariat.",
    eligibility: { disability: true, minAge: 18 },
  },
  {
    id: "jagananna-thodu",
    name: "Jagananna Thodu",
    nameTe: "జగనన్న తోడు",
    category: "Employment",
    benefits: "₹10,000 interest-free working capital loan for small vendors.",
    documents: ["Aadhaar", "Bank passbook", "Vending proof"],
    applicationLink: "https://gramawardsachivalayam.ap.gov.in/",
    process: "Apply via Village/Ward Secretariat; loan disbursed through bank.",
    eligibility: { minAge: 18, maxIncome: 300000 },
  },
  {
    id: "pmay-housing",
    name: "PMAY - Housing for All",
    nameTe: "పిఎంఏవై - అందరికీ ఇళ్లు",
    category: "Housing",
    benefits: "Subsidy up to ₹2.67 lakh for pucca house construction.",
    documents: ["Aadhaar", "Income certificate", "Bank passbook", "Land proof"],
    applicationLink: "https://pmaymis.gov.in/",
    process: "Apply at Village/Ward Secretariat or online on PMAY portal.",
    eligibility: { maxIncome: 600000, minAge: 18 },
  },
  {
    id: "aarogyasri",
    name: "Dr. YSR Aarogyasri",
    nameTe: "డా. వైఎస్‌ఆర్ ఆరోగ్యశ్రీ",
    category: "Health",
    benefits: "Cashless treatment up to ₹25 lakh in network hospitals.",
    documents: ["Aadhaar", "Rice/White ration card"],
    applicationLink: "https://www.ysraarogyasri.ap.gov.in/",
    process: "Show Aarogyasri/ration card at any empanelled hospital.",
    eligibility: { maxIncome: 500000 },
  },
  {
    id: "ammavadi",
    name: "Jagananna Amma Vodi",
    nameTe: "జగనన్న అమ్మ ఒడి",
    category: "Education",
    benefits: "₹15,000 per year to mothers sending children to school.",
    documents: ["Aadhaar", "Child school proof", "Bank passbook"],
    applicationLink: "https://jaganannaammavodi.ap.gov.in/",
    process: "Auto-enrolled via school + Village/Ward Secretariat verification.",
    eligibility: { gender: "Female", minAge: 18, maxIncome: 120000 },
  },
  {
    id: "ysr-vahana-mitra",
    name: "YSR Vahana Mitra",
    nameTe: "వైఎస్‌ఆర్ వాహన మిత్ర",
    category: "Employment",
    benefits: "₹10,000 annual aid to auto / taxi / cab drivers.",
    documents: ["Aadhaar", "Driving license", "Vehicle RC", "Bank passbook"],
    applicationLink: "https://gramawardsachivalayam.ap.gov.in/",
    process: "Apply at Village/Ward Secretariat with vehicle & license docs.",
    eligibility: { occupation: ["Driver", "Auto Driver", "Cab Driver"], minAge: 18 },
  },
  {
    id: "nrega",
    name: "MGNREGA Job Card",
    nameTe: "ఎంజిఎన్‌ఆర్ఈజిఏ ఉద్యోగ కార్డు",
    category: "Employment",
    benefits: "100 days guaranteed wage employment per rural household.",
    documents: ["Aadhaar", "Address proof", "Photograph"],
    applicationLink: "https://nrega.nic.in/",
    process: "Apply for Job Card at Gram Panchayat / Village Secretariat.",
    eligibility: { minAge: 18 },
  },
];

export type Citizen = {
  name: string;
  age: number;
  gender: "Male" | "Female" | "Other";
  occupation: string;
  income: number;
  education: string;
  category: string;
  disability: boolean;
  farmer: boolean;
  student: boolean;
  widow: boolean;
  senior: boolean;
  district: string;
};

export type MatchResult = {
  scheme: Scheme;
  score: number; // 0..100
  reasons: string[];
  unmet: string[];
};

export function matchSchemes(c: Citizen, schemes: Scheme[]): MatchResult[] {
  return schemes
    .map((s) => {
      const e = s.eligibility;
      const reasons: string[] = [];
      const unmet: string[] = [];
      let checks = 0;
      let passed = 0;

      const check = (cond: boolean, ok: string, bad: string) => {
        checks++;
        if (cond) { passed++; reasons.push(ok); } else { unmet.push(bad); }
      };

      if (e.minAge !== undefined) check(c.age >= e.minAge, `Age ≥ ${e.minAge}`, `Requires age ≥ ${e.minAge}`);
      if (e.maxAge !== undefined) check(c.age <= e.maxAge, `Age ≤ ${e.maxAge}`, `Requires age ≤ ${e.maxAge}`);
      if (e.gender) check(c.gender === e.gender, `Gender: ${e.gender}`, `Requires gender ${e.gender}`);
      if (e.maxIncome !== undefined) check(c.income <= e.maxIncome, `Income ≤ ₹${e.maxIncome.toLocaleString()}`, `Income must be ≤ ₹${e.maxIncome.toLocaleString()}`);
      if (e.occupation) check(e.occupation.includes(c.occupation), `Occupation matches`, `Occupation must be one of ${e.occupation.join(", ")}`);
      if (e.education) check(e.education.includes(c.education), `Education matches`, `Education must be one of ${e.education.join(", ")}`);
      if (e.category) check(e.category.includes(c.category), `Category: ${c.category}`, `Category must be one of ${e.category.join(", ")}`);
      if (e.disability) check(c.disability, `Disability verified`, `Requires disability status`);
      if (e.farmer) check(c.farmer, `Registered farmer`, `Must be a farmer`);
      if (e.student) check(c.student, `Currently a student`, `Must be a student`);
      if (e.widow) check(c.widow, `Widow status`, `Requires widow status`);
      if (e.senior) {
        const isSenior = c.senior || c.age >= 60;
        check(isSenior, `Senior citizen (60+)`, `Must be 60 years or older`);
      }

      if (checks === 0) { checks = 1; passed = 1; reasons.push("Open scheme — all citizens may apply."); }
      const score = Math.round((passed / checks) * 100);
      return { scheme: s, score, reasons, unmet };
    })
    .sort((a, b) => b.score - a.score);
}

export const CATEGORIES: SchemeCategory[] = [
  "Students", "Farmers", "Women", "Pension", "Education", "Health", "Employment", "Housing",
];

export const AP_DISTRICTS = [
  "Anantapur", "Chittoor", "East Godavari", "Guntur", "Krishna", "Kurnool",
  "Nellore", "Prakasam", "Srikakulam", "Visakhapatnam", "Vizianagaram",
  "West Godavari", "YSR Kadapa", "Other",
];
