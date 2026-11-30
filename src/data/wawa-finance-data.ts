import {
  BriefcaseBusiness,
  Building2,
  CarFront,
  CreditCard,
  GraduationCap,
  House,
  KeyRound,
  Landmark,
  LineChart,
  ShieldCheck,
  Wallet,
  type LucideIcon,
} from "lucide-react";

export type ProductCategory = "Personal" | "Home" | "Business" | "Education" | "Vehicle";
export type CategoryFilter = ProductCategory | "All";

export type LoanProduct = {
  name: string;
  category: ProductCategory;
  description: string;
  icon: LucideIcon;
  tag: string;
  indicativeRateRange: string;
  typicalTenure: string;
  defaultPrincipal: number;
  defaultRate: number;
  defaultTermYears: number;
  highlights: string[];
};

export const loanProducts: LoanProduct[] = [
  {
    name: "Home loan",
    category: "Home",
    description:
      "Compare financing for a new purchase, resale home, balance transfer or renovation.",
    icon: House,
    tag: "Lowest rate band",
    indicativeRateRange: "8.40% – 9.85% p.a.",
    typicalTenure: "Up to 30 yrs",
    defaultPrincipal: 3_500_000,
    defaultRate: 8.75,
    defaultTermYears: 20,
    highlights: ["Longer tenure lowers EMI", "Compare fixed vs. repo-linked rates"],
  },
  {
    name: "Loan against property",
    category: "Business",
    description:
      "Unlock equity from residential or commercial property with structured secured terms.",
    icon: KeyRound,
    tag: "Secured borrowing",
    indicativeRateRange: "9.25% – 11.75% p.a.",
    typicalTenure: "Up to 15 yrs",
    defaultPrincipal: 4_000_000,
    defaultRate: 9.75,
    defaultTermYears: 12,
    highlights: ["Lower rates than unsecured credit", "Factor in valuation & legal checks"],
  },
  {
    name: "Commercial & LRD loan",
    category: "Business",
    description:
      "Finance office spaces, retail units or lease-rental discounting backed by commercial yields.",
    icon: Building2,
    tag: "Commercial realty",
    indicativeRateRange: "9.50% – 12.25% p.a.",
    typicalTenure: "Up to 15 yrs",
    defaultPrincipal: 5_000_000,
    defaultRate: 10.1,
    defaultTermYears: 12,
    highlights: ["Match EMI to rental cash flows", "Evaluate LTV & lease lock-in terms"],
  },
  {
    name: "Unsecured & personal loan",
    category: "Personal",
    description:
      "Compare collateral-free personal and business credit options for planned milestones.",
    icon: Wallet,
    tag: "Collateral-free",
    indicativeRateRange: "10.50% – 16.50% p.a.",
    typicalTenure: "1 – 6 yrs",
    defaultPrincipal: 600_000,
    defaultRate: 11.5,
    defaultTermYears: 4,
    highlights: ["Zero collateral needed", "Watch processing & foreclosure terms"],
  },
  {
    name: "Education loan",
    category: "Education",
    description:
      "Plan domestic or overseas tuition, living costs, moratorium periods and repayment.",
    icon: GraduationCap,
    tag: "Higher studies",
    indicativeRateRange: "8.90% – 12.25% p.a.",
    typicalTenure: "5 – 15 yrs",
    defaultPrincipal: 1_200_000,
    defaultRate: 9.5,
    defaultTermYears: 10,
    highlights: ["Review study moratorium interest", "Compare co-applicant terms"],
  },
  {
    name: "Vehicle & machinery loan",
    category: "Vehicle",
    description:
      "Compare down-payment impact and EMIs for personal vehicles, fleets or business equipment.",
    icon: CarFront,
    tag: "Auto & equipment",
    indicativeRateRange: "8.85% – 13.25% p.a.",
    typicalTenure: "1 – 7 yrs",
    defaultPrincipal: 900_000,
    defaultRate: 9.25,
    defaultTermYears: 5,
    highlights: ["Higher down payment trims interest", "Verify zero-prepayment windows"],
  },
];

export const categoryFilters: CategoryFilter[] = [
  "All",
  "Home",
  "Personal",
  "Business",
  "Education",
  "Vehicle",
];

export type HeroShowcaseTile = {
  title: string;
  subtitle: string;
  icon: LucideIcon;
  actionType: "product" | "section";
  target: string;
};

export const heroShowcaseTiles: Array<HeroShowcaseTile | { isCenter: true }> = [
  {
    title: "Home Loan",
    subtitle: "8.40% p.a.*",
    icon: House,
    actionType: "product",
    target: "Home loan",
  },
  {
    title: "Loan Against Property",
    subtitle: "Secured equity",
    icon: KeyRound,
    actionType: "product",
    target: "Loan against property",
  },
  {
    title: "Commercial & LRD",
    subtitle: "Office & retail",
    icon: Building2,
    actionType: "product",
    target: "Commercial & LRD loan",
  },
  {
    title: "Unsecured Loan",
    subtitle: "Personal & SME",
    icon: BriefcaseBusiness,
    actionType: "product",
    target: "Unsecured & personal loan",
  },
  { isCenter: true },
  {
    title: "Education Loan",
    subtitle: "India & abroad",
    icon: GraduationCap,
    actionType: "product",
    target: "Education loan",
  },
  {
    title: "Insurance & Investments",
    subtitle: "Protect & grow",
    icon: ShieldCheck,
    actionType: "section",
    target: "beyond-borrowing",
  },
  {
    title: "Vehicle & Machinery",
    subtitle: "Auto & gear",
    icon: CarFront,
    actionType: "product",
    target: "Vehicle & machinery loan",
  },
  {
    title: "Banking Services",
    subtitle: "Cards & credit",
    icon: Landmark,
    actionType: "section",
    target: "beyond-borrowing",
  },
];

export type BeyondBorrowingService = {
  title: string;
  subtitle: string;
  description: string;
  icon: LucideIcon;
  checklist: string[];
};

export const beyondBorrowingServices: BeyondBorrowingService[] = [
  {
    title: "Insurance & investments",
    subtitle: "Protection & wealth planning",
    description:
      "Pair long-term loans with adequate term cover and systematic investments so emergencies never disrupt EMIs.",
    icon: ShieldCheck,
    checklist: ["Term cover aligned to loan liability", "Build down-payment equity earlier"],
  },
  {
    title: "Banking & credit cards",
    subtitle: "Everyday cash-flow tools",
    description:
      "Evaluate account terms, overdraft flexibility and card billing cycles alongside fixed-tenure credit.",
    icon: CreditCard,
    checklist: ["Compare revolving APR vs. term EMIs", "Keep credit utilization below 30%"],
  },
  {
    title: "Wealth & balance checks",
    subtitle: "Smarter refinancing math",
    description:
      "Model whether a balance transfer, step-up EMI or annual part-prepayment meaningfully cuts total interest.",
    icon: LineChart,
    checklist: ["Test +1% / -1% rate sensitivity", "Compare tenure vs. total interest"],
  },
];

export type CreditScoreTier = {
  id: "strong" | "fair" | "building";
  range: string;
  label: string;
  badgeText: string;
  summary: string;
  rateImpact: string;
  approvalOutlook: string;
  actions: string[];
};

export const creditScoreTiers: CreditScoreTier[] = [
  {
    id: "strong",
    range: "750 – 900",
    label: "Strong credit readiness",
    badgeText: "Best positioning",
    summary:
      "Lenders typically view scores at or above 750 favorably, opening more room to negotiate rates and processing fees.",
    rateImpact: "Eligible for lowest quoted rate bands",
    approvalOutlook: "Faster underwriting with clean income documents",
    actions: [
      "Keep credit card utilization below 30% before submitting applications.",
      "Compare at least 2–3 lender offers rather than taking the first quote.",
      "Avoid multiple hard credit inquiries within the same fortnight.",
    ],
  },
  {
    id: "fair",
    range: "680 – 749",
    label: "Steady & improvable",
    badgeText: "Moderate band",
    summary:
      "Approval is possible across many products, though lenders may scrutinize existing EMIs and quote slightly higher spreads.",
    rateImpact: "Standard to mid-tier interest bands",
    approvalOutlook: "Strong income stability or a co-applicant helps",
    actions: [
      "Clear small overdue balances and verify your credit report for errors.",
      "Lower your Debt-to-Income ratio before seeking large secured loans.",
      "Use the Eligibility mode in our calculator to size a comfortable EMI.",
    ],
  },
  {
    id: "building",
    range: "Below 680",
    label: "Building credit history",
    badgeText: "Focus on fundamentals",
    summary:
      "If your score is still recovering or thin, strengthening repayment history for 3–6 months can meaningfully improve lender offers.",
    rateImpact: "Higher spreads or secured collateral preferred",
    approvalOutlook: "Consider secured options or adding a strong co-borrower",
    actions: [
      "Automate every existing EMI and card minimum payment to avoid late marks.",
      "Start with manageable credit limits and keep utilization under 20%.",
      "Wait until recent missed-payment flags age before applying for unsecured loans.",
    ],
  },
];

export const footerNavItems = [
  { label: "Home", href: "#home" },
  { label: "Products", href: "#products" },
  { label: "Calculators", href: "#tools" },
  { label: "Credit Score", href: "#credit-score" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "About Us", href: "#about" },
  { label: "Insights", href: "#insights" },
  { label: "FAQs", href: "#faq" },
];

export const articles = [
  {
    category: "Home finance",
    readTime: "4 min guide",
    title: "A home loan has more than one price tag",
    description:
      "Compare the interest rate, upfront charges and prepayment rules before locking in a tenure.",
    points: [
      "Ask whether the rate is fixed, external-benchmark linked or subject to a reset.",
      "Check processing, legal, technical valuation and stamp-duty-linked charges.",
      "Review part-prepayment limits and total interest payable across 15 vs. 20 years.",
    ],
  },
  {
    category: "Smart borrowing",
    readTime: "3 min guide",
    title: "Make room for an EMI in your monthly budget",
    description:
      "A comfortable repayment plan starts with the surplus left after essential household commitments.",
    points: [
      "List current EMIs, rent, utilities and insurance premiums before choosing an installment.",
      "Leave a monthly emergency buffer rather than stretching to maximum eligibility.",
      "Test rate rises (+1% to +2%) in the calculator to stress-test floating-rate loans.",
    ],
  },
  {
    category: "Business & LAP",
    readTime: "4 min guide",
    title: "Questions to ask before taking a business loan",
    description:
      "Match the repayment schedule and collateral structure to when your business expects cash inflows.",
    points: [
      "Compare unsecured business lines against lower-rate Loan Against Property.",
      "Clarify collateral requirements, foreclosure charges and bounce penalties upfront.",
      "Verify that the EMI stays healthy during slower seasonal revenue months.",
    ],
  },
];

export const faqItems = [
  {
    question: "Does Wawa Finance provide the loan or approve applications?",
    answer:
      "No. Wawa Finance is an educational planning and comparison experience. The lender you choose decides whether to offer a loan, along with its rate, fees and approval terms.",
  },
  {
    question: "Are the calculator and eligibility figures a lender quote?",
    answer:
      "No. All calculator results—EMI, budget sizing and income-based eligibility—are illustrative planning estimates. Final lender offers depend on credit history, verified income, property valuation, fees and institution policies.",
  },
  {
    question: "How do I compare two loan offers fairly?",
    answer:
      "Look beyond the monthly EMI. Compare the APR or total repayment over the same tenure, processing and legal fees, fixed vs. floating reset rules, and prepayment flexibility.",
  },
  {
    question: "Does this page send or save my financial details?",
    answer:
      "No personal financial information is transmitted or stored. Every calculation runs locally inside your browser using transparent reducing-balance formulas.",
  },
  {
    question: "What CIBIL or credit score helps me get better loan terms?",
    answer:
      "Many lenders view scores of 750 and above favorably for competitive rates, while scores between 680 and 749 may still qualify depending on income stability and existing obligations.",
  },
  {
    question: "What should I prepare before speaking with a bank or NBFC?",
    answer:
      "Keep your target loan amount, comfortable monthly EMI range, existing obligations, preferred tenure and recent income/KYC records handy so a lender can quote accurate terms.",
  },
];

export const currencyFormat = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function formatRupees(amount: number): string {
  return currencyFormat.format(Number.isFinite(amount) ? amount : 0);
}
