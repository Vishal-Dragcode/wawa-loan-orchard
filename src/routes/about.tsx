import { createFileRoute } from "@tanstack/react-router";

import { AboutPage } from "@/components/wawa-pages";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Wawa Finance | Clearer Loan Planning" },
      {
        name: "description",
        content:
          "Learn how Wawa Finance organizes loan guides, private client-side calculators, and lender comparison checklists.",
      },
      { property: "og:title", content: "About Wawa Finance | Clearer Loan Planning" },
      {
        property: "og:description",
        content: "A calmer, transparent workspace to model EMIs and compare loan choices.",
      },
    ],
  }),
  component: AboutPage,
});
