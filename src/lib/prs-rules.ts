export type RegionId =
  | "west-midlands"
  | "east-of-england"
  | "east-midlands"
  | "south-east"
  | "yorkshire-and-humberside"
  | "north-west"
  | "north-east"
  | "london"
  | "south-west";

export interface PrsRegion {
  id: RegionId;
  name: string;
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD (before midnight)
  startLabel: string;
  endLabel: string;
  keyAreas: string;
  guideHref?: string;
}

export const PRS_REGIONS: PrsRegion[] = [
  {
    id: "west-midlands",
    name: "West Midlands",
    startDate: "2026-12-15",
    endDate: "2027-03-14",
    startLabel: "15 December 2026",
    endLabel: "14 March 2027",
    keyAreas: "Birmingham, Coventry, Wolverhampton, Dudley, Walsall, Stoke-on-Trent, Worcester, Shrewsbury, Telford, Hereford",
    guideHref: "/west-midlands-landlord-register/",
  },
  {
    id: "east-of-england",
    name: "East of England",
    startDate: "2027-01-15",
    endDate: "2027-04-14",
    startLabel: "15 January 2027",
    endLabel: "14 April 2027",
    keyAreas: "Cambridge, Norwich, Ipswich, Chelmsford, Colchester, Southend, Luton, Peterborough, Watford, St Albans, Bedford",
    guideHref: "/east-of-england-landlord-register/",
  },
  {
    id: "east-midlands",
    name: "East Midlands",
    startDate: "2027-02-15",
    endDate: "2027-05-14",
    startLabel: "15 February 2027",
    endLabel: "14 May 2027",
    keyAreas: "Nottingham, Leicester, Derby, Northampton, Lincoln, Mansfield, Chesterfield",
    guideHref: "/east-midlands-landlord-register/",
  },
  {
    id: "south-east",
    name: "South East",
    startDate: "2027-03-15",
    endDate: "2027-06-14",
    startLabel: "15 March 2027",
    endLabel: "14 June 2027",
    keyAreas: "Brighton, Reading, Oxford, Southampton, Portsmouth, Guildford, Milton Keynes, Canterbury, Maidstone, Slough, Crawley",
    guideHref: "/south-east-landlord-register/",
  },
  {
    id: "yorkshire-and-humberside",
    name: "Yorkshire and Humberside",
    startDate: "2027-04-15",
    endDate: "2027-07-14",
    startLabel: "15 April 2027",
    endLabel: "14 July 2027",
    keyAreas: "Leeds, Sheffield, Bradford, York, Hull, Wakefield, Huddersfield, Doncaster, Halifax, Harrogate",
    guideHref: "/yorkshire-and-humberside-landlord-register/",
  },
  {
    id: "north-west",
    name: "North West",
    startDate: "2027-05-15",
    endDate: "2027-08-14",
    startLabel: "15 May 2027",
    endLabel: "14 August 2027",
    keyAreas: "Manchester, Liverpool, Wigan, Preston, Bolton, Warrington, Chester, Blackpool, Lancaster, Carlisle, Stockport",
    guideHref: "/north-west-landlord-register/",
  },
  {
    id: "north-east",
    name: "North East",
    startDate: "2027-06-15",
    endDate: "2027-09-14",
    startLabel: "15 June 2027",
    endLabel: "14 September 2027",
    keyAreas: "Newcastle, Sunderland, Durham, Middlesbrough, Darlington, Gateshead, Hartlepool",
    guideHref: "/north-east-landlord-register/",
  },
  {
    id: "london",
    name: "London",
    startDate: "2027-07-15",
    endDate: "2027-10-14",
    startLabel: "15 July 2027",
    endLabel: "14 October 2027",
    keyAreas: "All 32 London Boroughs and City of London (E, EC, N, NW, SE, SW, W, WC, plus outer London boroughs)",
    guideHref: "/london-landlord-register/",
  },
  {
    id: "south-west",
    name: "South West",
    startDate: "2027-08-15",
    endDate: "2027-11-14",
    startLabel: "15 August 2027",
    endLabel: "14 November 2027",
    keyAreas: "Bristol, Bath, Exeter, Plymouth, Bournemouth, Gloucester, Swindon, Taunton, Torquay, Truro, Salisbury",
    guideHref: "/south-west-landlord-register/",
  },
];

// Postcode area -> Region mapping (England) + devolved nation detection
const POSTCODE_TO_REGION: Record<string, RegionId> = {
  // West Midlands
  B: "west-midlands", CV: "west-midlands", DY: "west-midlands", HR: "west-midlands",
  ST: "west-midlands", SY: "west-midlands", TF: "west-midlands", WR: "west-midlands",
  WS: "west-midlands", WV: "west-midlands",
  // East of England
  AL: "east-of-england", CB: "east-of-england", CM: "east-of-england", CO: "east-of-england",
  IP: "east-of-england", LU: "east-of-england", NR: "east-of-england", PE: "east-of-england",
  SG: "east-of-england", SS: "east-of-england", WD: "east-of-england",
  // East Midlands
  DE: "east-midlands", LE: "east-midlands", LN: "east-midlands", NG: "east-midlands",
  NN: "east-midlands",
  // South East
  BN: "south-east", CT: "south-east", GU: "south-east", HP: "south-east",
  ME: "south-east", MK: "south-east", OX: "south-east", PO: "south-east",
  RG: "south-east", RH: "south-east", SL: "south-east", SO: "south-east",
  TN: "south-east",
  // Yorkshire & Humberside
  BD: "yorkshire-and-humberside", DN: "yorkshire-and-humberside", HD: "yorkshire-and-humberside",
  HG: "yorkshire-and-humberside", HU: "yorkshire-and-humberside", HX: "yorkshire-and-humberside",
  LS: "yorkshire-and-humberside", S: "yorkshire-and-humberside", WF: "yorkshire-and-humberside",
  YO: "yorkshire-and-humberside",
  // North West
  BB: "north-west", BL: "north-west", CA: "north-west", CH: "north-west",
  CW: "north-west", FY: "north-west", L: "north-west", LA: "north-west",
  M: "north-west", OL: "north-west", PR: "north-west", SK: "north-west",
  WA: "north-west", WN: "north-west",
  // North East
  DH: "north-east", DL: "north-east", NE: "north-east", SR: "north-east",
  TS: "north-east",
  // London
  BR: "london", CR: "london", DA: "london", E: "london", EC: "london",
  EN: "london", HA: "london", IG: "london", KT: "london", N: "london",
  NW: "london", RM: "london", SE: "london", SM: "london", SW: "london",
  TW: "london", UB: "london", W: "london", WC: "london",
  // South West
  BA: "south-west", BH: "south-west", BS: "south-west", DT: "south-west",
  EX: "south-west", GL: "south-west", PL: "south-west", SN: "south-west",
  SP: "south-west", TA: "south-west", TQ: "south-west", TR: "south-west",
};

const BORDER_AREAS = new Set([
  "SY", "HR", "CH", "GL", "LD", "NP", "PE", "MK", "HP", "WD", "EN", "RM", "DA", "BR", "CR", "KT", "TW", "UB", "SM", "IG", "TD", "DG", "CA", "DL", "DN", "S", "SK", "CW", "RG", "SL", "GU", "RH", "TN", "BH", "SP", "SN", "TA",
]);

const SCOTLAND_AREAS = new Set(["AB", "DD", "DG", "EH", "FK", "G", "HS", "IV", "KA", "KW", "KY", "ML", "PA", "PH", "TD", "ZE"]);
const WALES_AREAS = new Set(["CF", "LD", "LL", "NP", "SA"]);
const NI_AREAS = new Set(["BT"]);

export type PostcodeLookupResult =
  | { kind: "england"; area: string; region: PrsRegion; isBorderArea: boolean }
  | { kind: "outside-england"; area: string; nation: "Scotland" | "Wales" | "Northern Ireland" }
  | { kind: "invalid" };

export function lookupPostcodeRegion(rawInput: string): PostcodeLookupResult {
  const cleaned = rawInput.trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (!cleaned) return { kind: "invalid" };

  const match = cleaned.match(/^([A-Z]{1,2})\d?/);
  if (!match) return { kind: "invalid" };

  const area = match[1];
  if (SCOTLAND_AREAS.has(area)) return { kind: "outside-england", area, nation: "Scotland" };
  if (WALES_AREAS.has(area)) return { kind: "outside-england", area, nation: "Wales" };
  if (NI_AREAS.has(area)) return { kind: "outside-england", area, nation: "Northern Ireland" };

  const regionId = POSTCODE_TO_REGION[area];
  if (!regionId) return { kind: "invalid" };

  const region = PRS_REGIONS.find((r) => r.id === regionId)!;
  return {
    kind: "england",
    area,
    region,
    isBorderArea: BORDER_AREAS.has(area),
  };
}

function parseUtcDate(iso: string): Date {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

function daysBetweenUtc(a: Date, b: Date): number {
  return Math.round((b.getTime() - a.getTime()) / 86_400_000);
}

/**
 * Exact GOV.UK pro-rata fee calculation during the rollout period (15 Dec 2026 - 14 Nov 2027).
 * Formula from GOV.UK guidance (updated 15 Dec 2026):
 *   (65 / year_length) * (remaining_days - free_days)
 * Rounded DOWN to 2 decimal places.
 * Charging start date: 15 November 2027.
 */
export interface ProRataFeeResult {
  perPropertyGbp: number;
  totalGbp: number;
  renewalDateIso: string;
  yearLength: number;
  freeDays: number;
  chargeableDays: number;
  isProRated: boolean;
}

export function calculatePrsProRataFee(
  registrationDateIso: string,
  propertyCount = 1,
): ProRataFeeResult {
  const safeCount = Math.max(1, Math.min(500, Math.floor(propertyCount || 1)));
  const regDate = parseUtcDate(registrationDateIso);
  const renewalDate = new Date(
    Date.UTC(regDate.getUTCFullYear() + 1, regDate.getUTCMonth(), regDate.getUTCDate()),
  );
  const yearLength = daysBetweenUtc(regDate, renewalDate);
  const chargingStart = parseUtcDate("2027-11-15");

  let freeDays = 0;
  if (regDate < chargingStart) {
    freeDays = Math.min(yearLength, daysBetweenUtc(regDate, chargingStart));
  }

  const chargeableDays = Math.max(0, yearLength - freeDays);
  const rawPerProperty = freeDays > 0 ? (65 / yearLength) * chargeableDays : 65;
  // GOV.UK: "If the final figure has more than 2 decimal places, it will always be rounded down."
  const perPropertyGbp = Math.floor(rawPerProperty * 100 + 1e-9) / 100;
  const totalGbp = Math.round(perPropertyGbp * safeCount * 100) / 100;

  return {
    perPropertyGbp,
    totalGbp,
    renewalDateIso: renewalDate.toISOString().slice(0, 10),
    yearLength,
    freeDays,
    chargeableDays,
    isProRated: freeDays > 0,
  };
}

export interface TwentyEightDayResult {
  eventDateIso: string;
  deadlineDateIso: string;
  deadlineFormatted: string;
  daysLeftFromNow: number;
}

export function calculate28DayDeadline(
  eventDateIso: string,
  referenceNow: Date = new Date(),
): TwentyEightDayResult {
  const start = parseUtcDate(eventDateIso);
  const deadline = new Date(start.getTime() + 28 * 86_400_000);
  const todayUtc = new Date(
    Date.UTC(referenceNow.getUTCFullYear(), referenceNow.getUTCMonth(), referenceNow.getUTCDate()),
  );
  const daysLeftFromNow = daysBetweenUtc(todayUtc, deadline);
  const deadlineDateIso = deadline.toISOString().slice(0, 10);
  const deadlineFormatted = deadline.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

  return {
    eventDateIso,
    deadlineDateIso,
    deadlineFormatted,
    daysLeftFromNow,
  };
}

export function getRegionDaysRemaining(region: PrsRegion, now: Date = new Date()): {
  status: "open" | "upcoming" | "closed";
  daysToStart: number;
  daysToDeadline: number;
} {
  const todayUtc = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  const start = parseUtcDate(region.startDate);
  const end = parseUtcDate(region.endDate);
  const daysToStart = daysBetweenUtc(todayUtc, start);
  const daysToDeadline = daysBetweenUtc(todayUtc, end);

  if (todayUtc < start) return { status: "upcoming", daysToStart, daysToDeadline };
  if (todayUtc <= end) return { status: "open", daysToStart: 0, daysToDeadline };
  return { status: "closed", daysToStart: 0, daysToDeadline };
}

function toIcsDate(iso: string): string {
  return iso.replace(/-/g, "");
}

function nextIcsDay(iso: string): string {
  const d = parseUtcDate(iso);
  const next = new Date(d.getTime() + 86_400_000);
  return next.toISOString().slice(0, 10).replace(/-/g, "");
}

export function buildPrsRegionIcs(region: PrsRegion): string {
  const stamp = "20261227T120000Z";
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//PRSRegisterCheck.co.uk//England Landlord Register Calendar//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:prs-open-${region.id}@prsregistercheck.co.uk`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${toIcsDate(region.startDate)}`,
    `DTEND;VALUE=DATE:${nextIcsDay(region.startDate)}`,
    `SUMMARY:${region.name} Landlord Register Opens (GOV.UK PRS Database)`,
    `DESCRIPTION:3-month registration window opens for occupied rental properties in ${region.name}. Register at https://www.gov.uk/register-your-rental-property — Independent reminder from prsregistercheck.co.uk`,
    "END:VEVENT",
    "BEGIN:VEVENT",
    `UID:prs-deadline-${region.id}@prsregistercheck.co.uk`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${toIcsDate(region.endDate)}`,
    `DTEND;VALUE=DATE:${nextIcsDay(region.endDate)}`,
    `SUMMARY:DEADLINE: Register ${region.name} Rental Property (Before Midnight)`,
    `DESCRIPTION:Final legal deadline for occupied rental properties in ${region.name}. Unregistered lets face fines up to £7,000. Remember you also have 28 days to upload any outstanding certs. Official service: https://www.gov.uk/register-your-rental-property`,
    "BEGIN:VALARM",
    "TRIGGER:-P30D",
    "ACTION:DISPLAY",
    `DESCRIPTION:30 days left to register ${region.name} rental property on GOV.UK PRS Database`,
    "END:VALARM",
    "BEGIN:VALARM",
    "TRIGGER:-P7D",
    "ACTION:DISPLAY",
    `DESCRIPTION:7 days left to register ${region.name} rental property on GOV.UK PRS Database`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

export function build28DayIcs(eventLabel: string, eventDateIso: string): string {
  const res = calculate28DayDeadline(eventDateIso);
  const stamp = "20261227T120000Z";
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//PRSRegisterCheck.co.uk//28-Day Rule Reminder//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:prs-28day-${eventDateIso}@prsregistercheck.co.uk`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${toIcsDate(res.deadlineDateIso)}`,
    `DTEND;VALUE=DATE:${nextIcsDay(res.deadlineDateIso)}`,
    `SUMMARY:28-Day PRS Database Cut-Off: ${eventLabel}`,
    `DESCRIPTION:Mandatory 28-day update deadline following ${eventLabel} on ${eventDateIso}. Update at https://www.gov.uk/register-your-rental-property to avoid deactivation or penalties. Reminder from prsregistercheck.co.uk`,
    "BEGIN:VALARM",
    "TRIGGER:-P7D",
    "ACTION:DISPLAY",
    `DESCRIPTION:7 days left on your 28-day PRS Database update (${eventLabel})`,
    "END:VALARM",
    "BEGIN:VALARM",
    "TRIGGER:-P2D",
    "ACTION:DISPLAY",
    `DESCRIPTION:2 days left on your 28-day PRS Database update (${eventLabel})`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}
