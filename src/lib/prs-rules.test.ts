import { describe, expect, it } from "vitest";
import {
  build28DayIcs,
  buildPrsRegionIcs,
  calculate28DayDeadline,
  calculatePrsProRataFee,
  lookupPostcodeRegion,
  PRS_REGIONS,
} from "./prs-rules";

describe("GOV.UK PRS Database rules engine", () => {
  it("lists all 9 official England regions from 15 Dec 2026 to 14 Nov 2027", () => {
    expect(PRS_REGIONS).toHaveLength(9);
    expect(PRS_REGIONS[0].id).toBe("west-midlands");
    expect(PRS_REGIONS[0].startDate).toBe("2026-12-15");
    expect(PRS_REGIONS[0].endDate).toBe("2027-03-14");
    expect(PRS_REGIONS[8].id).toBe("south-west");
    expect(PRS_REGIONS[8].endDate).toBe("2027-11-14");
  });

  it("matches GOV.UK worked example 1 (15 December 2026 -> £5.34)", () => {
    const res = calculatePrsProRataFee("2026-12-15", 1);
    expect(res.yearLength).toBe(365);
    expect(res.freeDays).toBe(335);
    expect(res.perPropertyGbp).toBe(5.34);
    expect(res.totalGbp).toBe(5.34);
  });

  it("matches GOV.UK worked example 2 (25 June 2027 -> £39.60, leap year 366 days)", () => {
    const res = calculatePrsProRataFee("2027-06-25", 1);
    expect(res.yearLength).toBe(366);
    expect(res.freeDays).toBe(143);
    expect(res.perPropertyGbp).toBe(39.6);
    expect(res.totalGbp).toBe(39.6);
  });

  it("charges full £65 per property from 15 November 2027 onwards", () => {
    const res = calculatePrsProRataFee("2027-11-15", 3);
    expect(res.isProRated).toBe(false);
    expect(res.perPropertyGbp).toBe(65);
    expect(res.totalGbp).toBe(195);
  });

  it("maps England postcodes accurately and flags Wales/Scotland/NI as outside England", () => {
    const bham = lookupPostcodeRegion("B1 1AA");
    expect(bham.kind).toBe("england");
    if (bham.kind === "england") expect(bham.region.id).toBe("west-midlands");

    const wigan = lookupPostcodeRegion("WN5 8AA");
    expect(wigan.kind).toBe("england");
    if (wigan.kind === "england") expect(wigan.region.id).toBe("north-west");

    const cardiff = lookupPostcodeRegion("CF10 1AA");
    expect(cardiff.kind).toBe("outside-england");
    if (cardiff.kind === "outside-england") expect(cardiff.nation).toBe("Wales");

    const edinburgh = lookupPostcodeRegion("EH1 1YZ");
    expect(edinburgh.kind).toBe("outside-england");
    if (edinburgh.kind === "outside-england") expect(edinburgh.nation).toBe("Scotland");
  });

  it("calculates exact 28-day rule cut-off date and builds valid .ics files", () => {
    const res = calculate28DayDeadline("2027-01-15", new Date("2027-01-20T00:00:00Z"));
    expect(res.deadlineDateIso).toBe("2027-02-12");
    expect(res.daysLeftFromNow).toBe(23);

    const regionIcs = buildPrsRegionIcs(PRS_REGIONS[0]);
    expect(regionIcs).toContain("BEGIN:VCALENDAR");
    expect(regionIcs).toContain("20270314");

    const day28Ics = build28DayIcs("Gas Safety Certificate", "2027-01-15");
    expect(day28Ics).toContain("20270212");
  });
});
