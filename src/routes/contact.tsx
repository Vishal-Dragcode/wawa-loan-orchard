import { createFileRoute } from "@tanstack/react-router";

import { ContactPage } from "@/components/wawa-pages";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Lender Readiness Checklist | Wawa Finance" },
      {
        name: "description",
        content:
          "Prepare documents for salaried or business loan discussions and launch a quick WhatsApp guidance topic with Wawa Finance.",
      },
      { property: "og:title", content: "Contact & Lender Readiness Checklist | Wawa Finance" },
      {
        property: "og:description",
        content:
          "Prepare your borrowing checklist and connect on WhatsApp without submitting personal financial forms.",
      },
    ],
  }),
  component: ContactPage,
});
