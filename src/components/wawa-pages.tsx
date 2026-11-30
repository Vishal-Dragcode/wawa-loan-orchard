import { useEffect, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Calculator,
  Check,
  Clock,
  FileText,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";

import { CalculatorTools, type ToolMode } from "@/components/calculator-tools";
import { ContactInquiryForm } from "@/components/contact-inquiry-form";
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
  ScrollReveal,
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
        description="Explore all six loan categories side by side, check indicative market rate bands and typical tenures, and jump directly into the calculator with pre-filled assumptions."
        eyebrow="Loan solutions"
        title="Compare financing routes built around real goals."
      />

      <ScrollReveal>
        <ProductCatalog onChooseProduct={openCalculatorFor} selectedProductName="" />
      </ScrollReveal>

      <ScrollReveal>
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
      </ScrollReveal>

      <ScrollReveal>
        <ClosingCallout />
      </ScrollReveal>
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
        description="Run monthly EMI estimates, reverse-calculate loan sizes from your monthly budget, and check income-based eligibility—100% locally in your browser."
        eyebrow="Financial planning tools"
        title="Model every number before comparing lender offers."
      />

      <ScrollReveal>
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
          variant="light"
        />
      </ScrollReveal>

      <ScrollReveal>
        <CreditScoreGuide />
      </ScrollReveal>
      <ScrollReveal>
        <ClosingCallout />
      </ScrollReveal>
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
        description="Understand how lenders interpret CIBIL score tiers, what drives your score weightage, and what to refine before submitting a formal loan application."
        eyebrow="Credit readiness"
        title="Prepare your credit profile for lower rate quotes."
      />

      <ScrollReveal>
        <CreditScoreGuide />
      </ScrollReveal>

      <ScrollReveal>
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
              {scoreFactors.map((factor, index) => (
                <article
                  className="ui-card-bounce ui-stagger-card flex flex-col rounded-2xl border border-border bg-white p-5 shadow-2xs"
                  key={factor.title}
                  style={{ "--ui-index": index } as React.CSSProperties}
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
      </ScrollReveal>

      <ScrollReveal>
        <ClosingCallout />
      </ScrollReveal>
    </>
  );
}

export function AboutPage() {
  return (
    <>
      <PageBanner
        description="Wawa Finance brings transparent loan education, instant browser-based calculators, and structured lender checklists together—without pressure or data collection."
        eyebrow="About Wawa Finance"
        title="Clear numbers before every borrowing commitment."
      />
      <ScrollReveal>
        <ValueStrip />
      </ScrollReveal>
      <ScrollReveal>
        <AboutWawa />
      </ScrollReveal>
      <ScrollReveal>
        <HowItWorks />
      </ScrollReveal>
      <ScrollReveal>
        <ComparisonPrinciples />
      </ScrollReveal>
      <ScrollReveal>
        <ClosingCallout />
      </ScrollReveal>
    </>
  );
}

export function InsightsPage() {
  return (
    <>
      <PageBanner
        description="Practical playbooks for home, personal, and business borrowing decisions—plus clear answers to the questions borrowers ask most."
        eyebrow="The Wawa Journal"
        title="Guides & answers for smarter loan decisions."
      />
      <ScrollReveal>
        <Insights />
      </ScrollReveal>
      <ScrollReveal>
        <FrequentlyAskedQuestions />
      </ScrollReveal>
      <ScrollReveal>
        <ClosingCallout />
      </ScrollReveal>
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
        description="Send us a general loan question, review the documents lenders typically ask for, or open a quick WhatsApp guidance topic—all without sharing sensitive financial records."
        eyebrow="Contact & readiness"
        title="Reach Wawa Finance with complete clarity."
      />

      <ScrollReveal>
        <section className="py-12 sm:py-14" id="contact-form">
          <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:px-10">
            <ContactInquiryForm />

            <div className="grid gap-6">
              <div className="ui-card-bounce rounded-2xl border border-border bg-brand-tint p-6 sm:p-8">
                <p className="text-xs font-bold tracking-wider uppercase text-accent">
                  Quick guidance
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-primary">
                  Start on WhatsApp or run the numbers first.
                </h2>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  Prefer direct chat or self-service modeling? Launch WhatsApp with a pre-filled
                  topic or compare tenures locally in our calculators.
                </p>

                <div className="mt-6 grid gap-3">
                  <a
                    className="ui-btn-bounce inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 text-sm font-bold text-white shadow-sm hover:bg-[#1ebe5b]"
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
                    className="wawa-gradient wawa-gradient-hover ui-btn-bounce h-11 rounded-full border-0 text-white"
                  >
                    <Link to="/tools">
                      <Calculator aria-hidden="true" />
                      <span>Open EMI &amp; Eligibility Tools</span>
                      <ArrowRight aria-hidden="true" />
                    </Link>
                  </Button>
                </div>
              </div>

              <div className="ui-card-bounce grid gap-4 rounded-2xl border border-border bg-card p-6 shadow-2xs">
                <div className="flex items-start gap-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-tint text-accent">
                    <Clock aria-hidden="true" className="size-4" />
                  </span>
                  <div>
                    <p className="font-display text-sm font-bold text-primary">Guidance hours</p>
                    <p className="mt-0.5 text-xs leading-5 text-muted-foreground">
                      Monday – Saturday · 10:00 AM to 8:00 PM IST
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 border-t border-border pt-4">
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-tint text-accent">
                    <ShieldCheck aria-hidden="true" className="size-4" />
                  </span>
                  <div>
                    <p className="font-display text-sm font-bold text-primary">Privacy assurance</p>
                    <p className="mt-0.5 text-xs leading-5 text-muted-foreground">
                      Inquiries stay browser-local until you choose to open WhatsApp—zero
                      third-party credit pulls or spam.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="border-t border-border bg-[#FFF9F5] py-12 sm:py-14">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="ui-card-bounce rounded-2xl border border-border bg-card p-6 shadow-xs sm:p-8">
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
                    className={`ui-btn-bounce cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold ${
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
                    className={`ui-btn-bounce cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold ${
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

              <ul
                className="ui-enter mt-6 grid gap-3 border-t border-border pt-5 sm:grid-cols-2"
                key={profileType}
              >
                {activeChecklist.map((item) => (
                  <li
                    className="flex items-start gap-3 text-sm leading-6 text-foreground"
                    key={item}
                  >
                    <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-primary text-white">
                      <Check aria-hidden="true" className="size-3.5" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <FrequentlyAskedQuestions />
      </ScrollReveal>
    </>
  );
}
