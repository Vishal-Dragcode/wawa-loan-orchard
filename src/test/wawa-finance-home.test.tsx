import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { WawaFinanceHome } from "@/components/wawa-finance-home";

const FULL_PAGE_TEST_TIMEOUT_MS = 15_000;

function renderHomeAndDismissWelcome() {
  render(<WawaFinanceHome />);
  const closeButton = screen.getByRole("button", { name: "Close loan spotlight popup" });
  fireEvent.click(closeButton);
}

describe("WawaFinanceHome interactions", () => {
  it(
    "opens dual spotlight cards automatically on load and supports slide switching and offer CTA",
    () => {
      render(<WawaFinanceHome />);

      expect(
        screen.getByRole("heading", { name: /Drive Your Dreams with New & EV Car Loans/i }),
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
    () => {
      renderHomeAndDismissWelcome();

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
    () => {
      renderHomeAndDismissWelcome();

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
    () => {
      renderHomeAndDismissWelcome();

      Element.prototype.scrollIntoView = () => {};
      fireEvent.click(screen.getByRole("button", { name: /estimate unsecured & personal loan/i }));

      expect(screen.getByText(/Estimated EMI · Unsecured & personal loan/i)).toBeInTheDocument();
    },
    FULL_PAGE_TEST_TIMEOUT_MS,
  );

  it(
    "switches credit score tiers and toggles yearly schedule",
    () => {
      renderHomeAndDismissWelcome();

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
    "renders floating navbar items and interactive hero showcase tiles",
    () => {
      renderHomeAndDismissWelcome();

      const mainNav = screen.getByRole("navigation", { name: "Main navigation" });
      expect(within(mainNav).getByRole("link", { name: "Home" })).toBeInTheDocument();
      expect(within(mainNav).getByRole("button", { name: "Tools" })).toBeInTheDocument();
      expect(within(mainNav).getByRole("button", { name: "About Us" })).toBeInTheDocument();
      expect(within(mainNav).getByRole("button", { name: "Guides" })).toBeInTheDocument();

      Element.prototype.scrollIntoView = () => {};
      fireEvent.click(
        screen.getByRole("button", { name: /Secured equity Loan Against Property/i }),
      );
      expect(screen.getByText(/Estimated EMI · Loan against property/i)).toBeInTheDocument();
    },
    FULL_PAGE_TEST_TIMEOUT_MS,
  );

  it(
    "renders sticky WhatsApp button and toggles quick topic assistant",
    () => {
      renderHomeAndDismissWelcome();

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
