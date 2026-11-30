import { useEffect, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Calculator, Check, FileText, MessageCircle } from "lucide-react";

import { CalculatorTools, type ToolMode } from "@/components/calculator-tools";
import { CreditScoreGuide } from "@/components/credit-score-guide";
import { PageBanner } from "@/components/site-layout";
import {
  AboutWawa,
  ClosingCallout,
  ComparisonPrinciples,
  FrequentlyAskedQuestions,
  HowItWorks,
  Insights,
  ProductCatalog,
  ValueStrip,
} from "@/components/wawa-finance-home";
import { Button } from "@/components/ui/button";
import { loanProducts } from "@/data/wawa-finance-data";

export function ProductsPage() {
  const navigate = useNavigate();

  function openCalculatorFor(productName: string) {
    void navigate({ to: "/tools", search: { product: productName } });
  }

  return (
    <>
      <PageBanner
        currentPage="Products"
        description="Explore all six loan categories side by side, check indicative market rate bands and typical tenures, and jump directly into the calculator with pre-filled assumptions."
        eyebrow="Loan solutions"
        title="Compare financing routes built around real goals."
      />

      <ProductCatalog onChooseProduct={openCalculatorFor} selectedProductName="" />

      <section className="border-t border-border bg-[#FFF9F5] py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-wider uppercase text-accent">
              Quick comparison matrix
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-primary sm:text-3xl">
              Compare typical tenures and rates at a glance.
            </h2>
          </div>

          <div className="no-scrollbar mt-7 overflow-x-auto rounded-2xl border border-border bg-white shadow-xs">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="border-b border-border bg-brand-tint text-xs font-bold uppercase text-primary">
                <tr>
                  <th className="px-5 py-3.5">Loan Type</th>
                  <th className="px-5 py-3.5">Category</th>
                  <th className="px-5 py-3.5">Indicative Rate*</th>
                  <th className="px-5 py-3.5">Typical Tenure</th>
                  <th className="px-5 py-3.5">Key Check</th>
                  <th className="px-5 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {loanProducts.map((product) => (
                  <tr className="hover:bg-muted/35" key={product.name}>
                    <td className="px-5 py-4 font-display font-bold text-primary">
                      {product.name}
                    </td>
                    <td className="px-5 py-4 text-muted-foreground">{product.category}</td>
                    <td className="px-5 py-4 font-semibold tabular-nums text-foreground">
                      {product.indicativeRateRange}
                    </td>
                    <td className="px-5 py-4 text-muted-foreground">{product.typicalTenure}</td>
                    <td className="px-5 py-4 text-xs text-muted-foreground">
                      {product.highlights[0]}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <Button
                        className="h-8 rounded-full px-3.5 text-xs"
                        onClick={() => openCalculatorFor(product.name)}
                        size="sm"
                        type="button"
                        variant="outline"
                      >
                        Estimate <ArrowRight aria-hidden="true" className="size-3.5" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <ClosingCallout />
    </>
  );
}

export function ToolsPage({
  searchedProduct,
  searchedMode,
}: {
  searchedProduct?: string;
  searchedMode?: ToolMode;
}) {
  const defaultProduct =
    loanProducts.find((item) => item.name === searchedProduct) ?? loanProducts[0]!;

  const [selectedProductName, setSelectedProductName] = useState(defaultProduct.name);
  const [principal, setPrincipal] = useState(defaultProduct.defaultPrincipal);
  const [annualRate, setAnnualRate] = useState(defaultProduct.defaultRate);
  const [termYears, setTermYears] = useState(defaultProduct.defaultTermYears);

  useEffect(() => {
    if (!searchedProduct) return;
    const matched = loanProducts.find((item) => item.name === searchedProduct);
    if (!matched) return;
    setSelectedProductName(matched.name);
    setPrincipal(matched.defaultPrincipal);
    setAnnualRate(matched.defaultRate);
    setTermYears(matched.defaultTermYears);
  }, [searchedProduct]);

  const selectedProduct =
    loanProducts.find((item) => item.name === selectedProductName) ?? loanProducts[0]!;

  function handleSelectProduct(name: string) {
    const found = loanProducts.find((item) => item.name === name);
    if (!found) return;
    setSelectedProductName(found.name);
    setPrincipal(found.defaultPrincipal);
    setAnnualRate(found.defaultRate);
    setTermYears(found.defaultTermYears);
  }

  return (
    <>
      <PageBanner
        currentPage="Calculators"
        description="Run monthly EMI estimates, reverse-calculate loan sizes from your monthly budget, and check income-based eligibility—100% locally in your browser."
        eyebrow="Financial planning tools"
        title="Model every number before comparing lender offers."
      />

      <CalculatorTools
        annualRate={annualRate}
        initialMode={searchedMode ?? "emi"}
        onAnnualRateChange={setAnnualRate}
        onPrincipalChange={setPrincipal}
        onSelectProduct={handleSelectProduct}
        onTermYearsChange={setTermYears}
        principal={principal}
        selectedProduct={selectedProduct}
        termYears={termYears}
      />

      <CreditScoreGuide />
      <ClosingCallout />
    </>
  );
}

const scoreFactors = [
  {
    weight: "35%",
    title: "Repayment History",
    detail: "On-time EMI and credit card bill payments carry the single largest positive weight.",
  },
  {
    weight: "30%",
    title: "Credit Utilization",
    detail: "Keeping revolving card balances below 30% of your total limit signals low stress.",
  },
  {
    weight: "15%",
    title: "Credit History Age",
    detail: "Long-standing active accounts in good standing establish repayment consistency.",
  },
  {
    weight: "10%",
    title: "Credit Mix",
    detail: "A healthy balance of secured and unsecured credit reflects broader track record.",
  },
  {
    weight: "10%",
    title: "Recent Inquiries",
    detail: "Spacing out formal loan applications prevents clusters of hard credit pulls.",
  },
];

export function CreditScorePage() {
  return (
    <>
      <PageBanner
        currentPage="Credit Score"
        description="Understand how lenders interpret CIBIL score tiers, what drives your score weightage, and what to refine before submitting a formal loan application."
        eyebrow="Credit readiness"
        title="Prepare your credit profile for lower rate quotes."
      />

      <CreditScoreGuide />

      <section className="border-t border-border bg-[#FFF9F5] py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-wider uppercase text-accent">
              What shapes your score
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-primary sm:text-3xl">
              Five pillars behind typical credit scoring models.
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {scoreFactors.map((factor) => (
              <article
                className="flex flex-col rounded-2xl border border-border bg-white p-5 shadow-2xs"
                key={factor.title}
              >
                <span className="wawa-gradient inline-flex w-fit rounded-full px-3 py-1 font-display text-xs font-extrabold text-white">
                  ~{factor.weight}
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-primary">
                  {factor.title}
                </h3>
                <p className="mt-2 text-xs leading-5 text-muted-foreground">{factor.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ClosingCallout />
    </>
  );
}

export function AboutPage() {
  return (
    <>
      <PageBanner
        currentPage="About Us"
        description="Wawa Finance brings transparent loan education, instant browser-based calculators, and structured lender checklists together—without pressure or data collection."
        eyebrow="About Wawa Finance"
        title="Clear numbers before every borrowing commitment."
      />
      <ValueStrip />
      <AboutWawa />
      <HowItWorks />
      <ComparisonPrinciples />
      <ClosingCallout />
    </>
  );
}

export function InsightsPage() {
  return (
    <>
      <PageBanner
        currentPage="Insights"
        description="Practical playbooks for home, personal, and business borrowing decisions—plus clear answers to the questions borrowers ask most."
        eyebrow="The Wawa Journal"
        title="Guides & answers for smarter loan decisions."
      />
      <Insights />
      <FrequentlyAskedQuestions />
      <ClosingCallout />
    </>
  );
}

const salariedChecklist = [
  "Identity & address verification (PAN, Aadhaar / Passport / Voter ID)",
  "Last 3 months of salary slips and 6 months of bank statements",
  "Latest Form 16 or Income Tax Return summary",
  "Summary of existing loan EMIs and credit card commitments",
];

const businessChecklist = [
  "KYC documents for proprietors, partners, or directors",
  "Last 2–3 years of audited financials and ITR filings",
  "12 months of primary business current-account statements",
  "GST returns, business registration proof, and collateral papers (if secured)",
];

export function ContactPage() {
  const [profileType, setProfileType] = useState<"salaried" | "business">("salaried");
  const activeChecklist = profileType === "salaried" ? salariedChecklist : businessChecklist;
  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(
    `Hi Wawa Finance, I'm preparing a ${profileType === "salaried" ? "salaried" : "business"} loan plan and would like general guidance.`,
  )}`;

  return (
    <>
      <PageBanner
        currentPage="Contact"
        description="Get your document checklist ready before speaking with a lender, or open a quick WhatsApp guidance topic—without submitting personal financial data on this site."
        eyebrow="Guidance & readiness"
        title="Prepare for your lender conversation with clarity."
      />

      <section className="py-12 sm:py-14">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:px-10">
          <div className="rounded-2xl border border-border bg-card p-6 shadow-xs sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="grid size-10 place-items-center rounded-xl bg-brand-tint text-primary">
                  <FileText aria-hidden="true" className="size-5" />
                </span>
                <div>
                  <p className="text-xs font-bold tracking-wider uppercase text-accent">
                    Document checklist
                  </p>
                  <h2 className="font-display text-xl font-bold text-primary">
                    What lenders commonly review
                  </h2>
                </div>
              </div>

              <div
                className="inline-flex rounded-full border border-border bg-muted p-1"
                role="group"
              >
                <button
                  aria-pressed={profileType === "salaried"}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                    profileType === "salaried"
                      ? "wawa-gradient text-white"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                  onClick={() => setProfileType("salaried")}
                  type="button"
                >
                  Salaried
                </button>
                <button
                  aria-pressed={profileType === "business"}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                    profileType === "business"
                      ? "wawa-gradient text-white"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                  onClick={() => setProfileType("business")}
                  type="button"
                >
                  Self-employed / Business
                </button>
              </div>
            </div>

            <ul className="mt-6 grid gap-3 border-t border-border pt-5">
              {activeChecklist.map((item) => (
                <li className="flex items-start gap-3 text-sm leading-6 text-foreground" key={item}>
                  <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-primary text-white">
                    <Check aria-hidden="true" className="size-3.5" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-border bg-brand-tint p-6 sm:p-8">
            <div>
              <p className="text-xs font-bold tracking-wider uppercase text-accent">
                Quick guidance
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-primary">
                Start a WhatsApp topic or run the numbers first.
              </h2>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                Wawa Finance never collects or stores personal financial forms. Use our client-side
                calculators or launch WhatsApp with your selected topic directly.
              </p>
            </div>

            <div className="mt-6 grid gap-3">
              <a
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#1ebe5b]"
                href={whatsappHref}
                rel="noopener noreferrer"
                target="_blank"
              >
                <MessageCircle aria-hidden="true" className="size-4" />
                <span>Open WhatsApp Guidance</span>
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>

              <Button
                asChild
                className="wawa-gradient wawa-gradient-hover h-11 rounded-full border-0 text-white"
              >
                <Link to="/tools">
                  <Calculator aria-hidden="true" />
                  <span>Open EMI &amp; Eligibility Tools</span>
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <FrequentlyAskedQuestions />
    </>
  );
}
