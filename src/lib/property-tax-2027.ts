export interface PropertyTaxInput {
  /** Other taxable non-property income (PAYE salary, self-employment profit, pensions) */
  otherIncome: number;
  /** Net rental profit before mortgage interest (gross rent minus allowable running costs) */
  netRentalProfit: number;
  /** Annual residential mortgage interest / finance costs qualifying for Section 24 relief */
  mortgageInterest: number;
  /** Number of England rental properties (for £65/property PRS Database annual fee comparison) */
  propertyCount: number;
}

export interface TaxYearBreakdown {
  basicSlice: number;
  higherSlice: number;
  additionalSlice: number;
  grossPropertyTax: number;
  financeCostCreditRate: number;
  financeCostCredit: number;
  netPropertyTax: number;
}

export interface PropertyTaxComparison {
  personalAllowance: number;
  taxableOtherIncome: number;
  taxableRentalProfit: number;
  year2026_27: TaxYearBreakdown;
  year2027_28: TaxYearBreakdown;
  extraTaxAnnual: number;
  extraTaxMonthly: number;
  prsAnnualFeeGbp: number;
  combinedAnnualHit: number;
  effectiveMarginalRate2027: number;
}

const STANDARD_PA = 12_570;
const PA_TAPER_START = 100_000;
const BASIC_BAND_WIDTH = 37_700; // £12,570 -> £50,270 when full PA applies
const ADDITIONAL_THRESHOLD = 125_140;

const RATES_2026_27 = { basic: 0.2, higher: 0.4, additional: 0.45, credit: 0.2 };
const RATES_2027_28 = { basic: 0.24, higher: 0.44, additional: 0.49, credit: 0.24 };

function clampPositive(value: number): number {
  if (!Number.isFinite(value) || value < 0) return 0;
  return value;
}

function round2(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

function computeYear(
  taxableOther: number,
  taxableProperty: number,
  netRentalProfit: number,
  mortgageInterest: number,
  totalTaxableIncome: number,
  personalAllowance: number,
  rates: { basic: number; higher: number; additional: number; credit: number }
): TaxYearBreakdown {
  // Higher-rate band ends at £125,140 total income (which equals £125,140 - PA of taxable income).
  const higherEndTaxable = Math.max(BASIC_BAND_WIDTH, ADDITIONAL_THRESHOLD - personalAllowance);

  const start = taxableOther;
  const end = taxableOther + taxableProperty;

  const basicSlice = Math.max(0, Math.min(end, BASIC_BAND_WIDTH) - Math.min(start, BASIC_BAND_WIDTH));
  const higherSlice = Math.max(
    0,
    Math.min(end, higherEndTaxable) - Math.max(start, BASIC_BAND_WIDTH)
  );
  const additionalSlice = Math.max(0, end - Math.max(start, higherEndTaxable));

  const grossPropertyTax =
    basicSlice * rates.basic + higherSlice * rates.higher + additionalSlice * rates.additional;

  // Section 24 finance cost tax reduction: property basic rate (20% in 2026/27; 24% in 2027/28)
  // applied to the lowest of: eligible finance costs, property profit, or adjusted total taxable income.
  const creditBase = Math.max(0, Math.min(mortgageInterest, netRentalProfit, totalTaxableIncome));
  const rawCredit = creditBase * rates.credit;
  const financeCostCredit = Math.min(grossPropertyTax, rawCredit);
  const netPropertyTax = Math.max(0, grossPropertyTax - financeCostCredit);

  return {
    basicSlice: round2(basicSlice),
    higherSlice: round2(higherSlice),
    additionalSlice: round2(additionalSlice),
    grossPropertyTax: round2(grossPropertyTax),
    financeCostCreditRate: rates.credit,
    financeCostCredit: round2(financeCostCredit),
    netPropertyTax: round2(netPropertyTax),
  };
}

/**
 * Estimates England, Wales & Northern Ireland personal Income Tax on residential property profit
 * comparing 2026/27 (20% / 40% / 45%) vs 2027/28 (24% / 44% / 49% from 6 April 2027 per GOV.UK Budget 2026).
 * Applies the 6 April 2027 Personal Allowance ordering rule (other non-savings income first, then property).
 */
export function calculatePropertyTax2027(input: PropertyTaxInput): PropertyTaxComparison {
  const otherIncome = clampPositive(input.otherIncome);
  const netRentalProfit = clampPositive(input.netRentalProfit);
  const mortgageInterest = clampPositive(input.mortgageInterest);
  const propertyCount = Math.max(0, Math.min(500, Math.floor(clampPositive(input.propertyCount))));

  const totalIncome = otherIncome + netRentalProfit;
  const paReduction = totalIncome > PA_TAPER_START ? Math.floor((totalIncome - PA_TAPER_START) / 2) : 0;
  const personalAllowance = Math.max(0, STANDARD_PA - paReduction);

  // From 6 April 2027, Personal Allowance is allocated to other non-savings income first.
  const paUsedByOther = Math.min(otherIncome, personalAllowance);
  const remainingPa = personalAllowance - paUsedByOther;

  const taxableOtherIncome = Math.max(0, otherIncome - paUsedByOther);
  const taxableRentalProfit = Math.max(0, netRentalProfit - remainingPa);
  const totalTaxableIncome = taxableOtherIncome + taxableRentalProfit;

  const year2026_27 = computeYear(
    taxableOtherIncome,
    taxableRentalProfit,
    netRentalProfit,
    mortgageInterest,
    totalTaxableIncome,
    personalAllowance,
    RATES_2026_27
  );

  const year2027_28 = computeYear(
    taxableOtherIncome,
    taxableRentalProfit,
    netRentalProfit,
    mortgageInterest,
    totalTaxableIncome,
    personalAllowance,
    RATES_2027_28
  );

  const extraTaxAnnual = round2(year2027_28.netPropertyTax - year2026_27.netPropertyTax);
  const extraTaxMonthly = round2(extraTaxAnnual / 12);
  const prsAnnualFeeGbp = propertyCount * 65;
  const combinedAnnualHit = round2(extraTaxAnnual + prsAnnualFeeGbp);

  let effectiveMarginalRate2027 = 0;
  if (year2027_28.additionalSlice > 0) effectiveMarginalRate2027 = 49;
  else if (year2027_28.higherSlice > 0) effectiveMarginalRate2027 = 44;
  else if (year2027_28.basicSlice > 0) effectiveMarginalRate2027 = 24;

  return {
    personalAllowance,
    taxableOtherIncome: round2(taxableOtherIncome),
    taxableRentalProfit: round2(taxableRentalProfit),
    year2026_27,
    year2027_28,
    extraTaxAnnual,
    extraTaxMonthly,
    prsAnnualFeeGbp,
    combinedAnnualHit,
    effectiveMarginalRate2027,
  };
}
