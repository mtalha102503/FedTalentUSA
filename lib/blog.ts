// lib/blog.ts — Blog registry for FedTalentUSA.
// Pattern mirrors VisaTalentUSA: post components live in lib/blog/posts/
// (filename MUST equal the slug); this file holds the metadata only, so
// server files (sitemap, article page) can import it without pulling in
// any component code.

export interface BlogFaq {
  question: string;
  answer: string;
}

export interface BlogPostMeta {
  slug: string;
  title: string;
  excerpt: string;
  datePublished: string;
  dateModified: string;
  readingMinutes: number;
  tags: string[];
  faqs: BlogFaq[];
}

export const blogPosts: BlogPostMeta[] = [
  {
    slug: "top-federal-contractors",
    title: "Top Federal Contractors: The FY2025 Ranking by Real Contract Data",
    excerpt:
      "The 1,000 largest U.S. federal contractors by FY2025 contract obligations — Lockheed Martin leads at $64.73 billion, the top 1,000 total $554.25 billion, and the Department of Defense accounts for 61.5% of it.",
    datePublished: "2026-10-27",
    dateModified: "2026-10-27",
    readingMinutes: 13,
    tags: ["Federal Contractors", "FY2025 Rankings", "USAspending Data"],
    faqs: [
      {
        question: "Who is the largest federal contractor in FY2025?",
        answer:
          "Lockheed Martin Corp, with $64,725,692,748 in FY2025 federal contract obligations — rank #1 of 1,000 in the FedTalentUSA ranking. About 98.8% of its FY2025 total came from the Department of Defense.",
      },
      {
        question: "How much did the top 1,000 federal contractors win in FY2025?",
        answer:
          "Combined, the 1,000 companies in this ranking recorded $554,248,039,929 in FY2025 contract obligations. The smallest company in the ranking, Analex Corporation at rank #1,000, recorded $48,186,676.",
      },
      {
        question: "What does a contractor's total actually measure?",
        answer:
          "Prime federal contract obligations — the dollars agencies obligated on contracts — summed across every USAspending recipient record belonging to that company (parent and child records combined) for the fiscal year. It is not company revenue, and it does not include subcontracts or grants.",
      },
      {
        question: "Why do other sites show different totals for the same company?",
        answer:
          "Because their scopes differ. Washington Technology's Top 100 covers IT, systems integration and telecom work only; GovTribe's defense ranking uses a trailing-12-month window; other lists use a single recipient record instead of the whole parent family, or a different data vintage. Totals are only comparable when the scope, the fiscal year and the family definition match.",
      },
      {
        question: "Which agency spends the most with contractors?",
        answer:
          "The Department of Defense, by a wide margin: $340,858,883,451 in FY2025 agency splits across the top 1,000, or 61.5% of the ranking's total. The Department of Veterans Affairs is second at $65,636,548,574 (11.8%), followed by the Department of Energy at $46,354,495,604 (8.4%).",
      },
      {
        question: "Which state gets the most federal contract work?",
        answer:
          "Virginia, with $97,355,627,578 in FY2025 work by place of performance — where the work was performed, not where the contractor is headquartered. Texas is second at $76,136,314,617, followed by California at $42,060,907,816.",
      },
      {
        question: "What is FY2025, and why is it the latest complete year?",
        answer:
          "The federal fiscal year runs October 1 to September 30, so FY2025 covers October 1, 2024 to September 30, 2025. It is the latest complete fiscal year in this dataset; FY2026 reporting is still incomplete because agency reporting, especially from the Department of Defense, lags by roughly 90 days.",
      },
      {
        question: "How is this ranking different from the Washington Technology Top 100?",
        answer:
          "Washington Technology ranks 100 companies in its IT, systems integration and telecom scope, with one total per company. This ranking covers 1,000 companies across every contract type, with a three-year trend, agency, state, NAICS and PSC splits, and individual awards for every company.",
      },
    ],
  },
  {
    slug: "how-to-get-government-contracts",
    title: "How to Get Government Contracts: A Step-by-Step Guide With Real FY2025 Data",
    excerpt:
      "How to get government contracts, step by step — SAM.gov registration, finding opportunities, and bidding — with real FY2025 USAspending data on where the $554 billion actually goes.",
    datePublished: "2026-11-01",
    dateModified: "2026-11-01",
    readingMinutes: 12,
    tags: ["Government Contracts", "How-To Guides", "USAspending Data"],
    faqs: [
      {
        question: "What are the easiest government contracts to get?",
        answer:
          "There is no contract that is easy in the sense of guaranteed. The realistic entry points are smaller contracts, contracts set aside for small businesses, and subcontracting work under a large prime contractor. Businesses that start by subcontracting build the past performance that later helps them win prime contracts of their own.",
      },
      {
        question: "Is it hard to get government contracts?",
        answer:
          "It is competitive, and first attempts often lose. The process itself is open to any registered business: register on SAM.gov, find an opportunity that fits what you sell, and submit a compliant proposal. The difficulty is not access, it is competition — incumbents with past performance usually have an advantage, which is why new entrants often start with smaller or set-aside contracts.",
      },
      {
        question: "How can I acquire government contracts?",
        answer:
          "In three steps: first, register your business on SAM.gov and get your UEI and CAGE code; second, search SAM.gov Contract Opportunities and study who already wins work in your industry; third, submit a proposal that answers every requirement in the solicitation. The guide walks through each step, with real FY2025 spending data showing where the money actually goes.",
      },
      {
        question: "How much do government contracts cost?",
        answer:
          "Registering on SAM.gov is free, and the government does not charge a fee to bid. The real cost is your own time and effort: preparing a proposal, meeting compliance requirements, and, if you win, delivering the work. Anyone charging you a fee just to register on SAM.gov is selling you a service you can do yourself for free.",
      },
      {
        question: "Which agency awards the most contracts?",
        answer:
          "The Department of Defense, by a wide margin: $340.86 billion in FY2025 agency splits across the top 1,000 contractors, or 61.5% of that set's $554.25 billion total. The Department of Veterans Affairs is second at $65.64 billion (11.8%), followed by the Department of Energy at $46.35 billion (8.4%).",
      },
      {
        question: "How much did the top 1,000 federal contractors win in FY2025?",
        answer:
          "Combined, the 1,000 companies in the FedTalentUSA ranking recorded $554,248,039,929 in FY2025 prime contract obligations. The top 10 alone account for about $198 billion, or roughly 36% of that total — and the top 10 agencies account for about 96% of it.",
      },
      {
        question: "Where is most federal contract work performed?",
        answer:
          "Virginia, with $97.36 billion in FY2025 work by place of performance — where the work was performed, not where the contractor is headquartered. Texas is second at $76.14 billion, followed by California at $42.06 billion. Note the distinction: a contractor headquartered in one state often performs most of its work in another.",
      },
    ],
  },
  {
    slug: "hubzone",
    title: "HUBZone Certification: What It Is, Who Qualifies, and How to Apply (2026 Guide)",
    excerpt:
      "HUBZone certification explained from SBA rules and 13 CFR Part 126: the four eligibility tests, the 10% price preference, sole-source ceilings, a step-by-step map check, and the three-year recertification rule older guides still get wrong.",
    datePublished: "2026-11-02",
    dateModified: "2026-11-02",
    readingMinutes: 14,
    tags: ["HUBZone", "Small Business Programs", "SBA Certification", "Small Business Contracting"],
    faqs: [
      {
        question: "What is a HUBZone?",
        answer:
          "A HUBZone — Historically Underutilized Business Zone — is a geographic area the SBA designates as economically distressed, based on poverty rates, unemployment, income, or other criteria. The HUBZone program gives small businesses located in these zones preferential access to federal contracts: set-aside contracts reserved for certified firms, and a 10% price evaluation preference in full and open competitions.",
      },
      {
        question: "What is the HUBZone 35% rule?",
        answer:
          "At least 35% of a certified firm's employees must reside in a HUBZone. The test covers all employees, not only the staff at the principal office, and those employees do not have to live in the same HUBZone as the office. During performance of a HUBZone contract, the firm must attempt to maintain that 35% share.",
      },
      {
        question: "Can a home office qualify as a HUBZone principal office?",
        answer:
          "It can, if it genuinely is the principal office — the place where the greatest number of the firm's employees perform their work — and that address sits inside a designated HUBZone. What does not work is a mailing address, a registered-agent address, or a virtual office where nobody actually works. SBA can visit and examine a firm, so the office has to be real and evidenced.",
      },
      {
        question: "How long does HUBZone certification take?",
        answer:
          "SBA states it will decide within 90 days after receiving a complete application. The key word is complete: if SBA has to come back for missing documents or information, the clock effectively restarts on the missing piece. Guides commonly quote 60 to 90 days, which is consistent with the SBA standard but is an estimate, not a promise.",
      },
      {
        question: "How often do you have to recertify for HUBZone?",
        answer:
          "Every three years. You can apply for recertification from 90 days before your certification anniversary up to 30 days after it. Older guides that say recertification is annual are out of date — the three-year cycle comes from the December 2024 amendments to 13 CFR Part 126. There is no limit on how long a business can stay in the program as long as it keeps qualifying.",
      },
      {
        question: "Does HUBZone certification guarantee federal contracts?",
        answer:
          "No. The regulation says so expressly: certification makes you eligible to compete for set-asides and gives you the price preference, but it guarantees nothing. Agencies still have to find at least two certified firms likely to bid at a fair price before setting a contract aside, and you still have to win the competition.",
      },
      {
        question: "Can a business hold HUBZone certification and 8(a) certification at the same time?",
        answer:
          "Yes. SBA states that HUBZone-certified firms can still compete under other socio-economic programs they qualify for. Note one limit: a contracting officer cannot restrict a HUBZone competition to firms that are both HUBZone and something else, such as HUBZone plus 8(a).",
      },
      {
        question: "What happens if my area loses its HUBZone designation?",
        answer:
          "Designations change on a five-year cycle for census tracts and counties, and the map shows transition and expiry dates for redesignated and expiring areas. Check the exact date shown for your address on the SBA map before relying on it, and re-check before applying or bidding — a designation that was valid when you certified may not be valid at your next recertification.",
      },
    ],
  },
  {
    slug: "saildrone-musv-navy-court-ruling",
    title: "Saildrone's Court Win Over the Navy: The $2.1B MUSV Ruling, the $600M Freeze, and What It Means for Small Vendors",
    excerpt:
      "A federal judge ordered the Navy to re-evaluate Saildrone's proposal in the $2.1B MUSV competition, capped further obligations at $1.5B, and held that OTA prototype competitions can be protested in court. The full timeline, the money, and what it means for small and nontraditional vendors.",
    datePublished: "2026-11-04",
    dateModified: "2026-11-04",
    readingMinutes: 12,
    tags: ["Navy Contracts", "Bid Protests", "OTA", "Small Business"],
    faqs: [
      {
        question: "What did the court actually order?",
        answer:
          "The Navy must re-evaluate Saildrone's proposal using the same criteria it applied to other competitors, including a new chance at the at-sea demonstration Saildrone was denied. Until that evaluation is complete, the Navy may obligate no more than $1.5 billion of the program's money for MUSV construction. If the re-evaluation finds Saildrone's proposal acceptable, the Navy must reinstate it to the competition.",
      },
      {
        question: "Does the ruling cancel the September 29 MUSV awards?",
        answer:
          "No. The September 29 production agreements — 10 vessels each for Galliano Marine Services, HII and Saronic Technologies — stand. The court's order caps further MUSV construction obligations at $1.5 billion until Saildrone's re-evaluation finishes; it does not unwind awards already made.",
      },
      {
        question: "What is an OTA, and why couldn't Saildrone protest at GAO?",
        answer:
          "An Other Transaction agreement sits outside the Federal Acquisition Regulation and the Competition in Contracting Act, giving agencies more flexibility for prototype work. Because the MUSV awards were OTAs, the normal GAO bid-protest route was unavailable to excluded firms — which is why Saildrone and Blue Water Autonomy sued in the Court of Federal Claims instead.",
      },
      {
        question: "What is the $600 million figure?",
        answer:
          "It is the gap between the MUSV program's $2.1 billion total and the $1.5 billion obligation cap the court imposed: about $600 million the Navy cannot spend on MUSV construction until Saildrone's re-evaluation is complete. It is a freeze on further obligations, not a cancelled contract.",
      },
      {
        question: "What happens to Saildrone now?",
        answer:
          "Saildrone gets a fresh evaluation and a new at-sea demonstration — the final, most rigorous step of the competition. Re-instatement to the competition follows only if the re-evaluation finds its proposal acceptable. No public deadline for the re-evaluation had been reported at the time of writing.",
      },
      {
        question: "How can I track HII and other MUSV winners on FedTalentUSA?",
        answer:
          "HII is ranked #7 of 1,000 in the FedTalentUSA FY2025 ranking, with $10,934,408,068 in FY2025 federal contract obligations, almost all of it from the Department of Defense. Its full agency, state and industry breakdown is on its contractor page, and the Contractor Finder tool lets you filter the top 1,000 by agency, state and industry.",
      },
    ],
  },
  {
    slug: "8a-certification",
    title: "SBA 8(a) Certification in 2026: Eligibility and How to Apply",
    excerpt:
      "SBA 8(a) certification opens federal set-aside and sole-source contracts to qualifying small firms. This guide covers the September 2026 social-disadvantage standard, the three economic tests, how to apply, sole-source limits, and staying eligible for the full nine years.",
    datePublished: "2026-11-06",
    dateModified: "2026-11-06",
    readingMinutes: 14,
    tags: ["8(a) Certification", "SBA Certification", "Small Business Programs", "Small Business Contracting"],
    faqs: [
      {
        question: "How long does 8(a) certification last?",
        answer:
          "For a new applicant, the standard program term is nine years: four developmental years followed by five transitional years. The term starts on the date of the SBA approval letter. There is no re-entry after a firm leaves the program, so the nine years are a one-time window.",
      },
      {
        question: "What is the sole-source limit for 8(a) contracts?",
        answer:
          "An agency must compete an 8(a) requirement among eligible participants when two conditions are both met: the anticipated value, including options, exceeds $5.5 million for most acquisitions ($8.5 million for manufacturing NAICS codes), and at least two eligible and responsible participants are expected to submit offers at a fair market price. If either condition is missing — the value is below the ceiling, or no two eligible and responsible participants are expected to compete — the agency can award sole-source to one eligible participant. Tribally owned and Alaska Native Corporation-owned firms can receive sole-source awards above the ceilings.",
      },
      {
        question: "How long does SBA take to decide an 8(a) application?",
        answer:
          "SBA advises the applicant within 15 days of receipt whether the submission is complete. The 90-day processing period runs from the date SBA receives a complete package — not from the first submission. If SBA asks for clarification or revised information, the clock stops until the applicant responds. Practitioners report reviews taking longer than a year in some 2025–26 cases, so do not plan around a flat 90 days.",
      },
      {
        question: "Can I reapply if SBA denies my 8(a) application?",
        answer:
          "Yes. A declined firm may submit a new application at any time after 90 calendar days from the date of SBA's final decision to decline. Before reapplying, address each defect SBA stated in its written denial. There is no 12-month waiting rule after a third denial in the regulation.",
      },
      {
        question: "What changed for 8(a) applicants in September 2026?",
        answer:
          "SBA's final rule (91 FR 51568) took effect September 10, 2026. It removed the rebuttable presumption of social disadvantage and retired the personal social-disadvantage narrative. Individually owned applicants must now show social disadvantage with a two-part evidence test: objective evidence that a government, university, or corporation discriminated against or disfavored a group the applicant belonged to, plus the applicant's self-certification of membership at the time and material harm to their economic advancement.",
      },
      {
        question: "Is there a fee to apply for 8(a) certification?",
        answer:
          "No. SBA charges no application fee, and applications are filed free through MySBA Certifications at certifications.sba.gov. SAM.gov registration is also free. Anyone charging a fee to file the application is selling a service, not paying SBA.",
      },
      {
        question: "What is the December 24, 2026 deadline for 8(a) applications?",
        answer:
          "It applies only to individually owned 8(a) applications that SBA returned on September 10, 2026, when the new social-disadvantage rule took effect. Those applicants must update their applications to the new standard and resubmit by December 24, 2026 (extended from October 25, 2026). New applicants follow the normal process and this deadline does not apply to them.",
      },
      {
        question: "Does 8(a) certification guarantee federal contracts?",
        answer:
          "No. Certification gives access to contracts reserved for 8(a) firms — competitive set-asides and sole-source awards — plus a dedicated Business Opportunity Specialist and business development support. The firm still has to win the work, perform it, and stay eligible through annual reviews for the full nine years.",
      },
      {
        question: "Can a firm rejoin the 8(a) program after leaving?",
        answer:
          "No. A firm that has already participated in the 8(a) program cannot re-enter. A qualifying entity may own more than one eligible participant firm, but each firm has its own one-time participation.",
      },
      {
        question: "Do I still need to write a social-disadvantage narrative?",
        answer:
          "No. The personal narrative was retired by the September 10, 2026 rule. SBA staff were directed in January 2026 not to request or consider those narratives. What the new standard requires instead is evidence: documents showing a discriminatory action, policy, or practice, plus your self-certification of group membership at the time and material harm.",
      },
    ],
  },
  {
    slug: "viasat-sdn-backbone-mission-operations-center",
    title: "Viasat's $450M Space Data Network Win: What the Mission Operations Center Means for Golden Dome Vendors",
    excerpt:
      "Viasat has won a $450 million-ceiling Space Force contract, with $115 million funded at award, to design, field, and scale the Mission Operations Center for the Space Data Network–Backbone — the multi-vendor network being built in partnership with Golden Dome for America.",
    datePublished: "2026-11-07",
    dateModified: "2026-11-07",
    readingMinutes: 8,
    tags: ["Golden Dome", "Space Data Network", "Viasat", "Space"],
    faqs: [
      {
        question: "How much is Viasat actually getting under this contract?",
        answer:
          "Viasat has a funded initial task order of $115 million. The contract's maximum ceiling is $450 million, which is the most that could be ordered under it — not an amount guaranteed or paid at award.",
      },
      {
        question: "What will Viasat build and run?",
        answer:
          "Viasat will design, field, and scale the Mission Operations Center for the Space Data Network–Backbone, serving as the network and mission system integration partner. The center brings together mission integration, network operations, and data transport management.",
      },
      {
        question: "What is the Space Data Network–Backbone?",
        answer:
          "It is the Space Force's open-architecture, multi-vendor space data network under the Space-Based Sensing and Targeting portfolio, being expanded across multiple space-segment providers and built in partnership with Golden Dome for America.",
      },
      {
        question: "What is Golden Dome for America?",
        answer:
          "As described in the announcement, it is the Department of War's layered homeland defense initiative, integrating sensors, data, command-and-control, and defensive systems to detect, track, and defeat advanced missile and aerial threats.",
      },
      {
        question: "Which other companies are already part of the program?",
        answer:
          "The SBST portfolio's earlier Delivery Order 2 and Delivery Order 3 work involved Amazon LEO for Government, Lockheed Martin, Northrop Grumman, Rocket Lab, and York Space Systems. Separately, SpaceX holds the foundational $2.29 billion other transaction authority agreement (May 2026) for the proliferated low Earth orbit backbone constellation, with a fully operational prototype due by the end of 2027.",
      },
      {
        question: "Is this the same as Viasat's NASA Ka-band award?",
        answer:
          "No. The NASA Ka-band relay selections announced on 4 November 2026 — where Viasat appears with a $460.9 million ceiling, at concept stage only — are a separate award from a different agency. This article is about the Space Force Space Systems Command award announced on 6 November 2026.",
      },
    ],
  },
  {
    slug: "nasa-clps-2-lunar-delivery-contracts",
    title: "NASA CLPS 2: The $10B Moon Delivery Framework — Who's In, What's Funded, and What It Means for Federal Contractors",
    excerpt:
      "NASA has named eight vendors for CLPS 2, a 10-year Moon delivery framework with a $10 billion ceiling — but only $94 million is funded so far, to Blue Origin for the nuclear-powered PROMISE rover. Five of the eight vendors are already in FedTalentUSA's Top 1,000 federal contractors.",
    datePublished: "2026-11-08",
    dateModified: "2026-11-08",
    readingMinutes: 11,
    tags: ["NASA CLPS", "Moon Base", "Federal Contractors", "Space"],
    faqs: [
      {
        question: "What is NASA CLPS 2?",
        answer:
          "CLPS 2 is the next phase of NASA's Commercial Lunar Payload Services program: a 10-year, multiple-award, indefinite-delivery/indefinite-quantity contract with a combined maximum value of $10 billion. Eight companies were selected and are now eligible to compete for future lunar surface delivery task orders. Selection is eligibility to compete — it is not a guaranteed award or payment.",
      },
      {
        question: "How much money has NASA actually awarded under CLPS 2 so far?",
        answer:
          "One award: a $94 million base contract to Blue Origin, with a $140 million performance option, to deliver the nuclear-powered PROMISE rover to the Moon's South Pole on Blue Origin's Mark 1 lander. The $10 billion figure is the contract ceiling — the maximum that could be ordered over 10 years — not money paid at award.",
      },
      {
        question: "Is the $1.3 billion part of CLPS 2?",
        answer:
          "No. The approximately $1.3 billion is six launch and in-space transportation task orders under a separate contract — NASA's Venture-Class Acquisition of Dedicated and Rideshare (VADR) launch services contract, awarded to Arrow Science and Technology, Blue Origin, and Impulse Space. VADR itself is a 10-year contract with a $5 billion maximum total value. It was announced the same day, which is why the two figures get mixed up.",
      },
      {
        question: "What is the $15 billion CLPS 2 figure I have seen?",
        answer:
          "It is an option, not the current ceiling. Voyager Technologies' release states the base CLPS 2 contract runs through 2036 under a $10 billion ceiling, with an option to extend to 2041 that would raise the ceiling to $15 billion. Unless that option is exercised, $10 billion is the ceiling.",
      },
      {
        question: "Which CLPS 2 vendors are in FedTalentUSA's Top 1,000 federal contractors?",
        answer:
          "Five of the eight: Lockheed Martin Corp at #1 ($64,725,692,748 in FY2025), Northrop Grumman Corporation at #8 ($9,763,138,991), Space Exploration Technologies Corp. (SpaceX) at #30 ($3,009,914,691), Firefly Aerospace Inc. at #531 ($115,033,988), and Blue Origin, LLC at #584 ($106,054,852). Intuitive Machines, iSpace US, and Voyager Technologies are not in the Top 1,000. Lockheed Martin Space and Northrop Grumman Space Systems are divisions — the ranking lists their parent families.",
      },
      {
        question: "What is the PROMISE rover?",
        answer:
          "PROMISE — Polar Rover for Observation, Mapping, and In-Situ Exploration — is a nuclear-powered, six-wheeled rover that will land at the Moon's South Pole to characterize the surface and subsurface, assess resource potential, and provide data for landing site selection. NASA's Jet Propulsion Laboratory manages the mission and is building the rover from spare flight components and engineering test models from the Curiosity and Perseverance Mars rovers. Launch is targeted for late 2028, with an 18-month mission.",
      },
      {
        question: "What happened to the original CLPS contract?",
        answer:
          "It continues. NASA raised the CLPS 1.0 contract ceiling from $2.6 billion to $4.2 billion to support initial Moon Base objectives. The original contract remains in place through November 2028, with an additional five-year period to complete awarded lunar deliveries through November 2033. CLPS 2 is the next-phase framework that follows it.",
      },
    ],
  },
  {
    slug: "sba-veteran-contracting-goal-10-percent",
    title: "SBA Doubles the Veteran Contracting Goal to 10%: What VOSB and SDVOSB Firms Should Do Now",
    excerpt:
      "SBA has doubled the FY2027 federal contracting goal for veteran-owned and service-disabled veteran-owned small businesses from 5% to 10% — for prime contracts and subcontracts. Here is what changed, what a goal does and does not guarantee, and the four moves a VOSB or SDVOSB firm should make now.",
    datePublished: "2026-11-11",
    dateModified: "2026-11-11",
    readingMinutes: 15,
    tags: ["SBA Certification", "Veteran Contracting", "Small Business Programs"],
    faqs: [
      {
        question: "What exactly did SBA change?",
        answer:
          "SBA doubled the FY2027 agency-level contracting goal for veteran-owned and service-disabled veteran-owned small businesses from 5% to 10%, for both prime contracts and subcontracts. The goal is now one combined category covering VOSBs and SDVOSBs together; the previous 5% goal covered SDVOSBs only.",
      },
      {
        question: "Does the 10% goal guarantee my firm more contracts?",
        answer:
          "No. A contracting goal is an agency-level target, not a set-aside and not a promise of dollars. Agencies still run competitions, and firms still have to win them. What the goal may do is increase agencies' incentive to buy from certified veteran-owned firms — and count VOSBs toward this new combined FY2027 target.",
      },
      {
        question: "What is the difference between a VOSB and an SDVOSB?",
        answer:
          "Both must be at least 51% owned and controlled by qualifying veterans and small under the applicable size standard. An SDVOSB must be owned and controlled by veterans with a service-connected disability determined by the VA. A certified SDVOSB can compete for set-aside and sole-source opportunities government-wide; a certified VOSB can compete for set-asides at the Department of Veterans Affairs under its Vets First program. Both count toward the new combined 10% goal.",
      },
      {
        question: "Do I need VetCert certification to count toward the goal?",
        answer:
          "Yes, with one narrow exception. SBA's VetCert program is the sole federal certification portal for VOSB and SDVOSB status, and certification is free. The grace period for self-certifying ended on December 22, 2024, and contracting officers must confirm that SAM.gov shows a firm as SBA-certified. The exception, written for SDVOSB credit, covers firms that submitted a complete application by December 22, 2024: they keep eligibility until SBA decides on it. A new application submitted today does not carry that transitional eligibility. Apply through MySBA Certifications at certifications.sba.gov.",
      },
      {
        question: "What is the 7(a) equity change for veterans buying a business?",
        answer:
          "From Veterans Day, November 11, 2026, through the end of FY2027 (September 30, 2027), eligible veterans acquiring an existing business with an SBA 7(a) loan can fund the full required 10% equity contribution from permitted outside sources, such as seller standby notes or investor capital. Previously, outside sources could cover no more than half. The 10% requirement itself has not changed.",
      },
      {
        question: "What is the VetsinTech pilot?",
        answer:
          "A national pilot program from SBA and VetsinTech offering training, capital access support, and procurement pathways for veteran founders in the $10 billion drone and dual-use aerospace sector, drawing on a 120,000-member network. It is aimed at veteran founders entering the defense supply chain through drones.",
      },
      {
        question: "When does the 10% goal take effect?",
        answer:
          "The goals cover federal fiscal year 2027, which began on October 1, 2026. SBA announced them on November 9, 2026. Agencies' performance against the goals is measured through SBA's annual Small Business Procurement Scorecard.",
      },
    ],
  },
  {
    slug: "gsa-mas-refresh-34",
    title: "GSA MAS Refresh 34: Evergreen Contracts, AI Rules & Next Steps",
    excerpt:
      "GSA's MAS Refresh 34, issued November 12, 2026, ends the 20-year contract limit, adds an AI data-safeguarding clause and a voluntary domestic end product certificate. What changed, what it means for your contract, and how to accept the mass modification.",
    datePublished: "2026-11-17",
    dateModified: "2026-11-17",
    readingMinutes: 14,
    tags: ["GSA MAS", "Federal Contracts", "Policy News", "GSA"],
    faqs: [
      {
        question: "What is the deadline to accept the MAS Refresh 34 mass modification?",
        answer:
          "Check your Refresh 34 mass-modification notice for your acceptance deadline. GSA generally requires acceptance within 90 days of receipt; do not calculate your contract's deadline solely from the solicitation publication date. The solicitation refresh was issued November 12, 2026, so a modification issued that day would compute to February 10, 2027 — but that is an example, not your deadline. Your own Mass Mod Portal notice is the controlling document for your contract.",
      },
      {
        question: "What happens if I do not accept the mass modification?",
        answer:
          "Under clause 552.238-191(h), failure to accept a mass modification by the acceptance date designated by the FSS Contracting Officer may result in your pricing and catalog data being temporarily removed, or your contract being cancelled. The word is may — it is a discretionary remedy, not automatic termination the day after the deadline. An unsigned modification also rolls into the next mass modification rather than disappearing.",
      },
      {
        question: "Does Refresh 34 really remove the 20-year limit on MAS contracts?",
        answer:
          "Yes. The revised clause 552.238-116 lets GSA extend the term of an FSS contract for up to 5 years at a time, with no limit on the number of times the option may be exercised, on 30 days' written notice. The old clause allowed three 5-year options after the base period — a 20-year maximum — after which a contractor had to win a new contract to stay on the Schedule. The new clause applies to the FSS contract itself, not to orders or BPAs placed against it.",
      },
      {
        question: "Does the new AI clause apply to my contract?",
        answer:
          "Only if a two-part test is met: in performance of the order, BPA, or contract, the Government is procuring a system where LLM functionality is a material feature, and Government Data will be submitted directly to or produced by the LLM. If LLM use is limited to your internal business systems, or the LLM feature is incidental to the commercial product being procured, the clause imposes no obligation unless the contracting officer says otherwise.",
      },
      {
        question: "Do I have to certify my products as domestic end products?",
        answer:
          "No. Clause 552.238-130 is voluntary — you may certify listed products as FSS domestic end products, but nothing requires it. Treat a certification as a serious step, not a marketing badge: it is a material representation of fact, and a knowingly false certification can bring remedies under the False Claims Act. OMB clearance for the information collection is still pending, and until it arrives GSA will not enforce the clause or share the data, so no one may rely on a certification or its absence. Accepting the mass modification does not certify anything by itself.",
      },
      {
        question: "What changed for SIN 561210FAC and SIN 54151HACS?",
        answer:
          "Under SIN 561210FAC (Facilities Support Services), the HVAC Maintenance subgroup is removed — HVAC maintenance is no longer a standalone offering, and GSA will not award MAS contracts to offerors only offering services such as janitorial, plumbing, electrical, or HVAC maintenance that complete facilities maintenance contractors can perform. Under SIN 54151HACS (Highly Adaptive Cybersecurity Services), the voluntary Incident Response subgroup is phased out at the end of fiscal year 2027, September 30, 2027; contractors in that subgroup who do not hold the Incident Handling and Event Management subgroup may evaluate eligibility and request placement in it.",
      },
      {
        question: "When do the Refresh 34 changes take effect for orders?",
        answer:
          "The refresh's changes apply to all new task and delivery orders issued after the modification's effective date, including BPA calls under existing BPAs. Orders issued before the effective date remain governed by the terms and conditions in effect at the time of award. The issued SF30 does not print a single calendar effective date for the mass modification; the nearest primary dates are the GSAR Part 538 deviation effective November 30, 2026, and the GSAR Part 552 effective date of October 19, 2026.",
      },
      {
        question: "How do I accept the mass modification?",
        answer:
          "Through the Mass Mod Portal at mcm.fas.gsa.gov. Your authorized negotiator logs in with a FAS ID and multi-factor authentication, reviews the modification, and signs it electronically. Do not use eOffer/eMod for this — that system is for contractor-initiated modifications, such as adding a SIN or changing prices. The modification must be accepted no later than 90 days after issuance, and GSA's guidance frames the clock as 90 days from receipt — check your own notice for the date that applies to your contract.",
      },
    ],
  },
  {
    slug: "sewip-contract",
    title: "Navy SEWIP Contract 2026: $7.13B Award, 28 Firms, and What It Means for Vendors",
    excerpt:
      "The Navy awarded 28 firms a combined $7,125,820,000 multiple-award contract for the SEWIP Family of Systems on November 19, 2026 — a potential 10-year vehicle running through November 2036. The full awardee list, what the ceiling does and does not mean, and how vendors position for task orders.",
    datePublished: "2026-11-21",
    dateModified: "2026-11-21",
    readingMinutes: 10,
    tags: ["SEWIP", "Navy Contracts", "Federal Contracts"],
    faqs: [
      {
        question: "What is SEWIP?",
        answer:
          "SEWIP is the Surface Electronic Warfare Improvement Program, the Navy's program for upgrading the AN/SLQ-32 electronic warfare system on surface ships in blocks. The system performs early detection, signal analysis, threat warning, and protection from anti-ship missiles on Navy, Coast Guard, and allied ships. Block 2 improved electronic support; Block 3 adds an electronic attack capability, designated AN/SLQ-32(V)7.",
      },
      {
        question: "Who won the SEWIP contract?",
        answer:
          "28 firms won spots on the multiple-award contract, announced November 19, 2026. They range from the large primes — Lockheed Martin, Northrop Grumman, Raytheon, Leidos, BAE Systems, CACI, HII Mission Technologies, Amentum, ManTech, and both General Dynamics businesses — to smaller specialists such as Aeronix, Distributed Spectrum, Simventions, and PCI Aviation. 11 of the 28 are small businesses. The full list, with contract numbers, is in the table above.",
      },
      {
        question: "How much is the SEWIP contract really worth?",
        answer:
          "$7,125,820,000 is the combined ceiling — the maximum value of all task orders that can be placed under the vehicle — not money spent or obligated. The announcement obligates no funds at award and gives no per-firm allocation. Each awardee's actual revenue depends on the task orders it wins over the life of the contract.",
      },
      {
        question: "When does work under the SEWIP contract run through?",
        answer:
          "If all options are exercised, work will continue through November 2036. The announcement does not state an ordering period, a start date, or the option structure, so no more precise schedule can be published from the award notice.",
      },
      {
        question: "Was the SEWIP contract a small-business set-aside?",
        answer:
          "No. The solicitation carried no set-aside and was competed full and open through SAM.gov and the PIEE Solicitation Module, drawing 31 offers. 11 of the 28 awardees are small businesses that won in open competition.",
      },
      {
        question: "How can a firm that is not on the vehicle participate?",
        answer:
          "Through subcontracting or teaming with one of the 28 awardees. That is general practice for multiple-award vehicles — the Navy did not state a subcontracting route for this vehicle in the announcement. Firms should approach awardees whose work shares match their capability, and watch SAM.gov and FPDS for the first task orders to see which teams are winning.",
      },
      {
        question: "What is SEWIP Block 3?",
        answer:
          "Block 3 is the electronic attack increment of SEWIP, designated AN/SLQ-32(V)7. It adds an active electronic attack capability — using radio-frequency energy to jam or deceive threats — to the passive detection capability of the earlier blocks. Northrop Grumman is the Block 3 prime. The first Block 3 system was installed on the destroyer USS Pinckney (DDG-91) in 2023, and in March 2026 the Navy ordered up to nine additional Block 3 systems, including the first shipset for an aircraft carrier.",
      },
      {
        question: "What is the Air Force propulsion award announced the next day?",
        answer:
          "On November 20, 2026, the Air Force awarded a cumulative maximum ceiling of $16,100,000,000 in indefinite-delivery/indefinite-quantity contracts for advanced propulsion enterprise work, running through November 2041. Breaking Defense reported 58 vendors; the published Department of War text names 57 firms. Each awardee received $1,000 at award — $58,000 in fiscal 2027 research, development, test and evaluation funds obligated in total.",
      },
      {
        question: "Where do I watch for SEWIP task orders?",
        answer:
          "On SAM.gov and FPDS. Task orders under the vehicle will appear as award notices against the individual contract numbers (N6175027D1401 through N6175027D1428) or the parent solicitation N00024-26-R-5504. The first task orders will show which firms are actually winning work and what the Navy is buying first.",
      },
    ],
  },
  {
    slug: "how-to-get-on-oasis-plus",
    title: "How to Get on OASIS+ (2026): A Small Business Guide to GSA's Continuously Open Contract",
    excerpt:
      "OASIS+ reopened on January 12, 2026 with 13 domains and no proposal deadline. This guide covers the six solicitations, the 36-point self-score, the five-project rule, and how small firms get on GSA's professional-services vehicle — with the $5.24B Amentum award as proof the vehicle pays.",
    datePublished: "2026-12-08",
    dateModified: "2026-12-08",
    readingMinutes: 11,
    tags: ["OASIS+", "GSA", "Small Business Contracting"],
    faqs: [
      {
        question: "What is OASIS+?",
        answer: "OASIS+ — One Acquisition Solution for Integrated Services Plus — is the General Services Administration's governmentwide multiple-award contract for non-IT professional services. It is a family of six indefinite-delivery, indefinite-quantity (IDIQ) contracts, five reserved for small businesses and one unrestricted, organized into 13 service domains. Agencies order services through task orders competed among the contract holders in the relevant domain.",
      },
      {
        question: "How do I get on OASIS+?",
        answer: "In four moves: first, register your business on SAM.gov and keep the registration active. Second, self-score your firm against Attachment J.P-1, the Domain Qualifications Matrix and Scorecards, for each domain you want. Third, assemble up to five Qualifying Projects per domain with the documentation the solicitation requires. Fourth, register and submit your offer through the OASIS+ Symphony Portal at oasis.app.cloud.gov. There is no proposal deadline — the solicitations have been continuously open since January 12, 2026.",
      },
      {
        question: "What score do I need to get on OASIS+?",
        answer: "Small business and socioeconomic contracts require 36 out of 50 credits per domain. Unrestricted requires 42 out of 50, and 45 out of 50 for the Enterprise Solutions domain. The score comes from your Qualifying Projects, federal experience, business systems and certifications, as set out in Attachment J.P-1. GSA recommends doing the self-scoring exercise before you submit anything.",
      },
      {
        question: "Is OASIS+ still open? Is there a deadline?",
        answer: "Yes, it is open, and there is no proposal deadline. GSA reopened all six solicitations on January 12, 2026 under Amendment 0008 (Amendment 0009, issued July 7, 2026, is the current amendment) and intends to keep them continuously open for rolling admissions. SAM.gov shows a January 11, 2027 date on the notice, but that is the notice's administrative date, not a submission deadline — the solicitation text states there is no fixed timeline for award, and that GSA will give public notice before closing any domain or solicitation.",
      },
      {
        question: "What are the 13 OASIS+ domains?",
        answer: "Management and Advisory, Technical and Engineering, Research and Development, Intelligence Services, Enterprise Solutions, Environmental, Facilities, Logistics, Business Administration, Financial Services, Human Capital, Marketing and Public Relations, and Social Services. The last five were added in Phase II. Enterprise Solutions exists only on the Unrestricted contract, so the small business families carry 12 domains.",
      },
      {
        question: "What is a Qualifying Project (QP)?",
        answer: "A Qualifying Project is a past project you submit as proof you can do the work in a domain — a single contract, task order, blanket purchase agreement call, basic ordering agreement order, Other Transaction award, or a collection of task orders. It must be for services, meet the minimum average annual value for that domain, be ongoing with at least six months of performance or completed within the window the solicitation defines, and carry no record of negative past performance. You may submit up to five distinct QPs per domain.",
      },
      {
        question: "How much past work do I need to qualify?",
        answer: "It depends on the domain: each domain sets its own minimum average annual value for Qualifying Projects in Attachment J.P-1 — GSA's guide uses at least $500,000 average annual value for relevant work in the Technical and Engineering domain as the example. Federal Experience Projects, which are optional and add credits, need a minimum average annual value of $250,000. Projects submitted in a protege's name need only meet 50% of the minimum average annual value for QPs, or $125,000 for FEPs.",
      },
      {
        question: "Can a small business really win OASIS+ task orders?",
        answer: "Yes — that is what the five small business families are for. In those families you compete only against other small firms: the $5.24 billion Amentum ICBM task order was awarded under OASIS+, but Amentum is a large business in the unrestricted space. Small firms win by getting on the right family first, then competing for task orders inside their domains. Admission alone wins nothing; each task order is its own competition.",
      },
      {
        question: "Does it cost anything to get on OASIS+?",
        answer: "GSA charges no fee to submit a proposal, and SAM.gov registration is free. The real cost is your own time: gathering project records, documenting relevance, and preparing the submission. Anyone charging you a fee just to register on SAM.gov is selling you a service you can do yourself for free — the same warning applies here as with every federal program on this site.",
      },
      {
        question: "What happens after I get on OASIS+?",
        answer: "You become eligible to compete for task orders in the domains you hold, and only in those domains — so choose domains you can actually evidence. Keep your SAM.gov registration active, watch for task order solicitations in your domains, and remember that existing holders can add domains when eligible. If GSA decides to close a domain or solicitation, it must give public notice first.",
      },
    ],
  },
  {
    slug: "continuing-resolution-2026",
    title: "Continuing Resolution 2026: What the March 19, 2027 Extension Means for Federal Contractors",
    excerpt:
      "Congress passed the continuing resolution funding the government through March 19, 2027 — House 344–74, Senate 82–14 — averting a December 12 shutdown. This guide explains what the CR means for federal contractors: which work keeps getting paid, which awards slip, and how options work under a stopgap.",
    datePublished: "2026-12-09",
    dateModified: "2026-12-12",
    readingMinutes: 20,
    tags: ["Continuing Resolution", "Government Shutdown", "Federal Contracts", "Golden Dome"],
    faqs: [
      {
        question: "What is a continuing resolution?",
        answer: "A continuing resolution, or CR, is a temporary funding law Congress passes when it has not finished the regular appropriations bills by the start of the fiscal year. Instead of setting new funding levels account by account, a CR generally lets agencies keep doing what they did last year, at last year's rate, under last year's terms, until a stated date. The December 2026 CR would fund the government at fiscal year 2026 levels through March 19, 2027.",
      },
      {
        question: "How long does the December 2026 continuing resolution last?",
        answer: "Through March 19, 2027, if it becomes law. The CR amends the current funding law, P.L. 119-103, by replacing its December 11, 2026 expiration date with March 19, 2027. Funding for any agency ends sooner if Congress enacts that agency's full-year fiscal year 2027 appropriations bill first — which is already the plan for Military Construction and Veterans Affairs and for the Legislative Branch, both of which get full-year bills in the same package.",
      },
      {
        question: "What happens if Congress does nothing by December 11, 2026?",
        answer: "A lapse in appropriations begins on December 12, 2026 — a government shutdown. Under the Antideficiency Act, agencies must stop work that is not already funded or legally excepted. The last lapse, October 1 to November 12, 2025, ran 43 calendar days, the longest in U.S. history. Funded contract work generally continues during a lapse, but new awards, new task orders, option exercises, and incremental funding generally stop until money is restored.",
      },
      {
        question: "Will my contract still get paid under a continuing resolution?",
        answer: "If the money was already obligated on your contract, yes — those funds generally remain available and you are expected to keep performing. A CR does not cancel existing contracts. What changes is the flow of new money: agencies get their funding in smaller slices at last year's rate, so new awards slow down, option years may be exercised for shorter periods, and incrementally funded work can hit its funding ceiling sooner. Check how much of your contract is funded and through what date.",
      },
      {
        question: "Can the government award new contracts during a CR?",
        answer: "Almost never for genuinely new work. The current funding law bars agencies from starting any project or activity that was not funded in fiscal year 2026, and the Defense Department specifically may not start new production, raise production rates above fiscal year 2026 levels, or begin multi-year procurements. The exception is an anomaly — a provision in the CR itself that authorizes a specific new start or a higher rate, such as the missile and shipbuilding anomalies in this bill.",
      },
      {
        question: "What happens to my option year under a CR?",
        answer: "An option can only be exercised after the contracting officer determines that funds are available (FAR 17.207). Under a CR, the money for your option year may arrive late or in a smaller slice, so the option may be exercised late, for a shorter period, or not at all until full-year funding arrives. If your option date falls between December 12, 2026 and March 19, 2027, ask your contracting officer now whether the agency can exercise it before the CR expires — do not assume it will happen on schedule.",
      },
      {
        question: "What is a CR anomaly, and which ones are in this bill?",
        answer: "An anomaly is an exception written into the CR that lets an agency spend differently from last year's rate — usually to keep a production line alive or avoid contract renegotiation. This CR's defense anomalies include up to $1.171 billion for LRASM missile procurement, $967 million for JASSM-ER, $568 million for the Army's Maven Smart System, $2 billion for Pentagon cybersecurity and artificial intelligence, $300 million for classified Air Force activities, and about $22 billion in additional Navy shipbuilding funds, including an extra Virginia-class submarine.",
      },
      {
        question: "What does the CR mean for military construction and VA contractors?",
        answer: "Good news, relatively speaking: Military Construction and Veterans Affairs get a full-year fiscal year 2027 bill in the same package, not a CR. It provides $28.6 billion for military construction and family housing (over $8.8 billion above the fiscal year 2026 level) and $144.2 billion in discretionary funding for the Department of Veterans Affairs, including $123.4 billion for veterans' medical care. Construction and VA work funded by this bill is not hostage to the March 19 deadline.",
      },
      {
        question: "What is the Senate doing — is there a competing funding bill?",
        answer: "Yes. Senate leaders are pursuing a larger package that would carry the fiscal year 2027 defense authorization bill, a farm bill, and a reauthorization of FISA Section 702 foreign surveillance authority, along with funding. Its first procedural vote was postponed on Monday, December 7, and any Senate bill needs 60 votes to clear a filibuster. The House and Senate tracks have not been reconciled, and the House bill is designed so the Senate can keep working on its package while the government stays open.",
      },
      {
        question: "What should my firm do this week?",
        answer: "Audit obligated funding and dates, flag every option, renewal, and task order dated between December 12, 2026 and March 19, 2027, and ask your contracting officer about each one in writing before the December 11 deadline. The full five-step checklist is in the 'What to do this week' section above.",
      },
    ],
  },
];

export function getBlogPost(slug: string): BlogPostMeta | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getAllBlogSlugs(): string[] {
  return blogPosts.map((p) => p.slug);
}

// Related articles: score every other post by shared tags (case-insensitive),
// tiebreak by most recent datePublished. Always returns exactly `count`
// posts (fills with the most recent others when fewer than `count` share a
// tag). Never returns the current post itself.
export function getRelatedPosts(slug: string, count = 3): BlogPostMeta[] {
  const current = getBlogPost(slug);
  const currentTags = new Set(
    (current?.tags ?? []).map((t) => t.toLowerCase())
  );
  const scored = blogPosts
    .filter((p) => p.slug !== slug)
    .map((p) => ({
      post: p,
      shared: p.tags.filter((t) => currentTags.has(t.toLowerCase())).length,
    }));
  scored.sort((a, b) => {
    if (b.shared !== a.shared) return b.shared - a.shared;
    return b.post.datePublished.localeCompare(a.post.datePublished);
  });
  return scored.slice(0, count).map((s) => s.post);
}

export interface AuthorInfo {
  name: string;
  slug: string;
  role: string;
  image: string;
  path: string;
  bioShort: string;
  bioLong: string[];
  sameAs: string[];
}

export const AUTHOR: AuthorInfo = {
  name: "Muhammad Talha",
  slug: "muhammad-talha",
  role: "Founder, HireSkys",
  image: "/muhammad-talha.jpg",
  path: "/author/muhammad-talha",
  bioShort:
    "Founder of HireSkys. Muhammad Talha built FedTalentUSA on official USAspending.gov federal contract data — so businesses can see who actually wins federal contracts, which agencies buy, and where the work goes.",
  bioLong: [
    "Muhammad Talha is the founder of HireSkys, the remote-jobs platform behind FedTalentUSA. He built FedTalentUSA to turn USAspending.gov's public federal contract records into a searchable ranking anyone can use.",
    "His work focuses on the data behind federal contracting: which companies actually win contracts, how agency, state, and industry splits shape the market, and what the latest complete fiscal year shows. Every guide on this site is written from that contract data and checked against official sources.",
  ],
  sameAs: ["https://www.hireskys.com"],
};
