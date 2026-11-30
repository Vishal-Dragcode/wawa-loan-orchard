import { createFileRoute } from "@tanstack/react-router";

import { type ToolMode } from "@/components/calculator-tools";
import { ToolsPage } from "@/components/wawa-pages";

type ToolsSearch = {
  product?: string;
  mode?: ToolMode;
};

export const Route = createFileRoute("/tools")({
  validateSearch: (search: Record<string, unknown>): ToolsSearch => {
    const mode =
      search["mode"] === "emi" || search["mode"] === "budget" || search["mode"] === "eligibility"
        ? search["mode"]
        : undefined;
    const product = typeof search["product"] === "string" ? search["product"] : undefined;
    return {
      ...(product ? { product } : {}),
      ...(mode ? { mode } : {}),
    };
  },
  head: () => ({
    meta: [
      { title: "EMI, Budget & Eligibility Calculators | Wawa Finance" },
      {
        name: "description",
        content:
          "Calculate monthly EMI, plan a comfortable loan budget, estimate income-based eligibility, and review yearly amortization schedules locally.",
      },
      { property: "og:title", content: "EMI, Budget & Eligibility Calculators | Wawa Finance" },
      {
        property: "og:description",
        content:
          "Model EMIs, tenure trade-offs, and loan eligibility privately in your browser with Wawa Finance.",
      },
    ],
  }),
  component: ToolsRouteComponent,
});

function ToolsRouteComponent() {
  const { product, mode } = Route.useSearch();
  return (
    <ToolsPage
      {...(mode !== undefined ? { searchedMode: mode } : {})}
      {...(product !== undefined ? { searchedProduct: product } : {})}
    />
  );
}
