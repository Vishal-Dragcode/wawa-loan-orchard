function roundToPaise(value: number): number {
  return Math.round(value * 100) / 100;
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

  const presentValue = monthlyBudget * (1 - (1 + monthlyRate) ** -paymentCount) / monthlyRate;
  return roundToPaise(presentValue);
}