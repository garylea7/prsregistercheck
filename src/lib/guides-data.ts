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
  {
    slug: "east-midlands-landlord-register",
    eyebrow: "East Midlands · Opens 15 Feb 2027",
    metaTitle: "East Midlands Landlord Register: 14 May 2027 Deadline",
    metaDescription:
      "East Midlands PRS Database opens 15 Feb 2027 and closes 14 May 2027 for Nottingham, Leicester, Derby, Lincoln, and Northampton rentals.",
    h1: "East Midlands Landlord Register: 15 Feb – 14 May 2027",
    quickAnswer:
      "Private landlords with occupied rental properties in the East Midlands (Nottingham, Leicester, Derby, Northampton, Lincoln, Mansfield, Chesterfield) enter Wave 3 on 15 February 2027 and must register before midnight on 14 May 2027.",
    sections: [
      {
        heading: "Key East Midlands dates, fees & multi-region portfolios",
        paragraphs: [
          "Your deadline depends strictly on the property's council area, not where you live. If you also own a West Midlands or East of England rental, GOV.UK lets you register your East Midlands properties early at the same time so all properties share one annual renewal date.",
        ],
        bullets: [
          "Annual fee is £65 per property (0% VAT, tax-deductible), pro-rated during rollout (days before 15 Nov 2027 deducted).",
          "Once registered, you have 28 days to upload any missing Gas Safety, EICR, EPC, licence, or tenancy details.",
          "Failing to register by 14 May 2027 risks local council penalties up to £7,000 (up to £40,000 for false info or repeated breaches).",
        ],
      },
    ],
    faqs: [
      {
        q: "Do Nottingham or Leicester selective licensing landlords still have to register?",
        a: "Yes. England's national GOV.UK PRS Database is separate from local council selective or HMO licensing — you must register on GOV.UK and declare any existing council licences.",
      },
    ],
  },
  {
    slug: "south-east-landlord-register",
    eyebrow: "South East · Opens 15 Mar 2027",
    metaTitle: "South East Landlord Register: 14 June 2027 Deadline",
    metaDescription:
      "South East PRS Database opens 15 March 2027 with a 14 June 2027 deadline for Brighton, Reading, Oxford, Southampton, Kent, and Surrey lets.",
    h1: "South East Landlord Register: 15 Mar – 14 June 2027",
    quickAnswer:
      "Private landlords with occupied properties across the South East (Brighton, Oxford, Reading, Southampton, Portsmouth, Guildford, Milton Keynes, Kent, Surrey, Sussex, Hampshire, Berkshire, Buckinghamshire, Oxfordshire) open on 15 March 2027 with a legal deadline of 14 June 2027.",
    sections: [
      {
        heading: "Border postcodes around Greater London & South East",
        paragraphs: [
          "Several outer postcodes (such as KT, TW, CR, BR, DA, SL, GU, RH, TN, RG, HP, MK) sit close to regional or Greater London boundaries. Always check your property's exact local council on GOV.UK's local council finder to confirm whether your deadline is 14 June 2027 (South East) or 14 October 2027 (London).",
        ],
        bullets: [
          "All joint owners entitled to possession must register as individual landlords, even if not named on the tenancy agreement.",
          "Limited Company (SPV) landlords must register as Organisation Landlords using a separate GOV.UK One Login from any personal rentals.",
          "You cannot ask a managing or letting agent to pay the £65 property registration fee on your behalf.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can a South East landlord register before 15 March 2027?",
        a: "Yes. GOV.UK allows landlords to register properties before their region's official start date, provided no property is registered after its regional end date.",
      },
    ],
  },
  {
    slug: "yorkshire-and-humberside-landlord-register",
    eyebrow: "Yorkshire & Humberside · Opens 15 Apr 2027",
    metaTitle: "Yorkshire Landlord Register: 14 July 2027 Deadline",
    metaDescription:
      "Yorkshire and Humberside PRS Database opens 15 April 2027 (deadline 14 July 2027) for Leeds, Sheffield, York, Bradford, and Hull landlords.",
    h1: "Yorkshire & Humberside Landlord Register: 15 Apr – 14 July 2027",
    quickAnswer:
      "Occupied private rentals in Yorkshire and Humberside (Leeds, Sheffield, Bradford, York, Hull, Wakefield, Huddersfield, Doncaster, Halifax, Harrogate) open for registration on 15 April 2027 and must be registered before midnight on 14 July 2027.",
    sections: [
      {
        heading: "Student HMOs & multi-property landlords in Yorkshire",
        paragraphs: [
          "If you let student or shared HMOs in Leeds, Sheffield, or York under an HMO licence, GOV.UK confirms you submit ONE single registration and pay ONE £65 annual fee for the entire property — you do NOT register each bedroom individually.",
        ],
        bullets: [
          "Pro-rated rollout fee applies until 15 November 2027 (check exact pennies in our free Fee Calculator).",
          "Keep Gas Safety, EICR, EPC, and HMO licence details ready to avoid triggering an incomplete 28-day clock.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do I pay £65 per student room in a Leeds or Sheffield HMO?",
        a: "No. GOV.UK confirms licensed HMOs require one single registration and one £65 annual fee covering the whole property.",
      },
    ],
  },
  {
    slug: "north-west-landlord-register",
    eyebrow: "North West · Opens 15 May 2027",
    metaTitle: "North West Landlord Register: 14 August 2027 Deadline",
    metaDescription:
      "North West PRS Database opens 15 May 2027 (deadline 14 August 2027) for Manchester, Liverpool, Wigan, Preston, Bolton, and Chester rentals.",
    h1: "North West Landlord Register: 15 May – 14 August 2027",
    quickAnswer:
      "Landlords with occupied rental properties across the North West of England (Greater Manchester, Merseyside, Liverpool, Wigan, Preston, Bolton, Warrington, Cheshire, Lancashire, Cumbria) open on 15 May 2027 and must register before midnight on 14 August 2027.",
    sections: [
      {
        heading: "What North West landlords should prepare before May 2027",
        paragraphs: [
          "Check Chester/Wales border postcodes (such as CH and SY) carefully: properties physically in Wales fall under Rent Smart Wales, NOT England's PRS Database. Properties physically in England must register by 14 August 2027.",
        ],
        bullets: [
          "Gather current Gas Safety (CP12), 5-year EICR, most recent EPC, selective/HMO licences (e.g. Liverpool/Manchester schemes), tenancy start date, and rent.",
          "Remember 28-day update rules: any certificate renewal, tenancy change, or rent update must be logged within 28 days (£0 fee).",
          "Use our free £65 Pro-Rata Fee Calculator to budget your exact Year-1 cost.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does a Liverpool or Manchester selective licence replace the GOV.UK landlord register?",
        a: "No. England's national PRS Database is mandatory in addition to local council selective or HMO licences, and you will enter your existing licence details during registration.",
      },
    ],
  },
  {
    slug: "north-east-landlord-register",
    eyebrow: "North East · Opens 15 Jun 2027",
    metaTitle: "North East Landlord Register: 14 September 2027 Deadline",
    metaDescription:
      "North East PRS Database opens 15 June 2027 with a 14 September 2027 deadline for Newcastle, Sunderland, Durham, and Teesside landlords.",
    h1: "North East Landlord Register: 15 Jun – 14 September 2027",
    quickAnswer:
      "Private landlords with occupied properties in the North East (Newcastle, Gateshead, Sunderland, County Durham, Middlesbrough, Darlington, Hartlepool, Northumberland) open on 15 June 2027 and must register before midnight on 14 September 2027.",
    sections: [
      {
        heading: "Rollout fees, 28-day rules & remote landlords",
        paragraphs: [
          "Many North East buy-to-let properties are owned by landlords living elsewhere in the UK or abroad and managed by local agents. GOV.UK requires YOU (the landlord) to start the registration and pay the £65 pro-rated fee directly — letting agents cannot pay on your behalf.",
        ],
        bullets: [
          "You need a correspondence address in England or Wales when registering.",
          "If you only have paper certificates or lack digital access, you can scan certs on a phone or request a postal form from MHCLG on 030 3444 7000.",
        ],
      },
    ],
    faqs: [
      {
        q: "I live in London and own a rental in Newcastle — which deadline applies?",
        a: "The North East deadline (14 September 2027) applies because GOV.UK sets deadlines strictly by the rental property's location, not the landlord's home address.",
      },
    ],
  },
  {
    slug: "london-landlord-register",
    eyebrow: "London · Opens 15 Jul 2027",
    metaTitle: "London Landlord Register: 14 October 2027 Deadline",
    metaDescription:
      "London PRS Database opens 15 July 2027 (deadline 14 October 2027) across all 32 London Boroughs and City of London. Fees, SPVs, and rules.",
    h1: "London Landlord Register: 15 July – 14 October 2027",
    quickAnswer:
      "Occupied private rental properties across all 32 London Boroughs and the City of London open for GOV.UK PRS Database registration on 15 July 2027 and must be registered before midnight on 14 October 2027.",
    sections: [
      {
        heading: "Key traps catching London landlords & SPVs",
        paragraphs: [
          "London portfolios often involve leasehold flats, freeholders/managing agents, Limited Company SPVs, joint spouse ownership, and borough selective/additional HMO licences — all of which have explicit GOV.UK rules.",
        ],
        bullets: [
          "Leasehold flats: have contact details ready for your freeholder / superior landlord and any managing agent.",
          "Limited Company (SPV) + personal rentals: GOV.UK requires separate landlord accounts and separate GOV.UK One Logins for each entity.",
          "Silent co-owners: spouses or co-owners entitled to possession must register as joint landlords even if not listed on the tenancy agreement.",
          "Fee: £65/property/year (pro-rated before 15 Nov 2027; e.g. registering 15 July 2027 is pro-rated for the remaining chargeable days).",
        ],
      },
    ],
    faqs: [
      {
        q: "Does London's existing Rogue Landlord Checker or borough licence replace GOV.UK registration?",
        a: "No. Every private landlord letting occupied assured or regulated tenancies in London must register on GOV.UK's national Register your rental property service by 14 October 2027.",
      },
    ],
  },
  {
    slug: "south-west-landlord-register",
    eyebrow: "South West · Final Wave · Opens 15 Aug 2027",
    metaTitle: "South West Landlord Register: 14 November 2027 Deadline",
    metaDescription:
      "South West PRS Database opens 15 Aug 2027 (final deadline 14 Nov 2027) for Bristol, Bath, Exeter, Plymouth, Cornwall, and Devon landlords.",
    h1: "South West Landlord Register: 15 Aug – 14 November 2027",
    quickAnswer:
      "South West England (Bristol, Bath, Exeter, Plymouth, Bournemouth, Gloucester, Swindon, Cornwall, Devon, Dorset, Somerset, Wiltshire) is the 9th and final regional rollout wave: opening 15 August 2027 and closing before midnight on 14 November 2027.",
    sections: [
      {
        heading: "End of rollout & full £65 charging from 15 November 2027",
        paragraphs: [
          "15 November 2027 is the national date when every occupied private rental property in England must be registered and full £65 annual charging takes effect (no more rollout free-day deductions after 15 November 2027).",
        ],
        bullets: [
          "Holiday lets vs assured tenancies: genuine short-term holiday lets are not assured tenancies, whereas standard residential lets in Devon/Cornwall/Bristol on assured tenancies MUST register.",
          "Registering early before 14 November 2027 avoids last-minute portal queues and keeps a calm 28-day window to verify documents.",
        ],
      },
    ],
    faqs: [
      {
        q: "What happens after 14 November 2027 if I still haven't registered?",
        a: "From 15 November 2027, every region of England is past its rollout deadline. Letting an unregistered occupied property risks local council civil penalties up to £7,000 (up to £40,000 for repeated breaches or false details) plus Rent Repayment Orders.",
      },
    ],
  },
  {
    slug: "letting-agent-prs-database",
    eyebrow: "Agent Delegation Trap",
    metaTitle: "Can My Letting Agent Register or Pay on the PRS Database?",
    metaDescription:
      "GOV.UK forbids letting agents from paying the £65 PRS Database fee for you — and landlords remain legally liable for the 28-day update rule.",
    h1: "Can My Letting Agent Register or Pay the £65 Fee for Me?",
    quickAnswer:
      "No — not completely. GOV.UK states you MUST start the registration and pay the £65 property fee yourself ('You cannot delegate payment for the property registration to a letting or managing agent'). Once you have the rental property number, you can ask your agent to upload tenancy and safety records, while YOU stay legally responsible for the 28-day deadline.",
    sections: [
      {
        heading: "Exactly what a letting agent CAN and CANNOT do",
        paragraphs: [
          "Many landlords on full-management packages assume their high-street agent will quietly handle the new GOV.UK register from start to finish. That assumption risks a £7,000 fine.",
        ],
        bullets: [
          "CANNOT DO: A letting agent cannot start your landlord entry for you or pay the £65 property registration fee.",
          "CAN DO: Once you register the property, receive your rental property number, and the property is occupied, you can ask your managing agent to upload tenancy and health & safety certificates.",
          "WHO GETS FINED: GOV.UK is crystal clear — YOU (the landlord) remain legally responsible for ensuring the record is completed within 28 days, even when delegated to an agent.",
        ],
      },
    ],
    faqs: [
      {
        q: "How do I stop my letting agent accidentally missing the 28-day upload deadline?",
        a: "Track the exact +28 day cut-off date yourself using our free 28-Day Rule Calculator (with a 7-day calendar alert) or our 7-tab Register-Ready Pack so you can chase your agent before day 28.",
      },
    ],
  },
  {
    slug: "hmo-landlord-register-england",
    eyebrow: "HMO Landlords · England",
    metaTitle: "HMO Landlords & England's PRS Database (£65 Whole House)",
    metaDescription:
      "Licensed HMOs in England need ONE PRS Database registration and ONE £65 annual fee for the whole house — not per room. Full GOV.UK rules.",
    h1: "HMO Landlords on England's PRS Database: One Registration Per House",
    quickAnswer:
      "GOV.UK explicitly confirms that if you rent out a property with an HMO licence, you make ONE single registration for the whole property (paying one £65/year fee) — you do NOT register or pay £65 for each individual room.",
    sections: [
      {
        heading: "What HMO landlords need to upload",
        paragraphs: [
          "Your national GOV.UK PRS Database entry sits alongside (not instead of) your local council mandatory or additional HMO licence.",
        ],
        bullets: [
          "Whole-property Gas Safety certificate (if gas is supplied), Electrical Safety report (EICR), and EPC.",
          "Details of your HMO licence (or any selective/additional council licence).",
          "Tenancy and rent details plus contact details for any managing agent or freeholder.",
          "28-day rule: when your HMO licence renews or a certificate updates, log the change on GOV.UK within 28 days (£0 update fee).",
        ],
      },
    ],
    faqs: [
      {
        q: "What if my HMO licence renewal is still sitting with the council?",
        a: "Do not miss your region's PRS Database deadline waiting on a slow council renewal. Keep your submission receipt ready, register on time, and update the database within 28 days once the renewed licence is issued.",
      },
    ],
  },
  {
    slug: "selling-tenanted-property-prs-database",
    eyebrow: "Buying & Selling Rentals",
    metaTitle: "Selling a Rental Property on England's PRS Database",
    metaDescription:
      "Selling a tenanted vs vacant rental in England? GOV.UK rules on transferring your PRS Database registration, renewal dates, and no refunds.",
    h1: "Selling a Rental Property: Transferring vs Deactivating Your PRS Entry",
    quickAnswer:
      "If you sell a rental property with a sitting tenant (the same tenancy continues), your property registration transfers to the new landlord with the same renewal date and no refund. If the tenancy ends before completion, you should deactivate your property's registration instead.",
    sections: [
      {
        heading: "Scenario 1: Selling with a sitting tenant (tenancy continues)",
        paragraphs: [
          "GOV.UK states that when a property is sold and the same tenancy agreement continues, the buyer (new landlord) must register themselves as a landlord, and your existing property registration transfers to them.",
        ],
        bullets: [
          "The property keeps its existing annual renewal date — the new landlord does not pay £65 again until renewal.",
          "You do NOT receive a refund of your remaining £65 fee when transferring a registration.",
        ],
      },
      {
        heading: "Scenario 2: Selling vacant (tenancy ends)",
        paragraphs: [
          "If the tenant moves out and the tenancy ends when you sell, GOV.UK says you should deactivate the property's registration (remembering your landlord entry is also deactivated if you have no other active properties). If the buyer later decides to rent it out, they register it fresh.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do EPC exemptions transfer when I sell a rental property?",
        a: "No. GOV.UK's MEES guidance confirms registered PRS EPC exemptions do NOT transfer to a new owner — the buyer must bring the property to Band E or register a new exemption.",
      },
    ],
  },
  {
    slug: "limited-company-spv-prs-database",
    eyebrow: "Company & SPV Landlords",
    metaTitle: "Limited Company (SPV) Landlords on England PRS Database",
    metaDescription:
      "Limited Companies, SPVs, trusts, charities, and LLPs MUST register on England's PRS Database — and need a separate GOV.UK One Login.",
    h1: "Limited Company (SPV), Trust & LLP Landlords on the PRS Database",
    quickAnswer:
      "Unlike Making Tax Digital for Income Tax (which excludes companies), England's PRS Database INCLUDES every Limited Company (SPV), charity, trust, LLP, and Scottish partnership renting out occupied property in England. If you also own personal rentals, GOV.UK requires a SEPARATE GOV.UK One Login for each account.",
    sections: [
      {
        heading: "What an Organisation Landlord must provide on GOV.UK",
        paragraphs: [
          "Any team member or director can start the organisation's registration, and once registered they can add other team members to register and update properties.",
        ],
        bullets: [
          "A named contact for the organisation and an England or Wales correspondence address.",
          "Your Companies House number (if applicable) or Charity Commission number (if a charity).",
          "Details of directors, trustees, or governing-body members where no Companies House number applies.",
          "CRITICAL: Separate account + separate GOV.UK One Login required for EACH company you let through, AND another separate One Login if you also let properties in your personal name.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I use my personal GOV.UK One Login for both my personal buy-to-lets and my SPV Limited Company?",
        a: "No. GOV.UK explicitly states: 'You must register separately for each organisation you rent out properties through. If you also rent out properties as an individual, you'll need to register yourself separately. For each account you will need a separate GOV.UK One Login.'",
      },
    ],
  },
  {
    slug: "prs-database-checklist-2027",
    eyebrow: "Pre-Registration Checklist",
    metaTitle: "England PRS Database Document Checklist (2027 Landlords)",
    metaDescription:
      "Complete GOV.UK checklist of every document, ID, certificate, and contact detail to gather before registering on England's landlord register.",
    h1: "Complete Pre-Registration Checklist for England's PRS Database (2027)",
    quickAnswer:
      "Before logging into GOV.UK One Login to register your rental property, gather 8 exact items per property so you can complete registration in one calm sitting — avoiding an incomplete 28-day clock and potential deactivation.",
    sections: [
      {
        heading: "Your 8-Item GOV.UK Pre-Registration Checklist",
        paragraphs: [
          "Press Ctrl+P anytime to print this checklist, or track up to 25 properties automatically in our 7-tab £27 Register-Ready Excel & Google Sheets Pack.",
        ],
        bullets: [
          "1. GOV.UK One Login (plus a separate One Login for each Limited Company / SPV you let through).",
          "2. Personal or organisation details (including Companies House number / joint co-owner email addresses).",
          "3. Property address, number of bedrooms, current occupancy status, and an England or Wales correspondence address.",
          "4. Contact details for any managing agents, superior landlords, and freeholders.",
          "5. Payment card, Apple Pay, or Google Pay ready for the pro-rated £65 per-property fee (paid per property; agents cannot pay).",
          "6. Current Gas Safety record (CP12) if gas is connected + Electrical Safety report (EICR) as readable PDFs.",
          "7. Most recent Energy Performance Certificate (EPC) details + any HMO or selective council licence details.",
          "8. Current tenancy details including tenancy start date and rent amount.",
        ],
      },
    ],
    faqs: [
      {
        q: "What if one certificate is missing right before my region's deadline?",
        a: "Register the property and pay the fee BEFORE your regional deadline passes, then upload the missing certificate within 28 days — never miss your regional deadline waiting on one paper document.",
      },
    ],
  },
  {
    slug: "birmingham-landlord-register",
    eyebrow: "Birmingham · West Midlands · OPEN NOW",
    metaTitle: "Birmingham Landlord Register: 14 March 2027 PRS Deadline",
    metaDescription:
      "Birmingham private landlords must register occupied rentals on GOV.UK's PRS Database by 14 March 2027. Separate from Birmingham selective licensing.",
    h1: "Birmingham Landlord Register: 14 March 2027 GOV.UK Deadline",
    quickAnswer:
      "Birmingham sits inside Wave 1 (West Midlands), which opened on 15 December 2026 and closes before midnight on 14 March 2027. Even if you already hold a Birmingham City Council selective or HMO licence, you MUST ALSO register yourself and each occupied property on GOV.UK's national PRS Database.",
    sections: [
      {
        heading: "Birmingham City Council licensing vs GOV.UK PRS Database",
        paragraphs: [
          "Many Birmingham landlords (B1–B48 postcodes) already pay for Birmingham City Council's selective licensing or additional/mandatory HMO schemes and assume that covers the new national register. It does NOT — England's national Register your rental property service is a separate legal requirement under the Renters' Rights Act.",
        ],
        bullets: [
          "During GOV.UK registration, you enter details of your existing Birmingham selective or HMO licence alongside Gas Safety, EICR, EPC, and tenancy details.",
          "Licensed Birmingham HMOs pay ONE £65 annual PRS fee for the whole house (not per bedroom), pro-rated during rollout (days before 15 Nov 2027 deducted).",
          "Silent co-owners / spouses entitled to possession must register as joint landlords even if not named on the tenancy agreement.",
          "Missing 14 March 2027 (or missing the strict 28-day upload rule) risks civil fines up to £7,000, rising to £40,000 for repeated breaches or false details.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does my Birmingham selective licence exempt me from the 14 March 2027 GOV.UK deadline?",
        a: "No. Every private landlord letting occupied assured or regulated tenancies in Birmingham must register on GOV.UK by midnight on 14 March 2027 in addition to any local council licence.",
      },
    ],
  },
  {
    slug: "coventry-and-wolverhampton-landlord-register",
    eyebrow: "Coventry, Wolverhampton & Black Country · OPEN NOW",
    metaTitle: "Coventry & Wolverhampton Landlord Register: 14 Mar 2027",
    metaDescription:
      "Coventry, Wolverhampton, Dudley, Walsall, and Sandwell landlords must register on GOV.UK's PRS Database by 14 March 2027. Fees, HMOs & rules.",
    h1: "Coventry, Wolverhampton & Black Country Landlord Register (14 Mar 2027)",
    quickAnswer:
      "Occupied private rental properties in Coventry (CV), Wolverhampton (WV), Dudley (DY), Walsall (WS), and Sandwell fall inside the West Midlands Wave 1 window — open now and closing before midnight on 14 March 2027.",
    sections: [
      {
        heading: "What Coventry & Black Country landlords need to watch",
        paragraphs: [
          "Coventry operates citywide additional HMO licensing, and many landlords across Wolverhampton, Dudley, and Walsall own through joint spouse arrangements or Limited Company SPVs. All of these must register on GOV.UK before 14 March 2027.",
        ],
        bullets: [
          "HMOs in Coventry or Wolverhampton: ONE registration and ONE pro-rated £65 fee covers the whole licensed HMO.",
          "Limited Company (SPV) + personal rentals: GOV.UK requires a separate landlord account and a separate GOV.UK One Login for each.",
          "Letting agents cannot pay the £65 property fee for you — start registration and pay yourself, then track the 28-day upload deadline closely.",
        ],
      },
    ],
    faqs: [
      {
        q: "I live outside the West Midlands but own a student let in Coventry — is my deadline 14 March 2027?",
        a: "Yes. GOV.UK sets registration deadlines strictly by the rental property's region, not where the landlord lives.",
      },
    ],
  },
  {
    slug: "cambridge-and-norwich-landlord-register",
    eyebrow: "Cambridge, Norwich & East Anglia · Opens 15 Jan 2027",
    metaTitle: "Cambridge & Norwich Landlord Register: 14 April 2027",
    metaDescription:
      "Cambridge, Norwich, Ipswich, and Peterborough rentals enter England's PRS Database on 15 January 2027 (deadline 14 April 2027). Full GOV.UK guide.",
    h1: "Cambridge, Norwich & Ipswich Landlord Register (15 Jan – 14 Apr 2027)",
    quickAnswer:
      "Rental properties across Cambridgeshire (CB, PE), Norfolk (NR), and Suffolk (IP) are in East of England (Wave 2). Registration opens on 15 January 2027 and closes before midnight on 14 April 2027 — and GOV.UK allows you to register early.",
    sections: [
      {
        heading: "Preparing your East Anglia portfolio before 15 January 2027",
        paragraphs: [
          "University cities like Cambridge and Norwich have high numbers of student HMOs, self-contained annexes, and older terraced homes with historic EPCs — all common PRS Database edge cases.",
        ],
        bullets: [
          "Check border postcodes (such as PE around Lincolnshire/East Midlands) using GOV.UK's local council finder.",
          "Self-contained granny annexes let on assured tenancies must be registered separately; lodgers sharing your own home under a licence are excluded.",
          "Expired EPC mid-tenancy? Register on time with your tenancy start date and most recent EPC details (remember Band E+ or exemption is needed on new lets).",
        ],
      },
    ],
    faqs: [
      {
        q: "How much will registration cost in Cambridge or Norwich on 15 January 2027?",
        a: "GOV.UK deducts free rollout days before 15 November 2027, making a 15 January 2027 registration approximately £10.86 per property for Year 1 (check exact pennies in our free Fee Calculator).",
      },
    ],
  },
  {
    slug: "essex-and-hertfordshire-landlord-register",
    eyebrow: "Essex, Herts & Beds · Opens 15 Jan 2027",
    metaTitle: "Essex & Hertfordshire Landlord Register: 14 April 2027",
    metaDescription:
      "Essex, Hertfordshire, and Bedfordshire rentals enter England's PRS Database on 15 January 2027 (deadline 14 April 2027). Boundary & London tips.",
    h1: "Essex, Hertfordshire & Bedfordshire Landlord Register (14 Apr 2027)",
    quickAnswer:
      "Occupied rentals in Essex (CM, CO, SS), Hertfordshire (AL, SG, WD), and Bedfordshire (LU, MK/Bedford) sit in East of England (Wave 2): opening 15 January 2027 and closing before midnight on 14 April 2027.",
    sections: [
      {
        heading: "Outer London border postcode warning (RM, IG, EN, WD, HA)",
        paragraphs: [
          "Properties in Essex and Hertfordshire commuter towns often carry London-border postcodes (such as RM, IG, EN, or WD). Whether your deadline is 14 April 2027 (East of England) or 14 October 2027 (London) depends strictly on which local council collects council tax for the property — check GOV.UK's council finder to be 100% certain.",
        ],
        bullets: [
          "If your council is in Essex, Herts, or Beds (e.g. Chelmsford, Colchester, Southend, Watford, St Albans, Luton, Bedford), your deadline is 14 April 2027.",
          "If your council is a London Borough (e.g. Havering, Redbridge, Enfield, Barnet), your deadline is 14 October 2027 (though you can register early).",
          "Keep Gas Safety, EICR, EPC, freeholder/agent contacts, and tenancy start date ready so you stay well inside the strict 28-day upload window.",
        ],
      },
    ],
    faqs: [
      {
        q: "My Romford or Enfield rental has an RM/EN postcode — is it East of England or London?",
        a: "Check the property's local council on GOV.UK's local council finder. London Boroughs (like Havering or Enfield) follow London's 14 October 2027 deadline, while Essex/Hertfordshire councils (like Brentwood or Broxbourne) follow East of England's 14 April 2027 deadline.",
      },
    ],
  },
];

export function getGuideBySlug(slug: string): PrsGuide {
  const found = PRS_GUIDES.find((g) => g.slug === slug);
  if (!found) throw new Error(`Unknown guide slug: ${slug}`);
  return found;
}
