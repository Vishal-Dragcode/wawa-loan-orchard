import { createFileRoute } from "@tanstack/react-router";

import { CreditScorePage } from "@/components/wawa-pages";

export const Route = createFileRoute("/credit-score")({
  head: () => ({
    meta: [
      { title: "Credit Score & CIBIL Readiness | Wawa Finance" },
      {
        name: "description",
        content:
          "Explore how CIBIL score bands impact loan rates and approval readiness, plus practical steps to strengthen your credit profile.",
      },
      { property: "og:title", content: "Credit Score & CIBIL Readiness | Wawa Finance" },
      {
        property: "og:description",
        content:
          "Understand credit score tiers and prepare your profile before applying for a loan.",
      },
    ],
  }),
  component: CreditScorePage,
});
