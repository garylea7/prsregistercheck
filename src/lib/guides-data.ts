export interface GuideFaq {
  q: string;
  a: string;
}

export interface PrsGuide {
  slug: string;
  eyebrow: string;
  metaTitle: string; // <= 65 chars!
  metaDescription: string; // < 160 chars!
  h1: string;
  quickAnswer: string;
  sections: Array<{ heading: string; paragraphs: string[]; bullets?: string[] }>;
  faqs: GuideFaq[];
}

export const PRS_GUIDES: PrsGuide[] = [
  {
    slug: "west-midlands-landlord-register",
    eyebrow: "West Midlands · Window Open Now",
    metaTitle: "West Midlands Landlord Register: 14 March 2027 Deadline",
    metaDescription:
      "West Midlands PRS Database opened 15 Dec 2026. Register occupied rentals by 14 March 2027, calculate your pro-rated £65 fee, and avoid £7k fines.",
    h1: "West Midlands Landlord Register: 14 March 2027 Legal Deadline",
    quickAnswer:
      "The GOV.UK Register your rental property service opened in the West Midlands on 15 December 2026. Private landlords with occupied properties in Birmingham, Coventry, Wolverhampton, Dudley, Walsall, Stoke-on-Trent, Worcester, Shrewsbury, Telford, and Hereford must register before midnight on 14 March 2027.",
    sections: [
      {
        heading: "Who in the West Midlands must register by 14 March 2027?",
        paragraphs: [
          "Registration applies based on where the rental property is located — NOT where you live. If you live in London, Spain, or Wales and own an occupied assured or regulated tenancy in the West Midlands, your deadline is still 14 March 2027.",
          "Both individual landlords (including joint co-owners not listed on the tenancy agreement) and organisation landlords (Limited Companies/SPVs, trusts, charities, LLPs) must register.",
        ],
        bullets: [
          "Annual fee is £65 per property (0% VAT, tax-deductible), pro-rated during rollout (days before 15 November 2027 are deducted — e.g. registering 15 Dec 2026 costs £5.34).",
          "You cannot delegate payment of the property fee to a letting agent.",
          "After creating the entry, you have strictly 28 days to upload Gas Safety, EICR, EPC, licence, and tenancy records.",
        ],
      },
      {
        heading: "What if you own properties in other England regions too?",
        paragraphs: [
          "GOV.UK confirms you can register properties located in later regions early — so if you own two properties in Birmingham and one in Manchester (North West), you can register all three at the same time and share one single annual renewal date.",
        ],
      },
    ],
    faqs: [
      {
        q: "What happens if a West Midlands landlord misses 14 March 2027?",
        a: "Local councils can issue civil penalties up to £7,000 for letting an unregistered property, rising to £40,000 or criminal prosecution for repeated breaches or false information, alongside tenant Rent Repayment Orders.",
      },
      {
        q: "Do I have to register an empty West Midlands property before 14 March 2027?",
        a: "GOV.UK confirms that during the 15 December 2026 to 14 November 2027 rollout, you only have to register properties that are currently occupied or become let during the rollout. Unoccupied marketing registration rules come later.",
      },
    ],
  },
  {
    slug: "east-of-england-landlord-register",
    eyebrow: "East of England · Opens 15 Jan 2027",
    metaTitle: "East of England Landlord Register: 14 April 2027 Deadline",
    metaDescription:
      "East of England PRS Database opens 15 January 2027 with a 14 April 2027 deadline. Check counties covered, pro-rated fees, and required certs.",
    h1: "East of England Landlord Register: 15 Jan – 14 April 2027",
    quickAnswer:
      "East of England is Wave 2 of England's Register your rental property rollout. Registration opens on 15 January 2027 and closes before midnight on 14 April 2027 for occupied rentals across Bedfordshire, Cambridgeshire, Essex, Hertfordshire, Norfolk, and Suffolk.",
    sections: [
      {
        heading: "Documents to gather before 15 January 2027",
        paragraphs: [
          "Gathering your paperwork before logging into GOV.UK One Login avoids triggering the stressful 28-day incomplete-entry clock.",
        ],
        bullets: [
          "Property address, bedroom count, current occupancy, and England/Wales correspondence address.",
          "Contact details for any managing agents, superior landlords, and freeholders.",
          "Current Gas Safety record (if gas is connected), EICR electrical report, most recent EPC, HMO/selective licence details, and tenancy rent/start date.",
          "Separate GOV.UK One Login if you let through a Limited Company as well as personally.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can an East of England landlord register before 15 January 2027?",
        a: "Yes. GOV.UK states landlords can register properties before their region's official start date, provided no property is registered after its regional end date (14 April 2027 for East of England).",
      },
      {
        q: "How much will an East of England registration cost in January 2027?",
        a: "Because GOV.UK deducts free rollout days before 15 November 2027, registering on 15 January 2027 costs roughly £10.86 per property for the first year (check exact pennies in our free Fee Calculator).",
      },
    ],
  },
  {
    slug: "prs-database-28-day-rule",
    eyebrow: "High-Risk Compliance Rule",
    metaTitle: "PRS Database 28-Day Rule Explained (Avoid Deactivation)",
    metaDescription:
      "Understand both sides of England's 28-day PRS Database rule: uploading missing certs, reporting changes, letting-agent liability, and £7k fines.",
    h1: "England PRS Database: The 28-Day Rule Explained Simply",
    quickAnswer:
      "There are two strict 28-day rules on GOV.UK's Register your rental property service: (1) you have 28 days from registering a property to upload any outstanding safety/tenancy records, and (2) you have 28 days to report any future change or certificate expiry. Missing day 28 can deactivate your property registration.",
    sections: [
      {
        heading: "What triggers a 28-day update clock?",
        paragraphs: [
          "Updates on GOV.UK are completely free (£0), but failing to make them within 28 days puts your registration at risk of deactivation while tenants are in occupation.",
        ],
        bullets: [
          "Submitting an initial property registration with missing Gas Safety, EICR, EPC, or tenancy details.",
          "Renewing or expiring Gas Safety (annual), EICR (5-year), EPC, or HMO/selective licence.",
          "A tenant moving out, a new tenancy starting, or rent/occupancy status changing.",
          "Changing personal contact details, correspondence address, or managing agent.",
        ],
      },
      {
        heading: "The letting-agent delegation trap",
        paragraphs: [
          "GOV.UK allows you to ask a letting or managing agent to upload tenancy and health & safety records AFTER you start the registration and pay the fee yourself. However, GOV.UK states plainly: as the landlord, YOU remain legally responsible for ensuring the record is completed within 28 days.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does it cost money to submit a 28-day update on the PRS Database?",
        a: "No. GOV.UK confirms you are not charged for any updates you make to your landlord or property records.",
      },
      {
        q: "What happens if my property entry gets deactivated after 28 days?",
        a: "If a tenanted property's registration is deactivated, you may be in breach of the legal duty to hold an active registration — exposing you to local council civil penalties up to £7,000. Your landlord account is also deactivated if you have no active properties.",
      },
    ],
  },
  {
    slug: "expired-epc-prs-database",
    eyebrow: "Real Landlord Edge Case",
    metaTitle: "Expired EPC on the PRS Database: What Landlords Must Do",
    metaDescription:
      "Worried about an expired EPC during an ongoing tenancy on England's landlord register? Plain-English rules on uploading expired EPCs and MEES.",
    h1: "Expired EPC During an Ongoing Tenancy & the PRS Database",
    quickAnswer:
      "If your tenant has been in the property for years and the EPC expired mid-tenancy, you still must register the property on the PRS Database by your regional deadline. Have your tenancy start date and most recent EPC details ready, and remember a valid Band E+ EPC (or registered PRS exemption) is required before any new let.",
    sections: [
      {
        heading: "Why landlords are confused about expired EPCs",
        paragraphs: [
          "Under existing Energy Performance regulations, landlords generally only have to commission a fresh EPC when marketing or granting a new tenancy — not halfway through a long-standing tenancy. When the PRS Database asks for EPC evidence, landlords understandably worry whether uploading an expired EPC will trigger a £7,000 fine.",
          "GOV.UK requires evidence of the Energy Performance Certificate where one was legally required for the tenancy, alongside the tenancy start date. Do not delay registering past your regional deadline waiting for a new EPC if one is not legally due yet — and if you DO commission a new EPC, log it on the database within 28 days.",
        ],
      },
      {
        heading: "Check Band E minimum energy rules & exemptions",
        paragraphs: [
          "If your property is rated F or G and you are re-letting, you must either improve it to Band E or hold a valid, registered exemption on GOV.UK's PRS Exemptions Register. Remember exemptions do not transfer when a property is sold.",
        ],
      },
    ],
    faqs: [
      {
        q: "Should I leave the property unregistered if my EPC expired mid-tenancy?",
        a: "No. Missing your regional registration deadline carries penalties up to £7,000. Register on time with your tenancy start date and most recent EPC details, and contact MHCLG on 030 3444 7000 if the online form blocks your specific historic tenancy case.",
      },
    ],
  },
  {
    slug: "joint-landlords-prs-database",
    eyebrow: "Biggest Hidden GOV.UK Trap",
    metaTitle: "Joint Landlords, Spouses & Ltd Companies on PRS Database",
    metaDescription:
      "Silent joint owners not on the tenancy agreement MUST register on England's PRS Database. Rules for spouses, partnerships, and Ltd Co SPVs.",
    h1: "Silent Joint Owners, Spouses & Limited Companies on the PRS Database",
    quickAnswer:
      "GOV.UK contains a major trap for couples and co-owners: if you own part of a rental property and are entitled to possession of it, you MUST register as a joint landlord — even if your name is NOT on the tenancy agreement. Limited Companies (SPVs) must also register separately with a separate GOV.UK One Login.",
    sections: [
      {
        heading: "How joint landlord registration works (no double £65 fee)",
        paragraphs: [
          "If two spouses or co-owners rent out a property together, BOTH individuals must register as landlords (landlord registration itself is £0). One joint landlord then registers the property, pays the single £65 annual property fee, and invites all other joint landlords to link to the property entry.",
          "Members of English business partnerships renting property together also register individually and follow the joint landlord process.",
        ],
      },
      {
        heading: "Limited Companies (SPVs), Trusts, Charities & LLPs",
        paragraphs: [
          "Unlike HMRC's Making Tax Digital for Income Tax (which excludes Limited Companies), England's PRS Database INCLUDES every organisation acting as a private landlord: companies, charities, trusts, LLPs, and Scottish partnerships.",
        ],
        bullets: [
          "You need your Companies House number (or director/trustee details if no Companies House number exists).",
          "CRITICAL: If you own rentals both personally AND inside a Limited Company, GOV.UK requires TWO separate landlord accounts using TWO separate GOV.UK One Logins.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do joint landlords pay £65 each for the same property?",
        a: "No. Landlord registration is free (£0). One joint landlord registers the property, pays the single £65/year property fee (pro-rated during rollout), and invites the co-owners to link to that property entry.",
      },
    ],
  },
  {
    slug: "granny-annex-and-lodgers-prs-database",
    eyebrow: "Exemptions & Edge Cases",
    metaTitle: "Granny Annexes, Lodgers & Exemptions on PRS Database",
    metaDescription:
      "Do lodgers or granny annexes have to register on England's landlord register? Clear GOV.UK rules on assured tenancies, annexes, and exemptions.",
    h1: "Granny Annexes, Lodgers & PRS Database Exemptions",
    quickAnswer:
      "Resident landlords taking in a lodger who shares living space under a licence do NOT have to register on England's PRS Database. However, a self-contained granny annex let separately on an assured or regulated tenancy counts as a privately let dwelling and MUST be registered.",
    sections: [
      {
        heading: "The deciding test: Assured or regulated tenancy",
        paragraphs: [
          "GOV.UK states that private landlords must register any property in England currently occupied by tenants on an assured or regulated tenancy. Lodgers living in your own main home under an excluded licence do not hold an assured tenancy, so they fall outside the PRS Database.",
          "By contrast, if a granny annex or converted outbuilding is self-contained (separate front door, kitchen, and bathroom) and let out on an assured tenancy rather than shared with the homeowner, it requires its own separate property registration, £65 annual fee, and safety certificates.",
        ],
      },
      {
        heading: "Statutory exemptions confirmed by GOV.UK",
        paragraphs: [
          "GOV.UK explicitly confirms you do not need to register a tenancy included in the meaning of supported exempt accommodation under Section 12 of the Supported Housing (Regulatory Oversight) Act 2023. Properties located in Wales, Scotland, or Northern Ireland are also outside England's database.",
        ],
      },
    ],
    faqs: [
      {
        q: "If my granny annex is on the same freehold title as my house, does it still need registering?",
        a: "Being on one title deed does not exempt a self-contained rental dwelling let on an assured tenancy. If you are unsure whether your specific annex arrangement creates a licence or an assured tenancy, check with MHCLG (030 3444 7000) or a housing solicitor.",
      },
    ],
  },
  {
    slug: "paper-certificates-no-scanner-prs-database",
    eyebrow: "Practical How-To",
    metaTitle: "Paper Gas/EICR Certs & Paper Forms for PRS Database",
    metaDescription:
      "Only have paper Gas Safety or EICR certificates and no scanner? Scan to PDF on your phone in 60 seconds or request an official GOV.UK paper form.",
    h1: "Only Have Paper Certificates (or No Computer)? How to Comply",
    quickAnswer:
      "You do NOT need to buy a scanner to register on England's PRS Database. You can either turn multi-page paper Gas Safety and EICR certificates into crisp PDFs using your phone's built-in camera (free), OR if you do not have digital access, request an official postal paper application form from MHCLG on 030 3444 7000.",
    sections: [
      {
        heading: "Option 1: Turn multi-page paper certs into 1 PDF on your phone (60 seconds, £0)",
        paragraphs: [
          "Both iPhone and Android phones have a free built-in document scanner that combines multi-page EICRs into a single neat PDF ready for GOV.UK upload:",
        ],
        bullets: [
          "On iPhone: Open the built-in Apple Notes app → tap New Note → tap the Camera/Paperclip icon → Scan Documents → photograph each page of your EICR or Gas Safety cert → Save → Share as PDF.",
          "On Android: Open the free Google Drive app → tap the '+' or Camera Scan icon → scan every page in good daylight → tap Save (it saves straight as a single PDF).",
          "Tip: Check that the engineer's Gas Safe / NICEIC number, property address, and issue/expiry dates are sharp and readable before uploading.",
        ],
      },
      {
        heading: "Option 2: Official GOV.UK paper-based application (No digital access)",
        paragraphs: [
          "GOV.UK explicitly confirms: 'If you do not have digital access, you can register through a paper-based application.' You can phone the Ministry of Housing, Communities and Local Government (MHCLG) helpline directly to request a postal paper form:",
        ],
        bullets: [
          "Official MHCLG Phone: 030 3444 7000 (Monday to Friday, 9am to 6pm, except public holidays)",
          "Official Email: registerrentalproperty@communities.gov.uk",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I register the property now and upload my scanned paper certificates next week?",
        a: "Yes. GOV.UK allows you to submit your property registration and pay the fee first, then upload outstanding safety certificates within 28 days — just do not miss Day 28 or your entry can be deactivated.",
      },
    ],
  },
  {
    slug: "prs-database-fines-and-fees",
    eyebrow: "Penalties, Fees & HMOs",
    metaTitle: "PRS Database Fees (£65), HMOs, £7k–£40k Fines & RROs",
    metaDescription:
      "Full GOV.UK breakdown of England's £65/property landlord register fee, HMO single-registration rule, £7,000–£40,000 fines, and Rent Repayment Orders.",
    h1: "England Landlord Register Fees (£65), HMOs, Fines & Rent Repayment Orders",
    quickAnswer:
      "Registration costs £65 per property per year (0% VAT, tax-deductible, pro-rated during the 2026–2027 rollout; HMOs pay one £65 fee for the whole house, not per room). Non-compliance risks local council fines up to £7,000, escalating to £40,000 or prosecution for false details or repeated breaches, plus tenant Rent Repayment Orders.",
    sections: [
      {
        heading: "How the £65 fee, pro-rata discount & HMOs work",
        paragraphs: [
          "You pay £0 to register as a landlord and £0 for ongoing updates. The £65 annual fee applies per property, is exempt from VAT, and GOV.UK notes it is tax-deductible as a rental expense.",
        ],
        bullets: [
          "HMOs: One single registration and one £65 fee covers the entire licensed HMO — you do NOT register each room individually.",
          "One shared renewal date: Every property you add shares the renewal date of your very first registered property.",
          "Selling with a sitting tenant: The registration transfers to the new landlord (same renewal date, no refund). If the tenancy ends on sale, deactivate the property.",
        ],
      },
      {
        heading: "Fines, enforcement & Rent Repayment Orders (RROs)",
        paragraphs: [
          "Local authorities enforce the PRS Database under the Renters' Rights Act:",
        ],
        bullets: [
          "Up to £7,000 civil penalty for failing to hold active landlord and property registrations after your region's deadline.",
          "Up to £40,000 penalty (or criminal prosecution) for knowingly or recklessly providing false/misleading details or continuing/repeated breaches.",
          "Rent Repayment Orders (RROs): Available to tenants via the First-tier Tribunal once their property's regional window opens for false information or repeated/continuing breaches.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is the £65 PRS Database fee tax-deductible for landlords?",
        a: "Yes. GOV.UK's landlord guidance explicitly notes the annual £65 property registration fee is not subject to VAT and is tax-deductible when completing your tax return.",
      },
    ],
  },
];

export function getGuideBySlug(slug: string): PrsGuide {
  const found = PRS_GUIDES.find((g) => g.slug === slug);
  if (!found) throw new Error(`Unknown guide slug: ${slug}`);
  return found;
}
