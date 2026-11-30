import { useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Banknote,
  BookOpen,
  BriefcaseBusiness,
  Calculator,
  CarFront,
  Check,
  ChevronDown,
  GraduationCap,
  HandCoins,
  House,
  Landmark,
  Menu,
  ShieldCheck,
  Wallet,
  X,
  type LucideIcon,
} from "lucide-react";

import homeBuyers from "@/assets/wawa-homebuyers.jpg";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { calculateEmi, calculateLoanAmount } from "@/lib/finance-calculations";

type ProductCategory = "Personal" | "Home" | "Business" | "Education" | "Vehicle";
type CategoryFilter = ProductCategory | "All";
type ToolMode = "emi" | "budget";

type LoanProduct = {
  name: string;
  category: ProductCategory;
  description: string;
  icon: LucideIcon;
  tag: string;
};

const loanProducts: LoanProduct[] = [
  {
    name: "Home loan",
    category: "Home",
    description: "Explore financing for a new home, construction or a renovation.",
    icon: House,
    tag: "For a place of your own",
  },
  {
    name: "Personal loan",
    category: "Personal",
    description: "Compare repayment choices for planned expenses and bigger life moments.",
    icon: Wallet,
    tag: "Flexible use",
  },
  {
    name: "Loan against property",
    category: "Business",
    description: "Understand secured borrowing and the property-related trade-offs.",
    icon: Landmark,
    tag: "Secured borrowing",
  },
  {
    name: "Business loan",
    category: "Business",
    description: "Plan around working capital, equipment or your next stage of growth.",
    icon: BriefcaseBusiness,
    tag: "Built around your plans",
  },
  {
    name: "Education loan",
    category: "Education",
    description: "Map study costs, repayment timing and the questions to ask a lender.",
    icon: GraduationCap,
    tag: "For what comes next",
  },
  {
    name: "Vehicle loan",
    category: "Vehicle",
    description: "Compare finance choices for a new or pre-owned vehicle.",
    icon: CarFront,
    tag: "On the move",
  },
];

const filters: CategoryFilter[] = ["All", "Personal", "Home", "Business", "Education", "Vehicle"];

const faqItems = [
  {
    question: "Does Wawa Finance provide the loan or approve applications?",
    answer:
      "No. Wawa Finance is a planning and comparison experience. The lender you choose decides whether to offer a loan, along with its rate, fees and approval terms.",
  },
  {
    question: "Are the calculator figures a lender quote?",
    answer:
      "No. The calculators are for planning only. Enter the annual rate and term from a lender's quote to estimate a monthly repayment; the final amount can differ because of fees, insurance, rate changes and lender-specific rules.",
  },
  {
    question: "How do I compare two loan options fairly?",
    answer:
      "Look beyond the monthly EMI. Compare the total amount repaid, all processing and service charges, whether the rate can change, any prepayment conditions and the full repayment schedule.",
  },
  {
    question: "Does this page send or save my financial details?",
    answer:
      "No personal financial information is submitted by these planning tools. This version does not connect to a lender application or store calculator entries.",
  },
  {
    question: "What should I have ready before contacting a lender?",
    answer:
      "Consider your intended loan amount, monthly budget, existing repayments and preferred term. A lender can confirm the documents, eligibility criteria and costs that apply to your situation.",
  },
];

const articles = [
  {
    category: "Home finance",
    title: "A home loan has more than one price tag",
    description: "Compare the rate, upfront charges and flexibility before focusing on the monthly EMI.",
    points: [
      "Ask whether the rate is fixed, floating or subject to a reset.",
      "Check processing, legal and valuation fees alongside the quoted rate.",
      "Review prepayment conditions and the total amount payable over the term.",
    ],
  },
  {
    category: "Smart borrowing",
    title: "Make room for an EMI in your monthly budget",
    description: "A comfortable repayment plan starts with the money left after regular commitments.",
    points: [
      "List current monthly repayments and essential household costs first.",
      "Keep a buffer for changing expenses rather than planning to the last rupee.",
      "Try a few rates and terms in the calculator before speaking with a lender.",
    ],
  },
  {
    category: "For business",
    title: "Questions to ask before taking a business loan",
    description: "Match the repayment schedule to when your business expects to use the funds.",
    points: [
      "Compare secured and unsecured borrowing requirements.",
      "Ask about fees, collateral, repayment frequency and early closure.",
      "Check that the monthly repayment fits your cash-flow forecast.",
    ],
  },
];

const navItems = [
  { label: "Loan products", href: "#products" },
  { label: "Calculators", href: "#tools" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Insights", href: "#insights" },
  { label: "FAQs", href: "#faq" },
];

const currencyFormat = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

function formatRupees(amount: number): string {
  return currencyFormat.format(Number.isFinite(amount) ? amount : 0);
}

function BrandMark() {
  return (
    <a className="inline-flex shrink-0 items-center gap-2.5" href="#home" aria-label="Wawa Finance home">
      <span className="grid size-10 place-items-center rounded-lg bg-primary text-base font-extrabold text-primary-foreground">
        W
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-lg font-extrabold text-foreground">Wawa Finance</span>
        <span className="mt-1 text-[10px] font-semibold uppercase text-muted-foreground">
          Clearer money choices
        </span>
      </span>
    </a>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/95 backdrop-blur">
      <div className="mx-auto grid min-h-16 max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 sm:px-8 lg:flex lg:justify-between lg:px-10">
        <BrandMark />
        <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <a
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="hidden shrink-0 lg:block">
          <Button asChild className="h-11 rounded-lg px-5">
            <a href="#products">
              Compare loans <ArrowUpRight aria-hidden="true" />
            </a>
          </Button>
        </div>
        <Button
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          className="justify-self-end lg:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          size="icon"
          type="button"
          variant="outline"
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </Button>
      </div>
      {menuOpen ? (
        <nav aria-label="Mobile navigation" className="border-t border-border bg-background px-5 py-4 sm:px-8 lg:hidden">
          <div className="mx-auto grid max-w-7xl gap-1">
            {navItems.map((item) => (
              <a
                className="rounded-md px-3 py-3 text-sm font-medium text-foreground hover:bg-muted"
                href={item.href}
                key={item.href}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <Button asChild className="mt-2 h-11 rounded-lg">
              <a href="#products" onClick={() => setMenuOpen(false)}>
                Compare loans <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
          </div>
        </nav>
      ) : null}
    </header>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
}: {
  eyebrow: string;
  title: string;
  description: string;
  centered?: boolean;
}) {
  return (
    <div className={centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="text-xs font-bold uppercase text-highlight">{eyebrow}</p>
      <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-foreground sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">{description}</p>
    </div>
  );
}

function Hero() {
  return (
    <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-14 pt-10 sm:px-8 sm:pb-16 sm:pt-14 md:grid-cols-[minmax(0,0.96fr)_minmax(0,1.04fr)] lg:gap-14 lg:px-10 lg:pb-20 lg:pt-16">
      <div className="min-w-0">
        <p className="inline-flex items-center gap-2 rounded-full bg-accent px-3.5 py-2 text-xs font-bold text-accent-foreground">
          <ShieldCheck aria-hidden="true" className="size-4" />
          Compare with more clarity
        </p>
        <h1 className="mt-6 max-w-2xl font-display text-5xl font-extrabold leading-[1.04] text-foreground sm:text-6xl">
          Your next move deserves a better loan.
        </h1>
        <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
          Find a loan type that fits your plans, estimate the monthly cost and know what to ask before you apply.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button asChild className="h-12 rounded-lg px-6">
            <a href="#products">
              Explore loan options <ArrowRight aria-hidden="true" />
            </a>
          </Button>
          <Button asChild className="h-12 rounded-lg px-5" variant="outline">
            <a href="#tools">
              <Calculator aria-hidden="true" />
              Estimate an EMI
            </a>
          </Button>
        </div>
        <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-2">
            <Check aria-hidden="true" className="size-4 text-primary" />
            No form needed to estimate
          </span>
          <span className="inline-flex items-center gap-2">
            <Check aria-hidden="true" className="size-4 text-primary" />
            You choose the next step
          </span>
        </div>
      </div>
      <div className="relative min-w-0">
        <div className="aspect-[1.08] overflow-hidden rounded-lg border border-border bg-muted sm:aspect-[1.18]">
          <img
            alt="A couple reviewing their home plans and budget together"
            className="h-full w-full object-cover object-[64%_center]"
            height={1280}
            src={homeBuyers}
            width={1536}
          />
        </div>
        <div className="absolute bottom-4 left-4 right-4 grid grid-cols-2 gap-3 sm:bottom-5 sm:left-5 sm:right-5">
          <div className="rounded-md border border-border bg-background/95 p-3.5 backdrop-blur sm:p-4">
            <p className="text-xs font-semibold text-muted-foreground">Start with</p>
            <p className="mt-1 font-display text-base font-bold text-foreground sm:text-lg">Your monthly plan</p>
          </div>
          <div className="rounded-md bg-primary p-3.5 text-primary-foreground sm:p-4">
            <p className="text-xs font-semibold text-primary-foreground/75">Then compare</p>
            <p className="mt-1 font-display text-base font-bold sm:text-lg">The whole cost</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ValueStrip() {
  const values = [
    { title: "Compare loan types", text: "Start with the product that matches your plan." },
    { title: "Plan the monthly cost", text: "Try different rates and repayment terms." },
    { title: "Keep the decision yours", text: "Review the trade-offs at your own pace." },
  ];

  return (
    <section aria-label="Wawa Finance principles" className="border-y border-border bg-muted/50">
      <div className="mx-auto grid max-w-7xl divide-y divide-border px-5 sm:px-8 md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-10">
        {values.map((value) => (
          <div className="py-5 md:px-6 md:py-6 first:md:pl-0 last:md:pr-0" key={value.title}>
            <p className="font-display text-base font-bold text-foreground">{value.title}</p>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">{value.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function ProductCatalog({
  onChooseProduct,
}: {
  onChooseProduct: (name: string) => void;
}) {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>("All");
  const visibleProducts = useMemo(
    () =>
      activeFilter === "All"
        ? loanProducts
        : loanProducts.filter((product) => product.category === activeFilter),
    [activeFilter],
  );

  return (
    <section className="scroll-mt-20 py-20 sm:py-24" id="products">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-7 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <SectionHeading
            description="Start with the reason you’re borrowing. Then compare the cost, term and conditions that come with each route."
            eyebrow="Loan products"
            title="A loan for the life you’re building."
          />
          <div aria-label="Filter loan products" className="flex flex-wrap gap-2" role="group">
            {filters.map((filter) => (
              <Button
                aria-pressed={activeFilter === filter}
                className="h-9 rounded-full px-4"
                key={filter}
                onClick={() => setActiveFilter(filter)}
                type="button"
                variant={activeFilter === filter ? "default" : "outline"}
              >
                {filter}
              </Button>
            ))}
          </div>
        </div>
        <div aria-live="polite" className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProducts.map((product) => {
            const Icon = product.icon;
            return (
              <article
                className="flex min-h-[245px] flex-col rounded-lg border border-border bg-card p-5 transition-colors hover:border-primary/40 sm:p-6"
                key={product.name}
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="grid size-11 shrink-0 place-items-center rounded-md bg-brand-tint text-primary">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">
                    {product.tag}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-foreground">{product.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">{product.description}</p>
                <Button
                  className="mt-5 h-10 justify-start rounded-lg px-0 text-primary hover:bg-transparent hover:text-primary/80"
                  onClick={() => onChooseProduct(product.name)}
                  type="button"
                  variant="ghost"
                >
                  Estimate this loan <ArrowRight aria-hidden="true" />
                </Button>
              </article>
            );
          })}
        </div>
        <div className="mt-12 border-t border-border pt-8">
          <p className="text-xs font-bold uppercase text-highlight">Beyond borrowing</p>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <article className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4 rounded-lg border border-border p-5">
              <span className="grid size-10 place-items-center rounded-md bg-brand-tint text-primary">
                <ShieldCheck aria-hidden="true" className="size-5" />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold">Insurance &amp; investments</h3>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  Not every goal needs a loan. Compare your questions with a licensed financial professional.
                </p>
              </div>
            </article>
            <article className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4 rounded-lg border border-border p-5">
              <span className="grid size-10 place-items-center rounded-md bg-brand-tint text-primary">
                <Landmark aria-hidden="true" className="size-5" />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold">Banking services</h3>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  Explore the questions to ask your bank when comparing everyday financial options.
                </p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Choose your goal",
      text: "Pick a loan category that fits what you’re planning.",
      icon: HandCoins,
    },
    {
      number: "02",
      title: "Set your budget",
      text: "Try an amount, interest rate and repayment term in the calculator.",
      icon: Calculator,
    },
    {
      number: "03",
      title: "Compare the details",
      text: "Review fees, flexibility and total cost—not just the headline rate.",
      icon: BookOpen,
    },
    {
      number: "04",
      title: "Talk to a lender",
      text: "Confirm current offers and requirements directly with the lender.",
      icon: Landmark,
    },
  ];

  return (
    <section className="scroll-mt-20 border-y border-border bg-muted/40 py-20 sm:py-24" id="how-it-works">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          description="A clearer journey, from the first question to a more informed conversation."
          eyebrow="How it works"
          title="Four steps. No pressure to rush."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <article className="border-t-2 border-primary/30 pt-5" key={step.number}>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-display text-sm font-bold text-highlight">{step.number}</span>
                  <Icon aria-hidden="true" className="size-5 text-primary" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-foreground">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{step.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function CalculatorTools({ selectedProduct }: { selectedProduct: string }) {
  const [mode, setMode] = useState<ToolMode>("emi");
  const [principal, setPrincipal] = useState(2_500_000);
  const [monthlyBudget, setMonthlyBudget] = useState(25_000);
  const [annualRate, setAnnualRate] = useState(10.5);
  const [termYears, setTermYears] = useState(15);

  const monthlyPayment = calculateEmi(principal, annualRate, termYears);
  const estimatedAmount = calculateLoanAmount(monthlyBudget, annualRate, termYears);
  const totalRepayment = monthlyPayment * termYears * 12;
  const totalInterest = Math.max(0, totalRepayment - principal);

  return (
    <section className="scroll-mt-20 bg-primary py-20 text-primary-foreground sm:py-24" id="tools">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-end lg:gap-14">
          <div>
            <p className="text-xs font-bold uppercase text-accent">Planning tools</p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight sm:text-4xl">
              Put the monthly number in focus.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-primary-foreground/80">
              Try different terms and rates before comparing with a lender. No personal details required.
            </p>
            <div className="mt-7 flex flex-wrap gap-2" role="group" aria-label="Choose a calculator">
              <Button
                aria-pressed={mode === "emi"}
                className="h-10 rounded-full px-4"
                onClick={() => setMode("emi")}
                type="button"
                variant={mode === "emi" ? "secondary" : "ghost"}
              >
                Estimate EMI
              </Button>
              <Button
                aria-pressed={mode === "budget"}
                className="h-10 rounded-full px-4 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
                onClick={() => setMode("budget")}
                type="button"
                variant={mode === "budget" ? "secondary" : "ghost"}
              >
                Plan a budget
              </Button>
            </div>
          </div>

          <div className="grid overflow-hidden rounded-lg border border-primary-foreground/15 bg-background text-foreground md:grid-cols-[minmax(0,1.05fr)_minmax(260px,0.95fr)]">
            <div className="min-w-0 p-5 sm:p-7">
              <div className="grid gap-5">
                {mode === "emi" ? (
                  <div className="grid gap-2">
                    <label className="text-sm font-semibold" htmlFor="loan-product">Loan type</label>
                    <Select value={selectedProduct} onValueChange={() => undefined}>
                      <SelectTrigger aria-label="Selected loan type" className="h-11 rounded-md border-border bg-background">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {loanProducts.map((product) => (
                          <SelectItem key={product.name} value={product.name}>
                            {product.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                ) : null}

                <div className="grid gap-2">
                  <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
                    <label className="text-sm font-semibold" htmlFor={mode === "emi" ? "loan-amount" : "monthly-budget"}>
                      {mode === "emi" ? "Loan amount" : "Comfortable monthly budget"}
                    </label>
                    <span className="shrink-0 rounded-md bg-muted px-2.5 py-1 text-sm font-bold tabular-nums text-foreground">
                      {formatRupees(mode === "emi" ? principal : monthlyBudget)}
                    </span>
                  </div>
                  {mode === "emi" ? (
                    <Input
                      aria-label="Loan amount in rupees"
                      className="h-11 rounded-md border-border bg-background"
                      id="loan-amount"
                      max={50_000_000}
                      min={50_000}
                      onChange={(event) => setPrincipal(Number(event.currentTarget.value))}
                      step={50_000}
                      type="number"
                      value={principal}
                    />
                  ) : (
                    <Input
                      aria-label="Comfortable monthly budget in rupees"
                      className="h-11 rounded-md border-border bg-background"
                      id="monthly-budget"
                      max={500_000}
                      min={1_000}
                      onChange={(event) => setMonthlyBudget(Number(event.currentTarget.value))}
                      step={1_000}
                      type="number"
                      value={monthlyBudget}
                    />
                  )}
                  <input
                    aria-label={mode === "emi" ? "Adjust loan amount" : "Adjust monthly budget"}
                    className="w-full accent-primary"
                    max={mode === "emi" ? 50_000_000 : 500_000}
                    min={mode === "emi" ? 50_000 : 1_000}
                    onChange={(event) => {
                      const value = Number(event.currentTarget.value);
                      if (mode === "emi") setPrincipal(value);
                      else setMonthlyBudget(value);
                    }}
                    step={mode === "emi" ? 50_000 : 1_000}
                    type="range"
                    value={mode === "emi" ? principal : monthlyBudget}
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="grid gap-2">
                    <label className="text-sm font-semibold" htmlFor="annual-rate">Annual interest rate</label>
                    <div className="relative">
                      <Input
                        className="h-11 rounded-md border-border bg-background pr-9"
                        id="annual-rate"
                        max={36}
                        min={0}
                        onChange={(event) => setAnnualRate(Number(event.currentTarget.value))}
                        step={0.1}
                        type="number"
                        value={annualRate}
                      />
                      <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">%</span>
                    </div>
                  </div>
                  <div className="grid gap-2">
                    <label className="text-sm font-semibold" htmlFor="loan-term">Repayment term</label>
                    <div className="relative">
                      <Input
                        className="h-11 rounded-md border-border bg-background pr-12"
                        id="loan-term"
                        max={30}
                        min={1}
                        onChange={(event) => setTermYears(Number(event.currentTarget.value))}
                        type="number"
                        value={termYears}
                      />
                      <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">years</span>
                    </div>
                  </div>
                </div>
                <p className="text-xs leading-5 text-muted-foreground">
                  {mode === "emi" ? "EMI uses your entered loan amount, rate and term." : "This estimates a loan size for your chosen monthly budget."} Figures are illustrative, not a lender quote.
                </p>
              </div>
            </div>

            <div className="flex min-w-0 flex-col justify-between bg-brand-tint p-5 sm:p-7">
              <div>
                <p className="text-sm font-semibold text-muted-foreground">
                  {mode === "emi" ? `Estimated EMI · ${selectedProduct}` : "Estimated loan amount"}
                </p>
                <p aria-live="polite" className="mt-3 break-words font-display text-3xl font-extrabold leading-tight text-foreground sm:text-4xl">
                  {formatRupees(mode === "emi" ? monthlyPayment : estimatedAmount)}
                  <span className="ml-1 text-sm font-semibold text-muted-foreground">
                    {mode === "emi" ? "/ month" : "approx."}
                  </span>
                </p>
              </div>
              <div className="mt-8 border-t border-foreground/15 pt-5">
                {mode === "emi" ? (
                  <>
                    <div className="flex items-center justify-between gap-4 py-2 text-sm">
                      <span className="text-muted-foreground">Total repayment</span>
                      <span className="font-bold tabular-nums text-foreground">{formatRupees(totalRepayment)}</span>
                    </div>
                    <div className="flex items-center justify-between gap-4 py-2 text-sm">
                      <span className="text-muted-foreground">Estimated interest</span>
                      <span className="font-bold tabular-nums text-foreground">{formatRupees(totalInterest)}</span>
                    </div>
                  </>
                ) : (
                  <div className="flex items-start gap-3 text-sm leading-6 text-muted-foreground">
                    <Banknote aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
                    <p>Use this as a starting point for a lender conversation—not an eligibility or approval result.</p>
                  </div>
                )}
                <Button asChild className="mt-5 h-11 w-full rounded-lg">
                  <a href="#faq">
                    What should I compare? <ArrowRight aria-hidden="true" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ComparisonPrinciples() {
  const principles = [
    {
      title: "Total cost",
      text: "Compare interest, processing charges and other fees over the full term.",
    },
    {
      title: "Monthly comfort",
      text: "Leave room in your budget for everyday needs and unexpected expenses.",
    },
    {
      title: "Room to adapt",
      text: "Check whether your rate can change and how early repayment works.",
    },
  ];

  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-16 lg:px-10">
        <div>
          <p className="text-xs font-bold uppercase text-highlight">Look beyond the headline</p>
          <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-foreground sm:text-4xl">
            A good comparison looks at the whole picture.
          </h2>
          <p className="mt-4 text-base leading-7 text-muted-foreground">
            The lowest monthly payment is not always the lowest total cost. Use the same questions for every offer.
          </p>
        </div>
        <div className="divide-y divide-border border-y border-border">
          {principles.map((principle, index) => (
            <article className="grid grid-cols-[40px_minmax(0,1fr)] gap-4 py-5 sm:grid-cols-[52px_minmax(0,1fr)]" key={principle.title}>
              <span className="font-display text-base font-bold text-highlight">0{index + 1}</span>
              <div>
                <h3 className="font-display text-lg font-bold text-foreground">{principle.title}</h3>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">{principle.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutWawa() {
  const commitments = [
    "Planning figures are clearly labelled as estimates.",
    "Loan types are organized around real-life goals.",
    "Rates and approval are confirmed with the lender.",
  ];

  return (
    <section className="scroll-mt-20 border-y border-border bg-brand-tint py-20 sm:py-24" id="about">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 md:grid-cols-[0.85fr_1.15fr] md:items-center lg:gap-16 lg:px-10">
        <div>
          <p className="text-xs font-bold uppercase text-highlight">About Wawa Finance</p>
          <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-foreground sm:text-4xl">
            Make a confident choice, in your own time.
          </h2>
        </div>
        <div>
          <p className="text-base leading-7 text-muted-foreground sm:text-lg">
            Wawa Finance brings loan guides, planning tools and comparison questions together in one place. Start with an estimate, learn what to look for and speak with lenders when you’re ready.
          </p>
          <ul className="mt-6 grid gap-3">
            {commitments.map((commitment) => (
              <li className="flex min-w-0 items-start gap-3 text-sm leading-6 text-foreground sm:text-base" key={commitment}>
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
                  <Check aria-hidden="true" className="size-3.5" />
                </span>
                <span className="min-w-0">{commitment}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Insights() {
  return (
    <section className="scroll-mt-20 py-20 sm:py-24" id="insights">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-7 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <SectionHeading
            description="Straightforward guidance for the questions that come up before you borrow."
            eyebrow="The Wawa journal"
            title="A little more clarity goes a long way."
          />
          <a className="inline-flex items-center gap-2 text-sm font-semibold text-primary" href="#faq">
            Browse common questions <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        </div>
        <div className="mt-9 grid gap-4 md:grid-cols-3">
          {articles.map((article) => (
            <article className="rounded-lg border border-border bg-card p-5 sm:p-6" key={article.title}>
              <p className="text-xs font-bold uppercase text-highlight">{article.category}</p>
              <h3 className="mt-4 font-display text-xl font-bold leading-snug text-foreground">{article.title}</h3>
              <p className="mt-3 min-h-12 text-sm leading-6 text-muted-foreground">{article.description}</p>
              <details className="group mt-5 border-t border-border pt-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold text-primary">
                  Read the key points
                  <ChevronDown aria-hidden="true" className="size-4 shrink-0 transition-transform group-open:rotate-180" />
                </summary>
                <ul className="mt-4 grid gap-3">
                  {article.points.map((point) => (
                    <li className="flex items-start gap-2.5 text-sm leading-6 text-muted-foreground" key={point}>
                      <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-primary" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </details>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FrequentlyAskedQuestions() {
  return (
    <section className="scroll-mt-20 border-y border-border bg-muted/40 py-20 sm:py-24" id="faq">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 md:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-10">
        <div>
          <SectionHeading
            description="Clear answers before you take the next step."
            eyebrow="Frequently asked"
            title="Good questions lead to better decisions."
          />
          <Button asChild className="mt-6 rounded-lg" variant="outline">
            <a href="#tools">Try the calculators <ArrowRight aria-hidden="true" /></a>
          </Button>
        </div>
        <Accordion className="border-t border-border" collapsible type="single">
          {faqItems.map((item, index) => (
            <AccordionItem className="border-border" key={item.question} value={`faq-${index}`}>
              <AccordionTrigger className="gap-4 py-5 text-left text-base font-semibold text-foreground hover:no-underline">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="pr-8 text-sm leading-7 text-muted-foreground">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

function ClosingCallout() {
  return (
    <section className="py-16 sm:py-20" id="contact">
      <div className="mx-auto grid max-w-7xl gap-6 bg-accent px-5 py-9 sm:px-9 sm:py-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-center lg:px-12">
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase text-accent-foreground/70">Your next step starts here</p>
          <h2 className="mt-2 max-w-2xl font-display text-3xl font-bold leading-tight text-accent-foreground sm:text-4xl">
            Start with a clear plan. The rest can follow.
          </h2>
        </div>
        <Button asChild className="h-12 shrink-0 rounded-lg px-6" variant="default">
          <a href="#products">
            Compare loan types <ArrowRight aria-hidden="true" />
          </a>
        </Button>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-muted/40">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:px-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-start lg:px-10">
        <div className="max-w-2xl">
          <BrandMark />
          <p className="mt-4 text-sm leading-6 text-muted-foreground">
            Explore loan types, compare planning estimates and prepare for a conversation with a lender.
          </p>
          <p className="mt-4 text-xs leading-5 text-muted-foreground">
            Information and calculator results are for general planning only, not financial advice or a loan offer. Rates, fees, eligibility and approval are set by the lender. Please confirm current terms directly with the relevant financial institution.
          </p>
        </div>
        <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-8 gap-y-3 text-sm">
          {navItems.map((item) => (
            <a className="text-muted-foreground hover:text-foreground" href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
          <a className="text-muted-foreground hover:text-foreground" href="#contact">Contact</a>
        </nav>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-4 text-xs text-muted-foreground sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
          <span>© {new Date().getFullYear()} Wawa Finance. All rights reserved.</span>
          <span>Clear choices. Confident next steps.</span>
        </div>
      </div>
    </footer>
  );
}

export function WawaFinanceHome() {
  const [selectedProduct, setSelectedProduct] = useState("Home loan");

  function chooseProduct(name: string) {
    setSelectedProduct(name);
    document.getElementById("tools")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <a className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-background focus:px-4 focus:py-3 focus:text-foreground" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <div id="home"><Hero /></div>
        <ValueStrip />
        <ProductCatalog onChooseProduct={chooseProduct} />
        <HowItWorks />
        <CalculatorTools selectedProduct={selectedProduct} />
        <ComparisonPrinciples />
        <AboutWawa />
        <Insights />
        <FrequentlyAskedQuestions />
        <ClosingCallout />
      </main>
      <Footer />
    </div>
  );
}