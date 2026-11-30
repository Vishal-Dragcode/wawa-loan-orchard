import { useState } from "react";
import { ArrowRight, Check, Gauge, ShieldCheck, TrendingUp } from "lucide-react";

import { Button } from "@/components/ui/button";
import { creditScoreTiers, type CreditScoreTier } from "@/data/wawa-finance-data";

export function CreditScoreGuide() {
  const [activeTierId, setActiveTierId] = useState<CreditScoreTier["id"]>("strong");
  const activeTier =
    creditScoreTiers.find((tier) => tier.id === activeTierId) ?? creditScoreTiers[0]!;

  return (
    <section className="scroll-mt-24 py-12 sm:py-14" id="credit-score">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-14">
          <div>
            <p className="text-xs font-bold tracking-wider uppercase text-accent">
              Credit score readiness
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold leading-tight text-primary sm:text-3xl lg:text-4xl">
              Know where your credit stands before you apply.
            </h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">
              A lender’s quoted interest rate and approval speed depend heavily on your credit
              profile. Select a score band to preview typical lender expectations and practical next
              steps.
            </p>

            <div
              aria-label="Select credit score band"
              className="mt-7 grid gap-2.5 sm:grid-cols-3 lg:grid-cols-1"
              role="group"
            >
              {creditScoreTiers.map((tier) => {
                const isSelected = tier.id === activeTier.id;
                return (
                  <button
                    aria-pressed={isSelected}
                    className={`ui-btn-bounce flex cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left ${
                      isSelected
                        ? "border-accent bg-brand-tint shadow-sm"
                        : "border-border bg-card hover:border-accent/50 hover:bg-muted/40"
                    }`}
                    key={tier.id}
                    onClick={() => setActiveTierId(tier.id)}
                    type="button"
                  >
                    <div>
                      <p className="font-display text-base font-bold text-foreground">
                        {tier.range}
                      </p>
                      <p className="text-xs text-muted-foreground">{tier.label}</p>
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                        isSelected ? "wawa-gradient text-white" : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {tier.badgeText}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="ui-card-bounce rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
              <div className="flex items-center gap-3">
                <span
                  className="ui-pop-bounce grid size-11 place-items-center rounded-xl bg-brand-tint text-accent"
                  key={activeTier.id}
                >
                  <Gauge aria-hidden="true" className="size-5" />
                </span>
                <div>
                  <p className="text-xs font-bold tracking-wider uppercase text-muted-foreground">
                    Selected score band
                  </p>
                  <h3 className="font-display text-xl font-extrabold text-primary sm:text-2xl">
                    {activeTier.range} · {activeTier.label}
                  </h3>
                </div>
              </div>
              <span className="wawa-gradient rounded-full px-3.5 py-1.5 text-xs font-bold text-white">
                {activeTier.badgeText}
              </span>
            </div>

            <div className="ui-enter" key={`${activeTier.id}-details`}>
              <p className="mt-5 text-sm leading-7 text-muted-foreground sm:text-base">
                {activeTier.summary}
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-border bg-muted/40 p-4">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase text-primary">
                    <TrendingUp aria-hidden="true" className="size-4 text-accent" />
                    <span>Rate positioning</span>
                  </div>
                  <p className="mt-2 text-sm font-semibold text-foreground">
                    {activeTier.rateImpact}
                  </p>
                </div>
                <div className="rounded-xl border border-border bg-muted/40 p-4">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase text-primary">
                    <ShieldCheck aria-hidden="true" className="size-4 text-accent" />
                    <span>Lender review</span>
                  </div>
                  <p className="mt-2 text-sm font-semibold text-foreground">
                    {activeTier.approvalOutlook}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-border pt-5">
              <p className="text-xs font-bold tracking-wider uppercase text-accent">
                Recommended checklist
              </p>
              <ul className="mt-3 grid gap-2.5">
                {activeTier.actions.map((action) => (
                  <li
                    className="flex items-start gap-2.5 text-sm leading-6 text-foreground"
                    key={action}
                  >
                    <span className="mt-1 grid size-4 shrink-0 place-items-center rounded-full bg-primary text-white">
                      <Check aria-hidden="true" className="size-3" />
                    </span>
                    <span>{action}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-brand-tint px-4 py-3.5">
              <p className="text-xs leading-5 text-muted-foreground">
                Planning tip: test your net income against existing EMIs before requesting a formal
                credit pull.
              </p>
              <Button
                asChild
                className="wawa-gradient wawa-gradient-hover h-9 shrink-0 rounded-full border-0 px-4 text-white"
                size="sm"
              >
                <a href="#tools">
                  Open calculators <ArrowRight aria-hidden="true" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
