import { describe, expect, it } from "vitest";
import { calculatePropertyTax2027 } from "./property-tax-2027";

describe("calculatePropertyTax2027 (GOV.UK Budget 2026: 24% / 44% / 49%)", () => {
  it("calculates basic-rate landlord rise (+4pp from 20% to 24%)", () => {
    const res = calculatePropertyTax2027({
      otherIncome: 30_000,
      netRentalProfit: 10_000,
      mortgageInterest: 0,
      propertyCount: 1,
    });
    expect(res.personalAllowance).toBe(12_570);
    expect(res.year2026_27.basicSlice).toBe(10_000);
    expect(res.year2026_27.netPropertyTax).toBe(2_000);
    expect(res.year2027_28.netPropertyTax).toBe(2_400);
    expect(res.extraTaxAnnual).toBe(400);
    expect(res.prsAnnualFeeGbp).toBe(65);
    expect(res.combinedAnnualHit).toBe(465);
    expect(res.effectiveMarginalRate2027).toBe(24);
  });

  it("calculates higher-rate landlord with Section 24 mortgage interest credit (20% -> 24%)", () => {
    const res = calculatePropertyTax2027({
      otherIncome: 55_000,
      netRentalProfit: 15_000,
      mortgageInterest: 6_000,
      propertyCount: 2,
    });
    // 2026/27: 15,000 * 40% = 6,000 minus 6,000 * 20% (1,200) = 4,800
    expect(res.year2026_27.grossPropertyTax).toBe(6_000);
    expect(res.year2026_27.financeCostCredit).toBe(1_200);
    expect(res.year2026_27.netPropertyTax).toBe(4_800);

    // 2027/28: 15,000 * 44% = 6,600 minus 6,000 * 24% (1,440) = 5,160
    expect(res.year2027_28.grossPropertyTax).toBe(6_600);
    expect(res.year2027_28.financeCostCredit).toBe(1_440);
    expect(res.year2027_28.netPropertyTax).toBe(5_160);

    // Net increase = (15,000 - 6,000) * 4% = £360
    expect(res.extraTaxAnnual).toBe(360);
    expect(res.prsAnnualFeeGbp).toBe(130);
    expect(res.effectiveMarginalRate2027).toBe(44);
  });

  it("handles straddling basic & higher bands cleanly", () => {
    const res = calculatePropertyTax2027({
      otherIncome: 45_270, // £5,000 basic band left before £50,270
      netRentalProfit: 12_000,
      mortgageInterest: 0,
      propertyCount: 1,
    });
    expect(res.year2027_28.basicSlice).toBe(5_000);
    expect(res.year2027_28.higherSlice).toBe(7_000);
    expect(res.year2026_27.netPropertyTax).toBe(5_000 * 0.2 + 7_000 * 0.4); // £3,800
    expect(res.year2027_28.netPropertyTax).toBe(5_000 * 0.24 + 7_000 * 0.44); // £4,280
    expect(res.extraTaxAnnual).toBe(480);
  });

  it("handles additional-rate landlord with £0 Personal Allowance (> £125,140)", () => {
    const res = calculatePropertyTax2027({
      otherIncome: 130_000,
      netRentalProfit: 20_000,
      mortgageInterest: 0,
      propertyCount: 3,
    });
    expect(res.personalAllowance).toBe(0);
    expect(res.year2027_28.additionalSlice).toBe(20_000);
    expect(res.year2026_27.netPropertyTax).toBe(9_000); // 45%
    expect(res.year2027_28.netPropertyTax).toBe(9_800); // 49%
    expect(res.extraTaxAnnual).toBe(800);
    expect(res.effectiveMarginalRate2027).toBe(49);
  });

  it("applies leftover Personal Allowance when other income is below £12,570", () => {
    const res = calculatePropertyTax2027({
      otherIncome: 5_000,
      netRentalProfit: 10_000,
      mortgageInterest: 0,
      propertyCount: 1,
    });
    // Remaining PA = 7,570 -> taxable property profit = 2,430
    expect(res.taxableRentalProfit).toBe(2_430);
    expect(res.year2026_27.netPropertyTax).toBe(486);
    expect(res.year2027_28.netPropertyTax).toBe(583.2);
    expect(res.extraTaxAnnual).toBe(97.2);
  });
});
