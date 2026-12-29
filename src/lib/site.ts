export const site = {
  name: "PRS Register Check",
  domain: "prsregistercheck.co.uk",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://prsregistercheck.co.uk",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "help@prsregistercheck.co.uk",
  operator: "Gary Lea",
  location: "Wigan, Lancashire, United Kingdom",
  disclaimer:
    "Independent UK landlord guide — not GOV.UK, not MHCLG, and not legal advice.",
  checkedDate: "29 December 2026",
  checkedIso: "2026-12-29",
  govSources: {
    service: {
      title: "GOV.UK: Register your rental property",
      href: "https://www.gov.uk/register-your-rental-property",
    },
    guidance: {
      title: "GOV.UK: Register your rental property service — guidance for landlords (updated 15 Dec 2026)",
      href: "https://www.gov.uk/guidance/register-your-rental-property-service-guidance-for-landlords",
    },
    councilFinder: {
      title: "GOV.UK: Find your local council",
      href: "https://www.gov.uk/find-local-council",
    },
    rentersRights: {
      title: "GOV.UK: Guide to the Renters' Rights Act",
      href: "https://www.gov.uk/government/publications/guide-to-the-renters-rights-act",
    },
    epcExemptions: {
      title: "GOV.UK: Domestic private rented property minimum energy efficiency standard (EPC exemptions)",
      href: "https://www.gov.uk/guidance/domestic-private-rented-property-minimum-energy-efficiency-standard-landlord-guidance",
    },
    propertyTax2026: {
      title: "GOV.UK: Income Tax — changes to tax rates for property and savings income (Budget 2026, 29 Oct 2026)",
      href: "https://www.gov.uk/government/publications/income-tax-changes-to-tax-rates-for-property-and-savings-income",
    },
    propertyTax2025: {
      title: "GOV.UK: Income Tax — changes to tax rates for property, savings and dividend income (Budget 2025)",
      href: "https://www.gov.uk/government/publications/income-tax-changes-to-tax-rates-for-property-savings-and-dividend-income",
    },
  },
  mhclgHelpline: {
    phone: "030 3444 7000",
    hours: "Monday to Friday, 9am to 6pm (except public holidays)",
    email: "registerrentalproperty@communities.gov.uk",
  },
  product: {
    name: "England Landlord Register-Ready Pack (2027)",
    priceGbp: 27,
    priceLabel: "£27 one-off",
    launchBadge: "Launch Price · £27 One-Off (Zero Subscription)",
    checkoutUrl: process.env.NEXT_PUBLIC_PAYHIP_URL || "https://payhip.com/b/rHvIY",
  },
};
