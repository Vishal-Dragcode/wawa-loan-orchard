import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  RouterProvider,
} from "@tanstack/react-router";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SiteLayout } from "@/components/site-layout";
import { WawaFinanceHome } from "@/components/wawa-finance-home";
import {
  AboutPage,
  ContactPage,
  CreditScorePage,
  InsightsPage,
  ProductsPage,
  ToolsPage,
} from "@/components/wawa-pages";

const FULL_PAGE_TEST_TIMEOUT_MS = 15_000;

async function renderAppAt(initialPath = "/") {
  // Use a test root route with SiteLayout so jsdom does not suspend on RootShell stylesheets.
  const rootRoute = createRootRoute({
    component: () => (
      <SiteLayout>
        <Outlet />
      </SiteLayout>
    ),
  });
  const indexRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/",
    component: WawaFinanceHome,
  });
  const productsRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/products",
    component: ProductsPage,
  });
  const toolsRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/tools",
    component: () => <ToolsPage />,
  });
  const creditScoreRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/credit-score",
    component: CreditScorePage,
  });
  const aboutRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/about",
    component: AboutPage,
  });
  const insightsRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/insights",
    component: InsightsPage,
  });
  const contactRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/contact",
    component: ContactPage,
  });

  const testTree = rootRoute.addChildren([
    indexRoute,
    productsRoute,
    toolsRoute,
    creditScoreRoute,
    aboutRoute,
    insightsRoute,
    contactRoute,
  ]);
  const history = createMemoryHistory({ initialEntries: [initialPath] });
  const router = createRouter({ routeTree: testTree, history });
  await router.load();

  render(<RouterProvider router={router} />);
  return router;
}

async function renderHomeAndDismissWelcome() {
  const router = await renderAppAt("/");
  const closeButton = await screen.findByRole("button", { name: "Close loan spotlight popup" });
  fireEvent.click(closeButton);
  return router;
}

describe("WawaFinanceHome & multi-page navigation", () => {
  it(
    "opens dual spotlight cards automatically on load and supports slide switching and offer CTA",
    async () => {
      await renderAppAt("/");

      expect(
        await screen.findByRole("heading", { name: /Drive Your Dreams with New & EV Car Loans/i }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("heading", { name: /Special Home Offers\. Smarter Savings\./i }),
      ).toBeInTheDocument();

      fireEvent.click(screen.getByRole("button", { name: "Next spotlight slide" }));
      expect(
        screen.getByRole("heading", { name: /Unlock Value via Loan Against Property/i }),
      ).toBeInTheDocument();

      fireEvent.click(screen.getByRole("button", { name: "Previous spotlight slide" }));
      Element.prototype.scrollIntoView = () => {};
      fireEvent.click(screen.getByRole("button", { name: /Estimate Vehicle EMI/i }));

      expect(
        screen.queryByRole("button", { name: "Close loan spotlight popup" }),
      ).not.toBeInTheDocument();
      expect(screen.getByText(/Estimated EMI · Vehicle & machinery loan/i)).toBeInTheDocument();
    },
    FULL_PAGE_TEST_TIMEOUT_MS,
  );

  it(
    "filters loan products by category",
    async () => {
      await renderHomeAndDismissWelcome();

      fireEvent.click(screen.getByRole("button", { name: "Education" }));

      expect(screen.getByRole("heading", { name: "Education loan" })).toBeInTheDocument();
      expect(
        screen.queryByRole("heading", { name: "Vehicle & machinery loan" }),
      ).not.toBeInTheDocument();

      fireEvent.click(screen.getByRole("button", { name: "All" }));
      expect(screen.getByRole("heading", { name: "Vehicle & machinery loan" })).toBeInTheDocument();
    },
    FULL_PAGE_TEST_TIMEOUT_MS,
  );

  it(
    "updates calculator mode across EMI, budget, and eligibility",
    async () => {
      await renderHomeAndDismissWelcome();

      expect(screen.getByLabelText("Loan amount in rupees")).toBeInTheDocument();

      fireEvent.click(screen.getByRole("button", { name: "Plan a budget" }));
      expect(screen.getByLabelText("Comfortable monthly budget in rupees")).toBeInTheDocument();

      fireEvent.click(screen.getByRole("button", { name: "Check eligibility" }));
      expect(screen.getByLabelText("Net monthly income in rupees")).toBeInTheDocument();
      expect(screen.getByLabelText("Existing monthly EMIs in rupees")).toBeInTheDocument();
    },
    FULL_PAGE_TEST_TIMEOUT_MS,
  );

  it(
    "loads a chosen loan product into the calculator",
    async () => {
      await renderHomeAndDismissWelcome();

      Element.prototype.scrollIntoView = () => {};
      fireEvent.click(screen.getByRole("button", { name: /estimate unsecured & personal loan/i }));

      expect(screen.getByText(/Estimated EMI · Unsecured & personal loan/i)).toBeInTheDocument();
    },
    FULL_PAGE_TEST_TIMEOUT_MS,
  );

  it(
    "switches credit score tiers and toggles yearly schedule",
    async () => {
      await renderHomeAndDismissWelcome();

      fireEvent.click(screen.getByRole("button", { name: /680 – 749/i }));
      expect(
        screen.getByRole("heading", { name: /680 – 749 · Steady & improvable/i }),
      ).toBeInTheDocument();

      fireEvent.click(screen.getByRole("button", { name: /view yearly schedule/i }));
      expect(screen.getByText("Year 1")).toBeInTheDocument();
    },
    FULL_PAGE_TEST_TIMEOUT_MS,
  );

  it(
    "renders floating navbar items and navigates across dedicated multi-page routes",
    async () => {
      const router = await renderHomeAndDismissWelcome();

      expect(
        screen.getAllByRole("link", { name: "Wawa Finance home" }).length,
      ).toBeGreaterThanOrEqual(1);
      expect(
        screen.getAllByRole("link", { name: "Wawa Finance home" }).length,
      ).toBeGreaterThanOrEqual(1);
      const mainNav = screen.getByRole("navigation", { name: "Main navigation" });
      expect(within(mainNav).getByRole("link", { name: "Home" })).toBeInTheDocument();
      expect(within(mainNav).getByRole("button", { name: "Tools" })).toBeInTheDocument();
      expect(within(mainNav).getByRole("button", { name: "About Us" })).toBeInTheDocument();
      expect(within(mainNav).getByRole("button", { name: "Guides" })).toBeInTheDocument();

      fireEvent.click(within(mainNav).getByRole("link", { name: "Products" }));
      await waitFor(() => expect(router.state.location.pathname).toBe("/products"));
      expect(
        await screen.findByRole("heading", {
          name: /Compare financing routes built around real goals/i,
        }),
      ).toBeInTheDocument();
      expect(screen.queryByRole("navigation", { name: "Breadcrumb" })).not.toBeInTheDocument();

      fireEvent.click(within(mainNav).getByRole("link", { name: "Contact" }));
      await waitFor(() => expect(router.state.location.pathname).toBe("/contact"));
      expect(
        await screen.findByRole("heading", {
          name: /Reach Wawa Finance with complete clarity/i,
        }),
      ).toBeInTheDocument();
    },
    FULL_PAGE_TEST_TIMEOUT_MS,
  );

  it(
    "hides header when scrolling down and sticks back at top when scrolling up",
    async () => {
      await renderHomeAndDismissWelcome();
      const header = document.querySelector("header");
      expect(header).not.toBeNull();
      expect(header?.className).toContain("translate-y-0");

      Object.defineProperty(window, "scrollY", { value: 260, writable: true, configurable: true });
      fireEvent.scroll(window);
      expect(header?.className).toContain("-translate-y-full");

      Object.defineProperty(window, "scrollY", { value: 180, writable: true, configurable: true });
      fireEvent.scroll(window);
      expect(header?.className).toContain("translate-y-0");
    },
    FULL_PAGE_TEST_TIMEOUT_MS,
  );

  it(
    "validates and submits the Contact Us inquiry form locally",
    async () => {
      await renderAppAt("/contact");

      fireEvent.click(screen.getByRole("button", { name: /Submit Inquiry/i }));
      expect(
        screen.getByText(/Please enter your full name \(at least 2 characters\)\./i),
      ).toBeInTheDocument();
      expect(screen.getByText(/Please enter a valid email address\./i)).toBeInTheDocument();

      fireEvent.change(screen.getByLabelText(/Full name/i), { target: { value: "Aarav Sharma" } });
      fireEvent.change(screen.getByLabelText(/Email address/i), {
        target: { value: "aarav@example.com" },
      });
      fireEvent.change(screen.getByLabelText(/Your question/i), {
        target: { value: "Comparing fixed vs floating home loan tenure options." },
      });
      fireEvent.click(screen.getByRole("button", { name: /Submit Inquiry/i }));

      expect(
        screen.getByRole("heading", { name: /Thank you, Aarav Sharma\./i }),
      ).toBeInTheDocument();
      expect(screen.getByRole("link", { name: /Send via WhatsApp/i })).toHaveAttribute(
        "href",
        expect.stringContaining("https://wa.me/?text="),
      );

      fireEvent.click(screen.getByRole("button", { name: /Send another inquiry/i }));
      expect(screen.getByLabelText(/Full name/i)).toHaveValue("");
    },
    FULL_PAGE_TEST_TIMEOUT_MS,
  );

  it(
    "renders sticky WhatsApp button and toggles quick topic assistant",
    async () => {
      await renderHomeAndDismissWelcome();

      const waButton = screen.getByRole("button", { name: "Chat on WhatsApp" });
      expect(waButton).toBeInTheDocument();

      fireEvent.click(waButton);
      expect(screen.getByRole("dialog", { name: "WhatsApp quick assistant" })).toBeInTheDocument();
      expect(screen.getByRole("link", { name: /Continue to WhatsApp/i })).toHaveAttribute(
        "href",
        expect.stringContaining("https://wa.me/?text="),
      );
    },
    FULL_PAGE_TEST_TIMEOUT_MS,
  );
});
