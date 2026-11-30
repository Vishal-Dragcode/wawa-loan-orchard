import { useEffect, useState } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import {
  ArrowRight,
  BadgePercent,
  Building2,
  CarFront,
  ChevronLeft,
  ChevronRight,
  FileCheck2,
  GraduationCap,
  House,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";

import homeBuyers from "@/assets/wawa-homebuyers.jpg";

type SpotlightRateRow = {
  score: string;
  colA: string;
  colB: string;
};

type SpotlightCardData = {
  id: string;
  variant: "vehicle" | "home" | "lap" | "education";
  eyebrow: string;
  title: string;
  subtitle: string;
  badgeBig: string;
  badgeSub: string;
  tableHeaders: [string, string, string];
  rows: SpotlightRateRow[];
  footnote: string;
  ctaLabel: string;
  targetProduct: string;
};

const spotlightSlides: Array<[SpotlightCardData, SpotlightCardData]> = [
  [
    {
      id: "vehicle-spotlight",
      variant: "vehicle",
      eyebrow: "Wawa Finance · Auto & EV Guide",
      title: "Drive Your Dreams with New & EV Car Loans",
      subtitle: "Compare indicative dealer vs. bank quotes before signing.",
      badgeBig: "ZERO*",
      badgeSub: "Processing Fee Options",
      tableHeaders: ["CIBIL Score", "New Car (p.a.*)", "EV Car (p.a.*)"],
      rows: [
        { score: "> 825", colA: "8.65%", colB: "8.40%" },
        { score: "800 – 824", colA: "8.85%", colB: "8.60%" },
        { score: "750 – 799", colA: "9.05%", colB: "8.80%" },
        { score: "725 – 749", colA: "9.45%", colB: "9.15%" },
        { score: "700 – 724", colA: "9.85%", colB: "9.55%" },
        { score: "New / < 700", colA: "10.35%+", colB: "9.95%+" },
      ],
      footnote: "Compare zero-foreclosure & part-payment clauses before choosing a lender.",
      ctaLabel: "Estimate Vehicle EMI",
      targetProduct: "Vehicle & machinery loan",
    },
    {
      id: "home-spotlight",
      variant: "home",
      eyebrow: "Wawa Finance · Home Finance Guide",
      title: "Special Home Offers. Smarter Savings.",
      subtitle: "Check how credit score tiers shape your home loan rate.",
      badgeBig: "8.40%*",
      badgeSub: "Indicative Starting Band",
      tableHeaders: ["CIBIL Score", "Standard Band*", "Concession Band*"],
      rows: [
        { score: "825 & above", colA: "8.40%", colB: "8.35%" },
        { score: "800 – 824", colA: "8.55%", colB: "8.50%" },
        { score: "751 – 799", colA: "8.75%", colB: "8.65%" },
        { score: "701 – 750", colA: "9.10%", colB: "9.00%" },
        { score: "New (-1)", colA: "9.25%", colB: "9.15%" },
        { score: "Below 700", colA: "9.85%+", colB: "9.75%+" },
      ],
      footnote: "Factor in legal, technical valuation & stamp-duty charges alongside headline ROI.",
      ctaLabel: "Estimate Home EMI",
      targetProduct: "Home loan",
    },
  ],
  [
    {
      id: "lap-spotlight",
      variant: "lap",
      eyebrow: "Wawa Finance · Property Equity",
      title: "Unlock Value via Loan Against Property",
      subtitle: "Compare residential vs. commercial property-backed benchmarks.",
      badgeBig: "15 YRS",
      badgeSub: "Structured Tenure",
      tableHeaders: ["CIBIL Score", "Residential LAP*", "Commercial LRD*"],
      rows: [
        { score: "800 & above", colA: "9.25%", colB: "9.50%" },
        { score: "750 – 799", colA: "9.65%", colB: "9.90%" },
        { score: "700 – 749", colA: "10.35%", colB: "10.65%" },
        { score: "Below 700", colA: "11.50%+", colB: "11.95%+" },
      ],
      footnote: "Typically offers lower interest than unsecured loans with 50%–65% LTV.",
      ctaLabel: "Estimate Property Loan",
      targetProduct: "Loan against property",
    },
    {
      id: "education-spotlight",
      variant: "education",
      eyebrow: "Wawa Finance · Study & Growth",
      title: "Plan Higher Studies & Business Cash Flow",
      subtitle: "Model moratorium periods and collateral-free terms clearly.",
      badgeBig: "FLEXI",
      badgeSub: "Moratorium & Terms",
      tableHeaders: ["CIBIL Score", "Education (p.a.*)", "Business (p.a.*)"],
      rows: [
        { score: "800 & above", colA: "8.90%", colB: "11.00%" },
        { score: "750 – 799", colA: "9.45%", colB: "12.25%" },
        { score: "700 – 749", colA: "10.40%", colB: "14.50%" },
        { score: "Co-applicant", colA: "9.25%+", colB: "13.00%+" },
      ],
      footnote: "Illustrative planning ranges only — confirm lender eligibility directly.",
      ctaLabel: "Estimate Education EMI",
      targetProduct: "Education loan",
    },
  ],
];

function SpotlightCard({
  card,
  onSelectOffer,
}: {
  card: SpotlightCardData;
  onSelectOffer: (productName: string) => void;
}) {
  const isBlueTheme = card.variant === "vehicle" || card.variant === "education";
  const borderClass = isBlueTheme ? "border-[#2563EB]/75" : "border-[#EC742B]/80";
  const headerGradient = isBlueTheme
    ? "bg-gradient-to-r from-[#0F3D8A] via-[#1D5BC6] to-[#0E7490]"
    : "wawa-gradient";
  const tableHeaderClass = isBlueTheme ? "bg-[#0F3D8A] text-white" : "bg-[#EC742B] text-white";
  const badgeClass = isBlueTheme
    ? "bg-gradient-to-r from-[#1D4ED8] to-[#0284C7] text-white"
    : "bg-gradient-to-r from-[#5B0E2D] to-[#9E2A3B] text-white";

  const CardIcon =
    card.variant === "vehicle"
      ? CarFront
      : card.variant === "home"
        ? House
        : card.variant === "lap"
          ? Building2
          : GraduationCap;

  return (
    <article
      className={`ui-pop-bounce ui-card-bounce flex h-full flex-col overflow-hidden rounded-2xl border-2 ${borderClass} bg-white text-foreground shadow-2xl`}
    >
      <div className="flex items-center justify-between gap-2 border-b border-border/70 bg-gradient-to-r from-[#FFF9F4] to-white px-3.5 py-2">
        <div className="flex items-center gap-2">
          <span className="wawa-gradient grid size-5 place-items-center rounded-md text-xs font-black text-white">
            W
          </span>
          <span className="font-display text-xs font-extrabold tracking-tight">
            <span className="text-[#5B0E2D]">WAWA</span>{" "}
            <span className="text-[#EC742B]">FINANCE</span>
          </span>
        </div>
        <span className="rounded-full bg-[#FFF3EA] px-2.5 py-0.5 text-xs font-bold text-[#5B0E2D]">
          {card.eyebrow.split("·")[1]?.trim()}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-3.5">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2.5">
          <div className="min-w-0">
            <h3 className="font-display text-base font-extrabold leading-snug text-[#5B0E2D]">
              {card.title}
            </h3>
            <p className="mt-0.5 text-xs leading-4 text-muted-foreground">{card.subtitle}</p>
          </div>

          {card.variant === "home" ? (
            <div className="size-13 shrink-0 overflow-hidden rounded-xl border border-border shadow-2xs">
              <img
                alt="Home loan planning preview"
                className="h-full w-full object-cover"
                src={homeBuyers}
              />
            </div>
          ) : (
            <div
              className={`grid size-12 shrink-0 place-items-center rounded-xl ${
                isBlueTheme ? "bg-[#EFF6FF] text-[#1D4ED8]" : "bg-[#FFF4EC] text-[#5B0E2D]"
              }`}
            >
              <CardIcon aria-hidden="true" className="size-6" />
            </div>
          )}
        </div>

        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className={`inline-flex items-baseline gap-1.5 rounded-lg px-3 py-1 ${badgeClass}`}>
            <span className="font-display text-base font-black tracking-tight">
              {card.badgeBig}
            </span>
            <span className="text-xs font-semibold opacity-95">{card.badgeSub}</span>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <BadgePercent aria-hidden="true" className="size-3.5 text-[#EC742B]" />
              Transparent ROI
            </span>
            <span className="inline-flex items-center gap-1">
              <FileCheck2 aria-hidden="true" className="size-3.5 text-[#5B0E2D]" />
              Quick Plan
            </span>
          </div>
        </div>

        <div className="mt-2.5 overflow-hidden rounded-xl border border-border">
          <table className="w-full border-collapse text-center text-xs">
            <thead>
              <tr className={tableHeaderClass}>
                <th className="px-2 py-1 text-left font-bold">{card.tableHeaders[0]}</th>
                <th className="px-2 py-1 font-bold">{card.tableHeaders[1]}</th>
                <th className="px-2 py-1 font-bold">{card.tableHeaders[2]}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border tabular-nums">
              {card.rows.map((row, idx) => (
                <tr className={idx % 2 === 1 ? "bg-muted/45" : "bg-white"} key={row.score}>
                  <td className="px-2 py-0.5 text-left font-bold text-foreground">{row.score}</td>
                  <td className="px-2 py-0.5 font-semibold text-primary">{row.colA}</td>
                  <td className="px-2 py-0.5 font-semibold text-[#EC742B]">{row.colB}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-2.5 flex items-start gap-1.5 rounded-xl bg-[#FFF9F4] px-2.5 py-1.5 text-xs leading-4 text-muted-foreground">
          <ShieldCheck aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-[#EC742B]" />
          <span>{card.footnote}</span>
        </div>
      </div>

      <button
        className={`${headerGradient} mt-auto flex w-full cursor-pointer items-center justify-between px-4 py-2 text-xs font-extrabold text-white transition-opacity hover:opacity-95`}
        onClick={() => onSelectOffer(card.targetProduct)}
        type="button"
      >
        <span className="inline-flex items-center gap-1.5">
          <Sparkles aria-hidden="true" className="size-3.5" />
          {card.ctaLabel}
        </span>
        <ArrowRight aria-hidden="true" className="size-4" />
      </button>
    </article>
  );
}

export function WelcomeOffersDialog({
  onChooseProduct,
}: {
  onChooseProduct: (productName: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);

  // Open automatically on initial visit and every browser refresh without SSR mismatch.
  useEffect(() => {
    setOpen(true);
  }, []);

  const currentPair = spotlightSlides[slideIndex] ?? spotlightSlides[0]!;

  function handleSelectOffer(productName: string) {
    setOpen(false);
    onChooseProduct(productName);
  }

  return (
    <DialogPrimitive.Root onOpenChange={setOpen} open={open}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/55 backdrop-blur-[2px] data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <DialogPrimitive.Content
          aria-describedby="welcome-offers-desc"
          className="fixed left-1/2 top-1/2 z-50 w-[92vw] max-w-[840px] -translate-x-1/2 -translate-y-1/2 overflow-visible outline-hidden data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95"
        >
          <DialogPrimitive.Title className="sr-only">
            Wawa Finance Featured Loan Rate Spotlights
          </DialogPrimitive.Title>
          <DialogPrimitive.Description className="sr-only" id="welcome-offers-desc">
            Illustrative loan rate bands by CIBIL score for vehicle, home, property, and education
            planning.
          </DialogPrimitive.Description>

          <DialogPrimitive.Close
            aria-label="Close loan spotlight popup"
            className="ui-btn-bounce absolute -right-2 -top-2 z-20 grid size-9 cursor-pointer place-items-center rounded-full border border-border bg-white text-foreground shadow-xl hover:bg-muted sm:-right-3.5 sm:-top-3.5 sm:size-10"
          >
            <X aria-hidden="true" className="size-4.5" />
          </DialogPrimitive.Close>

          <div className="no-scrollbar max-h-[82vh] overflow-y-auto px-0.5 py-0.5 md:max-h-none md:overflow-visible">
            <div className="grid items-stretch gap-4 md:grid-cols-2">
              <SpotlightCard
                card={currentPair[0]}
                key={currentPair[0].id}
                onSelectOffer={handleSelectOffer}
              />
              <SpotlightCard
                card={currentPair[1]}
                key={currentPair[1].id}
                onSelectOffer={handleSelectOffer}
              />
            </div>
          </div>

          <div className="mt-2.5 flex items-center justify-center gap-3">
            <button
              aria-label="Previous spotlight slide"
              className="grid size-7 cursor-pointer place-items-center rounded-full bg-white/95 text-primary shadow-md transition-colors hover:bg-white"
              onClick={() =>
                setSlideIndex(
                  (prev) => (prev - 1 + spotlightSlides.length) % spotlightSlides.length,
                )
              }
              type="button"
            >
              <ChevronLeft aria-hidden="true" className="size-4" />
            </button>

            <div className="flex items-center gap-2">
              {spotlightSlides.map((_, idx) => (
                <button
                  aria-label={`Show spotlight slide ${idx + 1}`}
                  aria-pressed={slideIndex === idx}
                  className={`h-2.5 cursor-pointer rounded-full transition-all ${
                    slideIndex === idx ? "w-6 bg-[#EC742B]" : "w-2.5 bg-white/80 hover:bg-white"
                  }`}
                  key={idx}
                  onClick={() => setSlideIndex(idx)}
                  type="button"
                />
              ))}
            </div>

            <button
              aria-label="Next spotlight slide"
              className="grid size-7 cursor-pointer place-items-center rounded-full bg-white/95 text-primary shadow-md transition-colors hover:bg-white"
              onClick={() => setSlideIndex((prev) => (prev + 1) % spotlightSlides.length)}
              type="button"
            >
              <ChevronRight aria-hidden="true" className="size-4" />
            </button>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
