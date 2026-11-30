import { describe, expect, it } from "vitest";

import { calculateEmi, calculateLoanAmount } from "@/lib/finance-calculations";

describe("finance planning calculations", () => {
  it("calculates monthly EMI using the monthly reducing-balance formula", () => {
    expect(calculateEmi(1_000_000, 12, 1)).toBe(88_848.79);
  });

  it("handles an interest-free repayment estimate", () => {
    expect(calculateEmi(1_000_000, 0, 1)).toBe(83_333.33);
  });

  it("estimates principal from a monthly budget when the rate is zero", () => {
    expect(calculateLoanAmount(20_000, 0, 10)).toBe(2_400_000);
  });

  it("returns zero for invalid or empty planning inputs", () => {
    expect(calculateEmi(1_000_000, 10, 0)).toBe(0);
    expect(calculateLoanAmount(Number.NaN, 10, 10)).toBe(0);
  });
});