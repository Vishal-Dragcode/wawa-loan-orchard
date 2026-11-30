import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Banknote, CalendarRange, CheckCircle2, ChevronDown, Info } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatRupees, loanProducts, type LoanProduct } from "@/data/wawa-finance-data";
import {
  calculateEligibility,
  calculateEmiBreakdown,
  calculateLoanAmount,
  calculateYearlySchedule,
  clampPlanningValue,
  compareLoanTenures,
} from "@/lib/finance-calculations";

export type ToolMode = "emi" | "budget" | "eligibility";

const amountPresets = [
  { label: "₹5L", value: 500_000 },
  { label: "₹15L", value: 1_500_000 },
  { label: "₹25L", value: 2_500_000 },
  { label: "₹50L", value: 5_000_000 },
  { label: "₹1Cr", value: 10_000_000 },
];

const termPresets = [5, 10, 15, 20, 25];

function PrincipalInterestRing({
  principalPercent,
  interestPercent,
}: {
  principalPercent: number;
  interestPercent: number;
}) {
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const clampedPrincipal = clampPlanningValue(principalPercent, 0, 100);
  const principalArc = (clampedPrincipal / 100) * circumference;

  return (
    <div className="flex items-center gap-4">
      <svg aria-hidden="true" className="size-24 shrink-0 -rotate-90" viewBox="0 0 96 96">
        <circle
          cx="48"
          cy="48"
          fill="none"
          r={radius}
          stroke="currentColor"
          strokeWidth="10"
          className="text-accent/30"
        />
        <circle
          cx="48"
          cy="48"
          fill="none"
          r={radius}
          stroke="currentColor"
          strokeDasharray={`${principalArc} ${circumference}`}
          strokeLinecap="round"
          strokeWidth="10"
          className="text-primary transition-all duration-300"
        />
      </svg>
      <div className="grid gap-1.5 text-xs">
        <div className="flex items-center gap-2">
          <span className="size-2.5 rounded-full bg-primary" />
          <span className="text-muted-foreground">Principal</span>
          <span className="font-bold tabular-nums text-foreground">{principalPercent}%</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="size-2.5 rounded-full bg-accent" />
          <span className="text-muted-foreground">Interest</span>
          <span className="font-bold tabular-nums text-foreground">{interestPercent}%</span>
        </div>
      </div>
    </div>
  );
}

type CalculatorToolsProps = {
  selectedProduct: LoanProduct;
  onSelectProduct: (productName: string) => void;
  principal: number;
  onPrincipalChange: (value: number) => void;
  annualRate: number;
  onAnnualRateChange: (value: number) => void;
  termYears: number;
  onTermYearsChange: (value: number) => void;
  initialMode?: ToolMode;
  variant?: "dark" | "light";
};

const modeOptions: Array<{ id: ToolMode; label: string }> = [
  { id: "emi", label: "Estimate EMI" },
  { id: "budget", label: "Plan a budget" },
  { id: "eligibility", label: "Check eligibility" },
];

export function CalculatorTools({
  selectedProduct,
  onSelectProduct,
  principal,
  onPrincipalChange,
  annualRate,
  onAnnualRateChange,
  termYears,
  onTermYearsChange,
  initialMode = "emi",
  variant = "dark",
}: CalculatorToolsProps) {
  const isLight = variant === "light";
  const [mode, setMode] = useState<ToolMode>(initialMode);

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);
  const [monthlyBudget, setMonthlyBudget] = useState(25_000);
  const [monthlyIncome, setMonthlyIncome] = useState(120_000);
  const [existingEmis, setExistingEmis] = useState(12_000);
  const [showSchedule, setShowSchedule] = useState(false);

  const safePrincipal = clampPlanningValue(principal, 50_000, 50_000_000);
  const safeRate = clampPlanningValue(annualRate, 0, 36);
  const safeTerm = clampPlanningValue(termYears, 1, 30);
  const safeBudget = clampPlanningValue(monthlyBudget, 1_000, 500_000);
  const safeIncome = clampPlanningValue(monthlyIncome, 10_000, 2_500_000);
  const safeExistingEmis = clampPlanningValue(existingEmis, 0, 1_000_000);

  const emiBreakdown = useMemo(
    () => calculateEmiBreakdown(safePrincipal, safeRate, safeTerm),
    [safePrincipal, safeRate, safeTerm],
  );

  const estimatedBudgetLoan = useMemo(
    () => calculateLoanAmount(safeBudget, safeRate, safeTerm),
    [safeBudget, safeRate, safeTerm],
  );

  const budgetBreakdown = useMemo(
    () => calculateEmiBreakdown(estimatedBudgetLoan, safeRate, safeTerm),
    [estimatedBudgetLoan, safeRate, safeTerm],
  );

  const eligibility = useMemo(
    () =>
      calculateEligibility({
        monthlyIncome: safeIncome,
        existingEmis: safeExistingEmis,
        annualRatePercent: safeRate,
        termYears: safeTerm,
      }),
    [safeIncome, safeExistingEmis, safeRate, safeTerm],
  );

  const tenureComparisons = useMemo(
    () => compareLoanTenures(safePrincipal, safeRate, safeTerm),
    [safePrincipal, safeRate, safeTerm],
  );

  const yearlySchedule = useMemo(
    () => (showSchedule ? calculateYearlySchedule(safePrincipal, safeRate, safeTerm) : []),
    [safePrincipal, safeRate, safeTerm, showSchedule],
  );

  const activeBreakdown = mode === "emi" ? emiBreakdown : budgetBreakdown;

  return (
    <section
      className={`scroll-mt-24 py-12 sm:py-14 ${
        isLight
          ? "border-b border-border bg-[#FFF9F5] text-foreground"
          : "bg-gradient-to-br from-[#470922] via-[#5B0E2D] to-[#7A1837] text-white"
      }`}
      id="tools"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start lg:gap-12">
          <div className="lg:sticky lg:top-28">
            <p
              className={`text-xs font-bold tracking-wider uppercase ${
                isLight ? "text-accent" : "text-[#FFB07D]"
              }`}
            >
              Planning tools
            </p>
            <h2
              className={`mt-3 font-display text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl ${
                isLight ? "text-primary" : ""
              }`}
            >
              Put the monthly number in focus.
            </h2>
            <p
              className={`mt-4 max-w-xl text-base leading-7 ${
                isLight ? "text-muted-foreground" : "text-white/85"
              }`}
            >
              Compare EMI, budget-based loan sizing and income eligibility locally in your browser.
              No personal details are submitted or saved.
            </p>

            <div
              aria-label="Choose a calculator"
              className={`mt-7 inline-flex flex-wrap gap-2 rounded-xl p-1.5 ${
                isLight ? "border border-border bg-white shadow-2xs" : "bg-white/10"
              }`}
              role="group"
            >
              {modeOptions.map((option) => (
                <Button
                  aria-pressed={mode === option.id}
                  className={
                    mode === option.id
                      ? "ui-btn-bounce h-10 rounded-lg bg-[#EC742B] px-4 font-semibold text-white hover:bg-[#dc641d]"
                      : isLight
                        ? "ui-btn-bounce h-10 rounded-lg px-4 text-primary hover:bg-brand-tint hover:text-primary"
                        : "ui-btn-bounce h-10 rounded-lg px-4 text-white hover:bg-white/15 hover:text-white"
                  }
                  key={option.id}
                  onClick={() => setMode(option.id)}
                  type="button"
                  variant="ghost"
                >
                  {option.label}
                </Button>
              ))}
            </div>

            <div
              className={`mt-7 rounded-2xl p-5 ${
                isLight
                  ? "border border-border bg-white shadow-xs"
                  : "border border-white/15 bg-white/8 backdrop-blur-xs"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <p
                  className={`text-xs font-bold tracking-wider uppercase ${
                    isLight ? "text-accent" : "text-[#FFB07D]"
                  }`}
                >
                  Active profile
                </p>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    isLight ? "bg-brand-tint text-primary" : "bg-white/15"
                  }`}
                >
                  {selectedProduct.typicalTenure}
                </span>
              </div>
              <p className={`mt-2 font-display text-lg font-bold ${isLight ? "text-primary" : ""}`}>
                {selectedProduct.name}
              </p>
              <p className={`mt-1 text-sm ${isLight ? "text-muted-foreground" : "text-white/80"}`}>
                Illustrative market range: {selectedProduct.indicativeRateRange}
              </p>
              <ul
                className={`mt-4 grid gap-2 text-xs ${
                  isLight ? "text-foreground" : "text-white/90"
                }`}
              >
                {selectedProduct.highlights.map((tip) => (
                  <li className="flex items-center gap-2" key={tip}>
                    <CheckCircle2
                      aria-hidden="true"
                      className={`size-3.5 shrink-0 ${isLight ? "text-accent" : "text-[#FFB07D]"}`}
                    />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div
            className={`overflow-hidden rounded-2xl border bg-background text-foreground ${
              isLight ? "border-border shadow-lg" : "border-white/15 shadow-2xl"
            }`}
          >
            <div className="grid md:grid-cols-[minmax(0,1.08fr)_minmax(270px,0.92fr)]">
              <div className="min-w-0 p-5 sm:p-7">
                <div className="grid gap-5">
                  <div className="grid gap-2">
                    <label className="text-sm font-semibold" htmlFor="loan-product-select">
                      Loan type
                    </label>
                    <Select onValueChange={onSelectProduct} value={selectedProduct.name}>
                      <SelectTrigger
                        aria-label="Selected loan type"
                        className="h-11 rounded-lg border-border bg-background"
                        id="loan-product-select"
                      >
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

                  {mode === "emi" ? (
                    <div className="grid gap-2.5">
                      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
                        <label className="text-sm font-semibold" htmlFor="loan-amount">
                          Loan amount
                        </label>
                        <span className="shrink-0 rounded-md bg-brand-tint px-2.5 py-1 text-sm font-bold tabular-nums text-primary">
                          {formatRupees(safePrincipal)}
                        </span>
                      </div>
                      <Input
                        aria-label="Loan amount in rupees"
                        className="h-11 rounded-lg border-border bg-background tabular-nums"
                        id="loan-amount"
                        max={50_000_000}
                        min={50_000}
                        onChange={(event) => {
                          const raw = Number(event.currentTarget.value);
                          onPrincipalChange(Number.isFinite(raw) ? raw : 0);
                        }}
                        step={50_000}
                        type="number"
                        value={principal}
                      />
                      <input
                        aria-label="Adjust loan amount"
                        className="wawa-range w-full"
                        max={50_000_000}
                        min={50_000}
                        onChange={(event) => onPrincipalChange(Number(event.currentTarget.value))}
                        step={50_000}
                        type="range"
                        value={safePrincipal}
                      />
                      <div className="flex flex-wrap gap-1.5 pt-0.5">
                        {amountPresets.map((preset) => (
                          <button
                            className={`cursor-pointer rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors ${
                              safePrincipal === preset.value
                                ? "border-primary bg-primary text-primary-foreground"
                                : "border-border bg-muted/60 text-muted-foreground hover:bg-brand-tint hover:text-primary"
                            }`}
                            key={preset.label}
                            onClick={() => onPrincipalChange(preset.value)}
                            type="button"
                          >
                            {preset.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : null}

                  {mode === "budget" ? (
                    <div className="grid gap-2.5">
                      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
                        <label className="text-sm font-semibold" htmlFor="monthly-budget">
                          Comfortable monthly budget
                        </label>
                        <span className="shrink-0 rounded-md bg-brand-tint px-2.5 py-1 text-sm font-bold tabular-nums text-primary">
                          {formatRupees(safeBudget)}
                        </span>
                      </div>
                      <Input
                        aria-label="Comfortable monthly budget in rupees"
                        className="h-11 rounded-lg border-border bg-background tabular-nums"
                        id="monthly-budget"
                        max={500_000}
                        min={1_000}
                        onChange={(event) => {
                          const raw = Number(event.currentTarget.value);
                          setMonthlyBudget(Number.isFinite(raw) ? raw : 0);
                        }}
                        step={1_000}
                        type="number"
                        value={monthlyBudget}
                      />
                      <input
                        aria-label="Adjust monthly budget"
                        className="wawa-range w-full"
                        max={500_000}
                        min={1_000}
                        onChange={(event) => setMonthlyBudget(Number(event.currentTarget.value))}
                        step={1_000}
                        type="range"
                        value={safeBudget}
                      />
                    </div>
                  ) : null}

                  {mode === "eligibility" ? (
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="grid gap-2">
                        <label className="text-sm font-semibold" htmlFor="monthly-income">
                          Net monthly income
                        </label>
                        <Input
                          aria-label="Net monthly income in rupees"
                          className="h-11 rounded-lg border-border bg-background tabular-nums"
                          id="monthly-income"
                          max={2_500_000}
                          min={10_000}
                          onChange={(event) => {
                            const raw = Number(event.currentTarget.value);
                            setMonthlyIncome(Number.isFinite(raw) ? raw : 0);
                          }}
                          step={5_000}
                          type="number"
                          value={monthlyIncome}
                        />
                      </div>
                      <div className="grid gap-2">
                        <label className="text-sm font-semibold" htmlFor="existing-emis">
                          Existing monthly EMIs
                        </label>
                        <Input
                          aria-label="Existing monthly EMIs in rupees"
                          className="h-11 rounded-lg border-border bg-background tabular-nums"
                          id="existing-emis"
                          max={1_000_000}
                          min={0}
                          onChange={(event) => {
                            const raw = Number(event.currentTarget.value);
                            setExistingEmis(Number.isFinite(raw) ? raw : 0);
                          }}
                          step={1_000}
                          type="number"
                          value={existingEmis}
                        />
                      </div>
                    </div>
                  ) : null}

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="grid gap-2">
                      <label className="text-sm font-semibold" htmlFor="annual-rate">
                        Annual interest rate
                      </label>
                      <div className="relative">
                        <Input
                          className="h-11 rounded-lg border-border bg-background pr-9 tabular-nums"
                          id="annual-rate"
                          max={36}
                          min={0}
                          onChange={(event) => {
                            const raw = Number(event.currentTarget.value);
                            onAnnualRateChange(Number.isFinite(raw) ? raw : 0);
                          }}
                          step={0.1}
                          type="number"
                          value={annualRate}
                        />
                        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                          %
                        </span>
                      </div>
                    </div>
                    <div className="grid gap-2">
                      <label className="text-sm font-semibold" htmlFor="loan-term">
                        Repayment term
                      </label>
                      <div className="relative">
                        <Input
                          className="h-11 rounded-lg border-border bg-background pr-14 tabular-nums"
                          id="loan-term"
                          max={30}
                          min={1}
                          onChange={(event) => {
                            const raw = Number(event.currentTarget.value);
                            onTermYearsChange(Number.isFinite(raw) ? raw : 1);
                          }}
                          type="number"
                          value={termYears}
                        />
                        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                          years
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="mr-1 text-xs font-medium text-muted-foreground">
                      Quick tenure:
                    </span>
                    {termPresets.map((yr) => (
                      <button
                        className={`cursor-pointer rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors ${
                          safeTerm === yr
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border bg-muted/60 text-muted-foreground hover:bg-brand-tint hover:text-primary"
                        }`}
                        key={yr}
                        onClick={() => onTermYearsChange(yr)}
                        type="button"
                      >
                        {yr}y
                      </button>
                    ))}
                  </div>

                  <p className="flex items-start gap-2 text-xs leading-5 text-muted-foreground">
                    <Info aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-accent" />
                    <span>
                      {mode === "emi"
                        ? "EMI uses standard monthly reducing-balance compounding."
                        : mode === "budget"
                          ? "Estimates maximum loan principal supported by your chosen monthly budget."
                          : "Uses a conservative 50% income-to-obligation planning ceiling minus existing EMIs."}{" "}
                      Figures are illustrative, not a lender quote.
                    </span>
                  </p>
                </div>
              </div>

              <div className="flex min-w-0 flex-col justify-between border-t border-border bg-brand-tint p-5 md:border-l md:border-t-0 sm:p-7">
                <div className="ui-enter" key={mode}>
                  <p className="text-xs font-bold tracking-wider uppercase text-primary">
                    {mode === "emi"
                      ? `Estimated EMI · ${selectedProduct.name}`
                      : mode === "budget"
                        ? `Estimated loan size · ${selectedProduct.name}`
                        : `Estimated eligibility · ${selectedProduct.name}`}
                  </p>
                  <p
                    aria-live="polite"
                    className="mt-2.5 break-words font-display text-3xl font-extrabold leading-tight tabular-nums text-foreground sm:text-4xl"
                  >
                    {formatRupees(
                      mode === "emi"
                        ? emiBreakdown.monthlyEmi
                        : mode === "budget"
                          ? estimatedBudgetLoan
                          : eligibility.eligibleLoanAmount,
                    )}
                    <span className="ml-1.5 text-sm font-semibold text-muted-foreground">
                      {mode === "emi" ? "/ month" : "approx."}
                    </span>
                  </p>

                  {mode !== "eligibility" ? (
                    <div className="mt-5 rounded-xl border border-border/80 bg-background/90 p-4">
                      <PrincipalInterestRing
                        interestPercent={activeBreakdown.interestSharePercent}
                        principalPercent={activeBreakdown.principalSharePercent}
                      />
                    </div>
                  ) : (
                    <div className="mt-5 grid gap-2 rounded-xl border border-border/80 bg-background/90 p-4 text-sm">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-muted-foreground">Max monthly EMI room</span>
                        <span className="font-bold tabular-nums text-foreground">
                          {formatRupees(eligibility.maxMonthlyEmi)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-muted-foreground">Planned commitment ratio</span>
                        <span className="font-bold tabular-nums text-foreground">
                          {eligibility.commitmentRatioPercent}%
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-6 border-t border-primary/15 pt-5">
                  {mode === "emi" ? (
                    <div className="grid gap-1">
                      <div className="flex items-center justify-between gap-4 py-1 text-sm">
                        <span className="text-muted-foreground">Total principal</span>
                        <span className="font-semibold tabular-nums text-foreground">
                          {formatRupees(safePrincipal)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-4 py-1 text-sm">
                        <span className="text-muted-foreground">Estimated interest</span>
                        <span className="font-bold tabular-nums text-accent">
                          {formatRupees(emiBreakdown.totalInterest)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-4 border-t border-primary/15 pt-2 text-sm">
                        <span className="font-semibold text-foreground">Total repayment</span>
                        <span className="font-extrabold tabular-nums text-foreground">
                          {formatRupees(emiBreakdown.totalRepayment)}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-start gap-3 text-sm leading-6 text-muted-foreground">
                      <Banknote aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent" />
                      <p>
                        Use this estimate as a benchmark when comparing lender quotes and processing
                        fees—not an approval commitment.
                      </p>
                    </div>
                  )}

                  <Button
                    asChild
                    className="wawa-gradient wawa-gradient-hover ui-btn-bounce mt-5 h-11 w-full rounded-full border-0 text-white shadow-sm"
                  >
                    <a href="#credit-score">
                      Check credit readiness <ArrowRight aria-hidden="true" />
                    </a>
                  </Button>
                </div>
              </div>
            </div>

            {mode === "emi" ? (
              <div className="border-t border-border bg-muted/40 px-5 py-5 sm:px-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    <CalendarRange aria-hidden="true" className="size-4 text-accent" />
                    <span>Compare tenure trade-offs</span>
                  </div>
                  <button
                    aria-expanded={showSchedule}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                    onClick={() => setShowSchedule((open) => !open)}
                    type="button"
                  >
                    {showSchedule ? "Hide yearly schedule" : "View yearly schedule"}
                    <ChevronDown
                      aria-hidden="true"
                      className={`size-4 transition-transform ${showSchedule ? "rotate-180" : ""}`}
                    />
                  </button>
                </div>

                <div className="mt-3 grid gap-3 sm:grid-cols-3">
                  {tenureComparisons.map((item) => (
                    <button
                      className={`ui-card-bounce cursor-pointer rounded-xl border p-3.5 text-left ${
                        item.isSelected
                          ? "border-accent bg-background shadow-sm ring-1 ring-accent/25"
                          : "border-border bg-background/75 hover:border-primary/40 hover:bg-background"
                      }`}
                      key={item.termYears}
                      onClick={() => onTermYearsChange(item.termYears)}
                      type="button"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-sm font-bold text-foreground">
                          {item.termYears} years
                        </span>
                        {item.isSelected ? (
                          <span className="rounded-full bg-accent px-2 py-0.5 text-xs font-bold text-white">
                            Selected
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-1.5 text-base font-extrabold tabular-nums text-foreground">
                        {formatRupees(item.monthlyEmi)}
                        <span className="ml-1 text-xs font-medium text-muted-foreground">/mo</span>
                      </p>
                      <p className="mt-1 text-xs tabular-nums text-muted-foreground">
                        Interest: {formatRupees(item.totalInterest)}
                      </p>
                    </button>
                  ))}
                </div>

                {showSchedule ? (
                  <div className="no-scrollbar mt-4 max-h-64 overflow-auto rounded-xl border border-border bg-background">
                    <table className="w-full text-left text-xs">
                      <thead className="sticky top-0 border-b border-border bg-muted text-muted-foreground">
                        <tr>
                          <th className="px-4 py-2.5 font-semibold">Year</th>
                          <th className="px-4 py-2.5 font-semibold">Principal paid</th>
                          <th className="px-4 py-2.5 font-semibold">Interest paid</th>
                          <th className="px-4 py-2.5 font-semibold">Ending balance</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border tabular-nums">
                        {yearlySchedule.map((row) => (
                          <tr key={row.year}>
                            <td className="px-4 py-2 font-semibold text-foreground">
                              Year {row.year}
                            </td>
                            <td className="px-4 py-2 text-foreground">
                              {formatRupees(row.principalPaid)}
                            </td>
                            <td className="px-4 py-2 font-medium text-accent">
                              {formatRupees(row.interestPaid)}
                            </td>
                            <td className="px-4 py-2 text-muted-foreground">
                              {formatRupees(row.endingBalance)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
