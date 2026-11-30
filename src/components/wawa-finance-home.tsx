import { useMemo, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Calculator,
  Check,
  ChevronDown,
  Gauge,
  HandCoins,
  Landmark,
  Menu,
  Send,
  ShieldCheck,
  Sparkles,
  TrendingDown,
  Users,
  X,
} from "lucide-react";

import homeBuyers from "@/assets/wawa-homebuyers.jpg";
import { CalculatorTools } from "@/components/calculator-tools";
import { CreditScoreGuide } from "@/components/credit-score-guide";
import { WelcomeOffersDialog } from "@/components/welcome-offers-dialog";
import { WhatsAppStickyButton } from "@/components/whatsapp-sticky-button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  articles,
  beyondBorrowingServices,
  categoryFilters,
  faqItems,
  footerNavItems,
  heroShowcaseTiles,
  loanProducts,
  type CategoryFilter,
  type LoanProduct,
} from "@/data/wawa-finance-data";

function BrandMark() {
  return (
    <a
      aria-label="Wawa Finance home"
      className="inline-flex shrink-0 items-center gap-2.5"
      href="#home"
    >
      <span className="wawa-gradient grid size-9 place-items-center rounded-xl font-display text-base font-extrabold text-white shadow-xs">
        W
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-base font-extrabold tracking-tight sm:text-lg">
          <span className="text-[#5B0E2D]">WAWA</span>{" "}
          <span className="text-[#EC742B]">FINANCE</span>
        </span>
        <span className="mt-0.5 text-[10px] font-medium italic text-muted-foreground">
          It&apos;s All About Clarity
        </span>
      </span>
    </a>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 px-4 pt-3.5 sm:px-6 lg:px-8">
      <div className="mx-auto flex min-h-[62px] max-w-6xl items-center justify-between gap-4 rounded-full border border-border/80 bg-white/95 px-5 py-2 shadow-[0_8px_30px_rgb(91,14,45,0.08)] backdrop-blur sm:px-7">
        <BrandMark />

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-5 text-sm font-medium lg:flex xl:gap-6"
        >
          <a className="font-semibold text-[#EC742B] transition-colors" href="#home">
            Home
          </a>
          <a className="text-foreground/85 transition-colors hover:text-[#5B0E2D]" href="#products">
            Products
          </a>

          <DropdownMenu>
            <DropdownMenuTrigger className="inline-flex cursor-pointer items-center gap-1 text-foreground/85 outline-hidden transition-colors hover:text-[#5B0E2D]">
              <span>Tools</span>
              <ChevronDown aria-hidden="true" className="size-3.5 opacity-75" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="center" className="w-52 rounded-xl p-1.5">
              <DropdownMenuItem asChild className="cursor-pointer rounded-lg">
                <a href="#tools">EMI Calculator</a>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="cursor-pointer rounded-lg">
                <a href="#tools">Budget Loan Planner</a>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="cursor-pointer rounded-lg">
                <a href="#tools">Eligibility Estimator</a>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="cursor-pointer rounded-lg">
                <a href="#credit-score">Credit Score Readiness</a>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger className="inline-flex cursor-pointer items-center gap-1 text-foreground/85 outline-hidden transition-colors hover:text-[#5B0E2D]">
              <span>About Us</span>
              <ChevronDown aria-hidden="true" className="size-3.5 opacity-75" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="center" className="w-52 rounded-xl p-1.5">
              <DropdownMenuItem asChild className="cursor-pointer rounded-lg">
                <a href="#about">About Wawa Finance</a>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="cursor-pointer rounded-lg">
                <a href="#how-it-works">How It Works</a>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="cursor-pointer rounded-lg">
                <a href="#comparison">Comparison Principles</a>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger className="inline-flex cursor-pointer items-center gap-1 text-foreground/85 outline-hidden transition-colors hover:text-[#5B0E2D]">
              <span>Guides</span>
              <ChevronDown aria-hidden="true" className="size-3.5 opacity-75" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="center" className="w-52 rounded-xl p-1.5">
              <DropdownMenuItem asChild className="cursor-pointer rounded-lg">
                <a href="#credit-score">Credit Score Tiers</a>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="cursor-pointer rounded-lg">
                <a href="#beyond-borrowing">Insurance &amp; Banking</a>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="cursor-pointer rounded-lg">
                <a href="#faq">Common Questions</a>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <a className="text-foreground/85 transition-colors hover:text-[#5B0E2D]" href="#insights">
            Blog
          </a>
          <a className="text-foreground/85 transition-colors hover:text-[#5B0E2D]" href="#contact">
            Contact
          </a>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Button
            asChild
            className="wawa-gradient wawa-gradient-hover hidden h-10 rounded-full border-0 px-6 text-xs font-extrabold tracking-wider uppercase text-white shadow-sm lg:inline-flex"
          >
            <a href="#tools">Compare Loans</a>
          </Button>
          <Button
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            className="rounded-full lg:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            size="icon"
            type="button"
            variant="outline"
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
      </div>

      {menuOpen ? (
        <nav
          aria-label="Mobile navigation"
          className="mx-auto mt-2 max-w-6xl rounded-2xl border border-border bg-white p-4 shadow-xl lg:hidden"
        >
          <div className="grid gap-1">
            {footerNavItems.map((item) => (
              <a
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-foreground hover:bg-brand-tint hover:text-primary"
                href={item.href}
                key={item.href}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <Button
              asChild
              className="wawa-gradient wawa-gradient-hover mt-2 h-11 rounded-full border-0 text-xs font-extrabold tracking-wider uppercase text-white"
            >
              <a href="#tools" onClick={() => setMenuOpen(false)}>
                Compare Loans <ArrowRight aria-hidden="true" />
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
      <p className="text-xs font-bold tracking-wider uppercase text-accent">{eyebrow}</p>
      <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-primary sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">{description}</p>
    </div>
  );
}

function Hero({
  onChooseProduct,
  onScrollToSection,
}: {
  onChooseProduct: (productName: string) => void;
  onScrollToSection: (sectionId: string) => void;
}) {
  const heroHighlights = [
    { value: "8.40%*", label: "Home loan benchmark" },
    { value: "6 Routes", label: "Loan categories" },
    { value: "3 Tools", label: "EMI, budget & eligibility" },
    { value: "Private", label: "100% browser math" },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#FFF9F4] via-white to-white pb-16 pt-8 sm:pb-20 sm:pt-12 lg:pb-24 lg:pt-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/3 size-[360px] rounded-full bg-[#EC742B]/8 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-10 size-[320px] rounded-full bg-[#5B0E2D]/6 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-14 lg:px-10">
        <div className="min-w-0">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#EC742B]/20 bg-[#FFF3EA] px-4 py-2 text-xs font-semibold text-[#EC742B] shadow-2xs">
            <Users aria-hidden="true" className="size-4 shrink-0" />
            <span>Your Trusted Partner in Loan Solutions</span>
          </div>

          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.07] tracking-tight sm:text-5xl lg:text-[3.4rem]">
            <span className="block text-[#5B0E2D]">Compare Best</span>
            <span className="block text-[#5B0E2D]">Loan Offer</span>
            <span className="block text-[#EC742B]">With Lowest</span>
            <span className="block text-[#EC742B]">Interest Rate</span>
          </h1>

          <p className="mt-5 max-w-lg text-base leading-7 text-muted-foreground sm:text-lg">
            Compare top loan options instantly, estimate monthly EMIs, check income eligibility, and
            plan the right financing path tailored to your goals.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Button
              asChild
              className="wawa-gradient wawa-gradient-hover h-12 rounded-full border-0 px-7 text-sm font-bold text-white shadow-md"
            >
              <a href="#products">
                Explore Loan Options <ArrowRight aria-hidden="true" />
              </a>
            </Button>
            <Button
              asChild
              className="h-12 rounded-full border-[#5B0E2D]/25 bg-white px-6 text-sm font-bold text-[#5B0E2D] hover:bg-[#FFF4EC] hover:text-[#5B0E2D]"
              variant="outline"
            >
              <a href="#tools">
                <Calculator aria-hidden="true" />
                EMI &amp; Eligibility Tools
              </a>
            </Button>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {heroHighlights.map((stat) => (
              <div
                className="rounded-xl border border-border/90 bg-white/90 px-3 py-2.5 shadow-2xs"
                key={stat.label}
              >
                <p className="font-display text-base font-extrabold text-primary">{stat.value}</p>
                <p className="mt-0.5 text-[11px] font-medium text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl">
          <div
            aria-hidden="true"
            className="wawa-dot-grid pointer-events-none absolute -left-5 -top-5 size-28 rounded-xl opacity-80"
          />
          <div
            aria-hidden="true"
            className="wawa-dot-grid pointer-events-none absolute -bottom-5 -right-5 size-28 rounded-xl opacity-80"
          />

          <div className="relative grid grid-cols-3 gap-3 sm:gap-4">
            {heroShowcaseTiles.map((tile, index) => {
              if ("isCenter" in tile) {
                return (
                  <div
                    className="flex items-center justify-center p-2"
                    key={`center-emblem-${index}`}
                  >
                    <a
                      aria-label="Jump to Wawa Finance calculators"
                      className="grid size-24 place-items-center rounded-full border border-border bg-white shadow-[0_14px_34px_rgba(91,14,45,0.16)] transition-transform hover:scale-105 sm:size-28"
                      href="#tools"
                    >
                      <span className="wawa-gradient grid size-18 place-items-center rounded-full p-[3px] sm:size-22">
                        <span className="flex h-full w-full flex-col items-center justify-center rounded-full bg-white leading-none">
                          <span className="bg-gradient-to-br from-[#5B0E2D] to-[#EC742B] bg-clip-text font-display text-2xl font-black tracking-tight text-transparent sm:text-3xl">
                            W
                          </span>
                          <span className="mt-0.5 text-[8px] font-extrabold tracking-widest uppercase text-[#5B0E2D]/75">
                            WAWA
                          </span>
                        </span>
                      </span>
                    </a>
                  </div>
                );
              }

              const Icon = tile.icon;
              return (
                <button
                  className="group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-border/90 bg-white text-left shadow-[0_10px_28px_rgba(91,14,45,0.08)] transition-all hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_18px_36px_rgba(91,14,45,0.14)]"
                  key={tile.title}
                  onClick={() => {
                    if (tile.actionType === "product") {
                      onChooseProduct(tile.target);
                    } else {
                      onScrollToSection(tile.target);
                    }
                  }}
                  type="button"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-4 -top-4 size-12 rounded-full bg-[#FFF4EC] transition-transform group-hover:scale-125"
                  />
                  <div className="relative flex flex-1 flex-col items-center justify-center gap-1.5 px-2 py-3.5 text-center sm:px-3 sm:py-4">
                    <span className="grid size-10 place-items-center rounded-xl bg-[#FFF4EC] text-[#5B0E2D] ring-1 ring-[#EC742B]/15 transition-colors group-hover:bg-[#5B0E2D] group-hover:text-white sm:size-11">
                      <Icon aria-hidden="true" className="size-5" />
                    </span>
                    <span className="text-[10px] font-semibold text-muted-foreground sm:text-[11px]">
                      {tile.subtitle}
                    </span>
                  </div>
                  <div className="wawa-gradient px-2 py-2 text-center text-[10px] font-bold leading-tight text-white sm:text-xs">
                    {tile.title}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function ValueStrip() {
  const values = [
    {
      icon: Landmark,
      title: "6 loan categories",
      text: "Home, property-backed, commercial, personal, education and vehicle paths.",
    },
    {
      icon: Calculator,
      title: "3 planning calculators",
      text: "Estimate EMI, size a budget or check income eligibility in seconds.",
    },
    {
      icon: Gauge,
      title: "Credit score readiness",
      text: "Understand how 750+ vs. building credit tiers shape lender quotes.",
    },
    {
      icon: ShieldCheck,
      title: "100% browser-local",
      text: "Every formula runs client-side with zero forms or financial data collection.",
    },
  ];

  return (
    <section aria-label="Wawa Finance principles" className="border-y border-border bg-[#FFF9F5]">
      <div className="mx-auto grid max-w-7xl divide-y divide-border px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:divide-x lg:divide-y-0 lg:px-10">
        {values.map((value) => {
          const Icon = value.icon;
          return (
            <div
              className="flex items-start gap-3.5 py-5 sm:px-5 lg:px-6 lg:py-6 first:lg:pl-0 last:lg:pr-0"
              key={value.title}
            >
              <span className="mt-0.5 grid size-10 shrink-0 place-items-center rounded-xl bg-white text-accent shadow-2xs ring-1 ring-border">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <div>
                <p className="font-display text-base font-bold text-primary">{value.title}</p>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">{value.text}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function ProductCatalog({
  selectedProductName,
  onChooseProduct,
}: {
  selectedProductName: string;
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
    <section className="scroll-mt-24 py-20 sm:py-24" id="products">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-7 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <SectionHeading
            description="Start with the goal you’re funding. Compare indicative rate ranges, typical tenures and key checks before jumping straight into the calculator."
            eyebrow="Loan products"
            title="A clear path for every financial milestone."
          />
          <div aria-label="Filter loan products" className="flex flex-wrap gap-2" role="group">
            {categoryFilters.map((filter) => (
              <Button
                aria-pressed={activeFilter === filter}
                className={
                  activeFilter === filter
                    ? "wawa-gradient h-9 rounded-full border-0 px-4 text-white shadow-xs"
                    : "h-9 rounded-full px-4 hover:border-accent/50 hover:bg-brand-tint"
                }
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

        <div aria-live="polite" className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProducts.map((product) => {
            const Icon = product.icon;
            const isSelected = product.name === selectedProductName;
            return (
              <article
                className={`flex h-full flex-col rounded-2xl border bg-card p-6 transition-all ${
                  isSelected
                    ? "border-accent shadow-md ring-1 ring-accent/30"
                    : "border-border hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-md"
                }`}
                key={product.name}
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-tint text-primary ring-1 ring-accent/15">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <div className="flex flex-wrap justify-end gap-1.5">
                    {isSelected ? (
                      <span className="wawa-gradient rounded-full px-2.5 py-1 text-[11px] font-bold text-white">
                        In calculator
                      </span>
                    ) : null}
                    <span className="rounded-full bg-brand-tint px-3 py-1 text-xs font-semibold text-primary">
                      {product.tag}
                    </span>
                  </div>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold text-primary">{product.name}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {product.description}
                </p>

                <ul className="mt-4 grid flex-1 gap-1.5 text-xs text-foreground">
                  {product.highlights.map((highlight) => (
                    <li className="flex items-center gap-2" key={highlight}>
                      <Check aria-hidden="true" className="size-3.5 shrink-0 text-accent" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl border border-border/80 bg-muted/60 p-3 text-xs">
                  <div>
                    <p className="text-muted-foreground">Indicative rate*</p>
                    <p className="mt-0.5 font-bold text-foreground">
                      {product.indicativeRateRange}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Typical term</p>
                    <p className="mt-0.5 font-bold text-foreground">{product.typicalTenure}</p>
                  </div>
                </div>

                <Button
                  className={
                    isSelected
                      ? "wawa-gradient wawa-gradient-hover mt-5 h-10 justify-between rounded-full border-0 px-4 text-white"
                      : "mt-5 h-10 justify-between rounded-full px-4 hover:border-accent hover:bg-brand-tint hover:text-primary"
                  }
                  onClick={() => onChooseProduct(product.name)}
                  type="button"
                  variant={isSelected ? "default" : "outline"}
                >
                  <span>Estimate {product.name.toLowerCase()}</span>
                  <ArrowRight aria-hidden="true" />
                </Button>
              </article>
            );
          })}
        </div>

        <p className="mt-4 text-xs text-muted-foreground">
          *Indicative market rate bands are illustrative benchmarks for planning only and vary by
          lender, credit profile and tenure.
        </p>

        <div className="mt-14 scroll-mt-24 border-t border-border pt-10" id="beyond-borrowing">
          <div>
            <p className="text-xs font-bold tracking-wider uppercase text-accent">
              Beyond borrowing
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold text-primary">
              Protection, investments &amp; banking alongside credit.
            </h3>
          </div>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {beyondBorrowingServices.map((service) => {
              const Icon = service.icon;
              return (
                <article
                  className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-2xs transition-all hover:border-accent/40 hover:shadow-sm"
                  key={service.title}
                >
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-tint text-accent">
                      <Icon aria-hidden="true" className="size-5" />
                    </span>
                    <div>
                      <h4 className="font-display text-base font-bold text-primary">
                        {service.title}
                      </h4>
                      <p className="text-xs font-medium text-muted-foreground">
                        {service.subtitle}
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 flex-1 text-sm leading-6 text-muted-foreground">
                    {service.description}
                  </p>
                  <ul className="mt-4 grid gap-1.5 border-t border-border pt-4 text-xs text-foreground">
                    {service.checklist.map((item) => (
                      <li className="flex items-center gap-2" key={item}>
                        <Check aria-hidden="true" className="size-3.5 shrink-0 text-accent" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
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
      text: "Pick the loan category that matches your home, business, education or vehicle plan.",
      icon: HandCoins,
    },
    {
      number: "02",
      title: "Model your budget",
      text: "Test loan amounts, interest rates, tenures and income eligibility locally.",
      icon: Calculator,
    },
    {
      number: "03",
      title: "Check credit & costs",
      text: "Review credit score bands, total interest and upfront processing fees side by side.",
      icon: BookOpen,
    },
    {
      number: "04",
      title: "Compare lender quotes",
      text: "Approach banks or NBFCs with clear target numbers and sharper questions.",
      icon: Landmark,
    },
  ];

  return (
    <section
      className="scroll-mt-24 border-y border-border bg-[#FFF9F5] py-20 sm:py-24"
      id="how-it-works"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          description="A clearer, calmer workflow from your first estimate to an informed conversation with a lender."
          eyebrow="How it works"
          title="Four steps. Zero pressure to rush."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <article
                className="rounded-2xl border border-border bg-white p-6 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-md"
                key={step.number}
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="wawa-gradient inline-flex rounded-full px-3 py-1 font-display text-xs font-extrabold text-white">
                    STEP {step.number}
                  </span>
                  <Icon aria-hidden="true" className="size-5 text-accent" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-primary">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{step.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ComparisonPrinciples() {
  const principles = [
    {
      title: "Total cost over headline rate",
      text: "Compare cumulative interest, processing fees, valuation charges and insurance add-ons across the full tenure.",
    },
    {
      title: "Monthly breathing room",
      text: "Leave a reliable margin in your household or business budget so one unexpected bill never strains an EMI.",
    },
    {
      title: "Flexibility to prepay",
      text: "Check whether rates are fixed or benchmark-linked and confirm part-prepayment or foreclosure rules early.",
    },
  ];

  return (
    <section className="scroll-mt-24 border-t border-border py-20 sm:py-24" id="comparison">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.88fr_1.12fr] lg:items-start lg:gap-14 lg:px-10">
        <div>
          <p className="text-xs font-bold tracking-wider uppercase text-accent">
            Look beyond the headline
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-primary sm:text-4xl">
            A good comparison weighs the whole picture.
          </h2>
          <p className="mt-4 text-base leading-7 text-muted-foreground">
            The lowest monthly installment can hide a much larger interest bill over 20 or 30 years.
            Ask the same three questions for every lender offer.
          </p>

          <div className="mt-7 rounded-2xl border border-border bg-brand-tint p-5">
            <div className="flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-primary">
              <TrendingDown aria-hidden="true" className="size-4 text-accent" />
              <span>Illustrative example (₹35L @ 8.75%)</span>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl border border-border bg-white p-3">
                <p className="font-semibold text-muted-foreground">25-year tenure</p>
                <p className="mt-1 font-display text-sm font-extrabold text-foreground">
                  ₹28,775/mo
                </p>
                <p className="mt-0.5 text-muted-foreground">Higher total interest</p>
              </div>
              <div className="rounded-xl border border-accent/40 bg-white p-3">
                <p className="font-semibold text-accent">15-year tenure</p>
                <p className="mt-1 font-display text-sm font-extrabold text-primary">₹34,981/mo</p>
                <p className="mt-0.5 font-medium text-foreground">Saves ~₹23.4L interest</p>
              </div>
            </div>
          </div>
        </div>

        <div className="divide-y divide-border rounded-2xl border border-border bg-card px-6 shadow-2xs">
          {principles.map((principle, index) => (
            <article
              className="grid grid-cols-[44px_minmax(0,1fr)] gap-4 py-6 sm:grid-cols-[52px_minmax(0,1fr)]"
              key={principle.title}
            >
              <span className="font-display text-lg font-extrabold text-accent">0{index + 1}</span>
              <div>
                <h3 className="font-display text-lg font-bold text-primary">{principle.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-muted-foreground">{principle.text}</p>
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
    "All planning numbers are clearly marked as illustrative estimates.",
    "Loan categories are structured around real personal, home and business milestones.",
    "No personal income, phone or credit data is collected or transmitted.",
    "Final rates, fees and eligibility are always confirmed directly with your lender.",
  ];

  return (
    <section
      className="scroll-mt-24 border-y border-border bg-brand-tint py-20 sm:py-24"
      id="about"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 md:grid-cols-[0.88fr_1.12fr] md:items-center lg:gap-14 lg:px-10">
        <div className="relative overflow-hidden rounded-2xl border border-border bg-white shadow-md">
          <img
            alt="A couple reviewing their home plans and budget together"
            className="aspect-[1.32] h-full w-full object-cover object-[64%_center]"
            height={1280}
            src={homeBuyers}
            width={1536}
          />
          <div className="wawa-gradient absolute bottom-3 left-3 right-3 rounded-xl px-4 py-2.5 text-xs font-semibold text-white shadow-md">
            Clarity first: plan EMIs &amp; credit readiness before submitting any application.
          </div>
        </div>

        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase text-accent">
            <Sparkles aria-hidden="true" className="size-3.5" />
            About Wawa Finance
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-primary sm:text-4xl">
            Built to help you compare before you commit.
          </h2>
          <p className="mt-4 text-sm leading-6 text-muted-foreground sm:text-base">
            Borrowing decisions shape years of cash flow. Wawa Finance brings structured product
            overviews, transparent math and practical lender checklists together in one calm place.
          </p>
          <div className="mt-6 rounded-2xl border border-border bg-white p-5 shadow-2xs sm:p-6">
            <ul className="grid gap-3">
              {commitments.map((commitment) => (
                <li
                  className="flex min-w-0 items-start gap-3 text-sm leading-6 text-foreground"
                  key={commitment}
                >
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary text-white">
                    <Check aria-hidden="true" className="size-3.5" />
                  </span>
                  <span className="min-w-0">{commitment}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Insights() {
  return (
    <section className="scroll-mt-24 py-20 sm:py-24" id="insights">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-7 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <SectionHeading
            description="Straightforward playbooks for the real questions that arise before signing a loan agreement."
            eyebrow="The Wawa journal"
            title="A little more clarity goes a long way."
          />
          <a
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent hover:underline"
            href="#faq"
          >
            Browse common questions <ArrowRight aria-hidden="true" className="size-4" />
          </a>
        </div>
        <div className="mt-9 grid gap-5 md:grid-cols-3">
          {articles.map((article) => (
            <article
              className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-2xs transition-all hover:border-accent/40 hover:shadow-sm"
              key={article.title}
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-bold tracking-wider uppercase text-accent">
                  {article.category}
                </p>
                <span className="rounded-full bg-brand-tint px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                  {article.readTime}
                </span>
              </div>
              <h3 className="mt-4 font-display text-xl font-bold leading-snug text-primary">
                {article.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">
                {article.description}
              </p>
              <details className="group mt-5 border-t border-border pt-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold text-primary hover:text-accent">
                  Read the key points
                  <ChevronDown
                    aria-hidden="true"
                    className="size-4 shrink-0 transition-transform group-open:rotate-180"
                  />
                </summary>
                <ul className="mt-4 grid gap-3">
                  {article.points.map((point) => (
                    <li
                      className="flex items-start gap-2.5 text-sm leading-6 text-muted-foreground"
                      key={point}
                    >
                      <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-accent" />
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
    <section className="scroll-mt-24 border-y border-border bg-[#FFF9F5] py-20 sm:py-24" id="faq">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 md:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-10">
        <div>
          <SectionHeading
            description="Clear answers before you speak with a bank or lending advisor."
            eyebrow="Frequently asked"
            title="Good questions lead to better decisions."
          />
          <Button
            asChild
            className="mt-6 rounded-full border-primary/25 text-primary hover:bg-brand-tint"
            variant="outline"
          >
            <a href="#tools">
              Try the calculators <ArrowRight aria-hidden="true" />
            </a>
          </Button>
        </div>
        <Accordion
          className="rounded-2xl border border-border bg-white px-6"
          collapsible
          type="single"
        >
          {faqItems.map((item, index) => (
            <AccordionItem
              className="border-border last:border-b-0"
              key={item.question}
              value={`faq-${index}`}
            >
              <AccordionTrigger className="gap-4 py-5 text-left text-base font-semibold text-primary hover:no-underline">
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
    <section className="scroll-mt-24 py-16 sm:py-20" id="contact">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="wawa-gradient grid gap-6 rounded-3xl px-6 py-10 text-white shadow-lg sm:px-10 sm:py-12 md:grid-cols-[minmax(0,1fr)_auto] md:items-center lg:px-12">
          <div className="min-w-0">
            <p className="text-xs font-bold tracking-wider uppercase text-white/80">
              Your next step starts here
            </p>
            <h2 className="mt-2 max-w-2xl font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
              Start with a clear plan. The rest can follow.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button
              asChild
              className="h-12 shrink-0 rounded-full bg-white px-6 font-bold text-[#5B0E2D] hover:bg-white/90"
            >
              <a href="#tools">
                Estimate EMI <Calculator aria-hidden="true" />
              </a>
            </Button>
            <Button
              asChild
              className="h-12 shrink-0 rounded-full border-white/40 bg-transparent px-6 font-bold text-white hover:bg-white/15 hover:text-white"
              variant="outline"
            >
              <a href="#products">
                Compare loan types <ArrowRight aria-hidden="true" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer({ onChooseProduct }: { onChooseProduct: (name: string) => void }) {
  return (
    <footer className="border-t border-border bg-[#FFF9F5] pb-16 sm:pb-6">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[minmax(0,1.2fr)_auto_auto] lg:items-start lg:gap-14 lg:px-10">
        <div className="max-w-xl">
          <BrandMark />
          <p className="mt-4 text-sm leading-6 text-muted-foreground">
            Explore loan types, run private EMI and eligibility estimates, and prepare sharper
            questions before comparing lender quotes.
          </p>
          <p className="mt-4 text-xs leading-5 text-muted-foreground">
            Information and calculator results are for general planning only, not financial advice
            or a loan offer. Rates, fees, eligibility and approval are set by the lender. Please
            confirm current terms directly with the relevant financial institution.
          </p>
        </div>

        <nav aria-label="Footer loan shortcuts" className="grid gap-2.5 text-sm">
          <p className="font-display text-xs font-bold tracking-wider uppercase text-primary">
            Popular calculators
          </p>
          {loanProducts.slice(0, 4).map((product) => (
            <button
              className="cursor-pointer text-left text-muted-foreground transition-colors hover:text-accent"
              key={product.name}
              onClick={() => onChooseProduct(product.name)}
              type="button"
            >
              {product.name}
            </button>
          ))}
        </nav>

        <nav aria-label="Footer navigation" className="grid gap-2.5 text-sm">
          <p className="font-display text-xs font-bold tracking-wider uppercase text-primary">
            Explore
          </p>
          {footerNavItems.map((item) => (
            <a
              className="text-muted-foreground transition-colors hover:text-accent"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </a>
          ))}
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
  const defaultProduct = loanProducts[0]!;
  const [selectedProductName, setSelectedProductName] = useState(defaultProduct.name);
  const [principal, setPrincipal] = useState(defaultProduct.defaultPrincipal);
  const [annualRate, setAnnualRate] = useState(defaultProduct.defaultRate);
  const [termYears, setTermYears] = useState(defaultProduct.defaultTermYears);

  const selectedProduct: LoanProduct =
    loanProducts.find((item) => item.name === selectedProductName) ?? defaultProduct;

  function applyProductPreset(name: string) {
    const found = loanProducts.find((item) => item.name === name);
    if (!found) return;
    setSelectedProductName(found.name);
    setPrincipal(found.defaultPrincipal);
    setAnnualRate(found.defaultRate);
    setTermYears(found.defaultTermYears);
  }

  function chooseProductAndScroll(name: string) {
    applyProductPreset(name);
    document.getElementById("tools")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function scrollToSection(sectionId: string) {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-background focus:px-4 focus:py-3 focus:text-foreground"
        href="#main"
      >
        Skip to content
      </a>
      <Header />
      <WelcomeOffersDialog onChooseProduct={chooseProductAndScroll} />
      <WhatsAppStickyButton />
      <a
        className="wawa-gradient wawa-gradient-hover fixed right-0 top-1/2 z-30 hidden -translate-y-1/2 items-center gap-2 rounded-l-xl px-4 py-2.5 text-xs font-bold text-white shadow-lg md:inline-flex"
        href="#tools"
      >
        <Send aria-hidden="true" className="size-3.5" />
        <span>Quick EMI</span>
      </a>
      <main id="main">
        <div id="home">
          <Hero onChooseProduct={chooseProductAndScroll} onScrollToSection={scrollToSection} />
        </div>
        <ValueStrip />
        <ProductCatalog
          onChooseProduct={chooseProductAndScroll}
          selectedProductName={selectedProduct.name}
        />
        <HowItWorks />
        <CalculatorTools
          annualRate={annualRate}
          onAnnualRateChange={setAnnualRate}
          onPrincipalChange={setPrincipal}
          onSelectProduct={applyProductPreset}
          onTermYearsChange={setTermYears}
          principal={principal}
          selectedProduct={selectedProduct}
          termYears={termYears}
        />
        <CreditScoreGuide />
        <ComparisonPrinciples />
        <AboutWawa />
        <Insights />
        <FrequentlyAskedQuestions />
        <ClosingCallout />
      </main>
      <Footer onChooseProduct={chooseProductAndScroll} />
    </div>
  );
}
