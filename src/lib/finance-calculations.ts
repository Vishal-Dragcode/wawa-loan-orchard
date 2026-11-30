function roundToPaise(value: number): number {
  return Math.round(value * 100) / 100;
}

export function clampPlanningValue(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

export function calculateEmi(
  principal: number,
  annualRatePercent: number,
  termYears: number,
): number {
  if (
    !Number.isFinite(principal) ||
    !Number.isFinite(annualRatePercent) ||
    !Number.isFinite(termYears) ||
    principal <= 0 ||
    annualRatePercent < 0 ||
    termYears <= 0
  ) {
    return 0;
  }

  const paymentCount = Math.round(termYears * 12);
  if (paymentCount <= 0) return 0;

  const monthlyRate = annualRatePercent / 1200;
  if (monthlyRate === 0) return roundToPaise(principal / paymentCount);

  const growth = (1 + monthlyRate) ** paymentCount;
  return roundToPaise((principal * monthlyRate * growth) / (growth - 1));
}

export function calculateLoanAmount(
  monthlyBudget: number,
  annualRatePercent: number,
  termYears: number,
): number {
  if (
    !Number.isFinite(monthlyBudget) ||
    !Number.isFinite(annualRatePercent) ||
    !Number.isFinite(termYears) ||
    monthlyBudget <= 0 ||
    annualRatePercent < 0 ||
    termYears <= 0
  ) {
    return 0;
  }

  const paymentCount = Math.round(termYears * 12);
  if (paymentCount <= 0) return 0;

  const monthlyRate = annualRatePercent / 1200;
  if (monthlyRate === 0) return roundToPaise(monthlyBudget * paymentCount);

  const presentValue = (monthlyBudget * (1 - (1 + monthlyRate) ** -paymentCount)) / monthlyRate;
  return roundToPaise(presentValue);
}

export type EmiBreakdown = {
  monthlyEmi: number;
  totalRepayment: number;
  totalInterest: number;
  principalSharePercent: number;
  interestSharePercent: number;
};

export function calculateEmiBreakdown(
  principal: number,
  annualRatePercent: number,
  termYears: number,
): EmiBreakdown {
  const monthlyEmi = calculateEmi(principal, annualRatePercent, termYears);
  const paymentCount = Math.round(termYears * 12);

  if (monthlyEmi <= 0 || paymentCount <= 0) {
    return {
      monthlyEmi: 0,
      totalRepayment: 0,
      totalInterest: 0,
      principalSharePercent: 100,
      interestSharePercent: 0,
    };
  }

  const totalRepayment = roundToPaise(monthlyEmi * paymentCount);
  const totalInterest = roundToPaise(Math.max(0, totalRepayment - principal));
  const principalSharePercent =
    totalRepayment > 0 ? Math.round((principal / totalRepayment) * 1000) / 10 : 100;
  const interestSharePercent = Math.round((100 - principalSharePercent) * 10) / 10;

  return {
    monthlyEmi,
    totalRepayment,
    totalInterest,
    principalSharePercent,
    interestSharePercent,
  };
}

export type YearlyScheduleRow = {
  year: number;
  principalPaid: number;
  interestPaid: number;
  endingBalance: number;
};

export function calculateYearlySchedule(
  principal: number,
  annualRatePercent: number,
  termYears: number,
): YearlyScheduleRow[] {
  const monthlyEmi = calculateEmi(principal, annualRatePercent, termYears);
  const totalMonths = Math.round(termYears * 12);
  if (monthlyEmi <= 0 || totalMonths <= 0) return [];

  const monthlyRate = annualRatePercent / 1200;
  let balance = principal;
  const rows: YearlyScheduleRow[] = [];

  for (let month = 1; month <= totalMonths; month++) {
    const yearIndex = Math.ceil(month / 12) - 1;
    let row = rows[yearIndex];
    if (!row) {
      row = {
        year: yearIndex + 1,
        principalPaid: 0,
        interestPaid: 0,
        endingBalance: balance,
      };
      rows[yearIndex] = row;
    }

    const interestForMonth = monthlyRate === 0 ? 0 : balance * monthlyRate;
    const principalForMonth = Math.min(balance, Math.max(0, monthlyEmi - interestForMonth));
    balance = Math.max(0, balance - principalForMonth);

    row.interestPaid = roundToPaise(row.interestPaid + interestForMonth);
    row.principalPaid = roundToPaise(row.principalPaid + principalForMonth);
    row.endingBalance = roundToPaise(balance);
  }

  return rows;
}

export type EligibilityInput = {
  monthlyIncome: number;
  existingEmis: number;
  annualRatePercent: number;
  termYears: number;
  maxFoirRatio?: number;
};

export type EligibilityEstimate = {
  maxMonthlyEmi: number;
  eligibleLoanAmount: number;
  commitmentRatioPercent: number;
};

export function calculateEligibility({
  monthlyIncome,
  existingEmis,
  annualRatePercent,
  termYears,
  maxFoirRatio = 0.5,
}: EligibilityInput): EligibilityEstimate {
  if (
    !Number.isFinite(monthlyIncome) ||
    !Number.isFinite(existingEmis) ||
    monthlyIncome <= 0 ||
    existingEmis < 0 ||
    maxFoirRatio <= 0
  ) {
    return {
      maxMonthlyEmi: 0,
      eligibleLoanAmount: 0,
      commitmentRatioPercent: 0,
    };
  }

  const maxMonthlyEmi = Math.max(0, roundToPaise(monthlyIncome * maxFoirRatio - existingEmis));
  const eligibleLoanAmount = calculateLoanAmount(maxMonthlyEmi, annualRatePercent, termYears);
  const commitmentRatioPercent = Math.min(
    100,
    Math.round(((existingEmis + maxMonthlyEmi) / monthlyIncome) * 1000) / 10,
  );

  return {
    maxMonthlyEmi,
    eligibleLoanAmount,
    commitmentRatioPercent,
  };
}

export type TenureComparisonItem = {
  termYears: number;
  monthlyEmi: number;
  totalInterest: number;
  totalRepayment: number;
  isSelected: boolean;
};

export function compareLoanTenures(
  principal: number,
  annualRatePercent: number,
  selectedTermYears: number,
): TenureComparisonItem[] {
  const baseTerm = clampPlanningValue(Math.round(selectedTermYears), 1, 30);
  const candidates = new Set<number>([
    clampPlanningValue(baseTerm - 5, 1, 30),
    baseTerm,
    clampPlanningValue(baseTerm + 5, 1, 30),
  ]);

  if (candidates.size < 3) {
    candidates.add(clampPlanningValue(baseTerm === 1 ? 3 : baseTerm + 3, 1, 30));
    candidates.add(clampPlanningValue(baseTerm >= 26 ? baseTerm - 10 : baseTerm + 10, 1, 30));
  }

  return Array.from(candidates)
    .sort((a, b) => a - b)
    .slice(0, 3)
    .map((termYears) => {
      const breakdown = calculateEmiBreakdown(principal, annualRatePercent, termYears);
      return {
        termYears,
        monthlyEmi: breakdown.monthlyEmi,
        totalInterest: breakdown.totalInterest,
        totalRepayment: breakdown.totalRepayment,
        isSelected: termYears === baseTerm,
      };
    });
}
