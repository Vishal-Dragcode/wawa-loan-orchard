import { createFileRoute } from "@tanstack/react-router";

import { ProductsPage } from "@/components/wawa-pages";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Loan Products & Services | Wawa Finance" },
      {
        name: "description",
        content:
          "Compare home, property-backed, commercial, personal, education, and vehicle loan options alongside insurance and banking tools.",
      },
      { property: "og:title", content: "Loan Products & Services | Wawa Finance" },
      {
        property: "og:description",
        content:
          "Compare home, property-backed, commercial, personal, education, and vehicle loan options with Wawa Finance.",
      },
    ],
  }),
  component: ProductsPage,
});
