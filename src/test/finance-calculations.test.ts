import { describe, expect, it } from "vitest";

import {
  calculateEligibility,
  calculateEmi,
  calculateEmiBreakdown,
  calculateLoanAmount,
  calculateYearlySchedule,
  clampPlanningValue,
  compareLoanTenures,
} from "@/lib/finance-calculations";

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

  it("computes EMI breakdown shares that sum cleanly to 100%", () => {
    const breakdown = calculateEmiBreakdown(2_500_000, 9.5, 15);
    expect(breakdown.monthlyEmi).toBeGreaterThan(25_000);
    expect(breakdown.totalRepayment).toBeGreaterThan(2_500_000);
    expect(breakdown.totalInterest).toBeCloseTo(breakdown.totalRepayment - 2_500_000, 2);
    expect(breakdown.principalSharePercent + breakdown.interestSharePercent).toBeCloseTo(100, 1);
  });

  it("generates an annual amortization schedule ending at zero balance", () => {
    const schedule = calculateYearlySchedule(1_000_000, 10, 5);
    expect(schedule).toHaveLength(5);
    expect(schedule[0]?.year).toBe(1);
    expect(schedule[0]?.interestPaid).toBeGreaterThan(0);
    expect(schedule.at(-1)?.endingBalance).toBeLessThanOrEqual(1);
  });

  it("estimates eligibility from net income and existing obligations", () => {
    const result = calculateEligibility({
      monthlyIncome: 100_000,
      existingEmis: 10_000,
      annualRatePercent: 0,
      termYears: 10,
      maxFoirRatio: 0.5,
    });
    expect(result.maxMonthlyEmi).toBe(40_000);
    expect(result.eligibleLoanAmount).toBe(4_800_000);
    expect(result.commitmentRatioPercent).toBe(50);
  });

  it("returns zero eligibility when existing obligations exceed capacity", () => {
    const result = calculateEligibility({
      monthlyIncome: 60_000,
      existingEmis: 35_000,
      annualRatePercent: 10,
      termYears: 10,
    });
    expect(result.maxMonthlyEmi).toBe(0);
    expect(result.eligibleLoanAmount).toBe(0);
  });

  it("clamps planning numbers and builds distinct tenure comparisons", () => {
    expect(clampPlanningValue(Number.NaN, 5, 30)).toBe(5);
    expect(clampPlanningValue(45, 5, 30)).toBe(30);

    const comparison = compareLoanTenures(2_000_000, 9, 15);
    expect(comparison).toHaveLength(3);
    expect(comparison.map((item) => item.termYears)).toEqual([10, 15, 20]);
    expect(comparison[1]?.isSelected).toBe(true);
  });
});
