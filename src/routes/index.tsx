import { createFileRoute } from "@tanstack/react-router";

import { WawaFinanceHome } from "@/components/wawa-finance-home";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Wawa Finance | Compare Loan Options with Clarity" },
      {
        name: "description",
        content:
          "Explore loan types, estimate monthly repayments and prepare to compare financing options with Wawa Finance.",
      },
      { property: "og:title", content: "Wawa Finance | Compare Loan Options with Clarity" },
      {
        property: "og:description",
        content:
          "Explore loan types, estimate monthly repayments and prepare to compare financing options with Wawa Finance.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <WawaFinanceHome />;
}
