import { createFileRoute } from "@tanstack/react-router";

import { InsightsPage } from "@/components/wawa-pages";

export const Route = createFileRoute("/insights")({
  head: () => ({
    meta: [
      { title: "Insights & FAQs | Wawa Finance" },
      {
        name: "description",
        content:
          "Read practical loan playbooks on interest rates, budgeting, business cash flow, and answers to common borrowing questions.",
      },
      { property: "og:title", content: "Insights & FAQs | Wawa Finance" },
      {
        property: "og:description",
        content: "Straightforward borrowing guides and FAQs from Wawa Finance.",
      },
    ],
  }),
  component: InsightsPage,
});
