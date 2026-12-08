// lib/blog/posts/how-to-get-on-oasis-plus.tsx — How to get on OASIS+ (2026).
// Focus keywords: "oasis+" and "how to get on oasis+".
// Gate (user-accepted, Dec 8, 2026): "oasis+" Semrush US 720/mo, KD 15%,
// Informational, CPC $16.88 — below the usual 1,000/mo floor, accepted by
// the user ("720 bhi chle gi traffic achi ha"). "how to get on oasis+"
// returned no Semrush metrics. "oasis plus" 320/mo KD 28%; "gsa oasis+"
// 70/mo KD 8%; "oasis+ domains" 50/mo KD 11%; "oasis+ contract" 40/mo
// KD 26%. No oasis slug exists in lib/blog.ts (checked Dec 8, 2026).
// Accuracy notes (every figure checked against a primary source, Dec 2026):
// - Phase II announced by GSA Dec 4, 2025; Amendment 0008 reopened all
//   six solicitations Jan 12, 2026; Amendment 0009 (July 7, 2026) is the
//   current amendment — it updated the conformed RFPs and provisional
//   attachments (J.P-1, J.P-2, J.P-3) and added EO 14398 / FAR 52.222-90
//   compliance. The OASIS+ Symphony Portal (OSP) opened for registration
//   and offers Jan 12, 2026 (SAM.gov notices).
// - Pending SBA certification (corrected after Gemini review, Dec 8, 2026,
//   verified on SAM.gov Amendment 0009 notices): only WOSB/EDWOSB allows a
//   pending application at submission (shown pending in SBA Small Business
//   Search, certified before award). 8(a), HUBZone and SDVOSB require active
//   SBA certification on the offer date.
// - Gemini re-grade Dec 8: A (was B+). Final fixes: SAM.gov source URLs
//   swapped to Amendment 0009 notices VERIFIED live on SAM.gov Dec 8 —
//   Total Small Business 054681f0d55040c0836c86223bf83c33 (Amendment 0009,
//   Jul 7, 2026); Unrestricted 5128f3563e0d469eb68c12029962ad0b (Amendment
//   0009, Jul 7, 2026). Gemini's other Unrestricted candidate URL
//   (92a50793605b49ab9bfdd446a3cd0818) could NOT be fetched, so it was NOT
//   used. May 12, 2026 first Phase II awards benchmark added — verified
//   in both SAM.gov notices (first apparent awardee notifications, formal
//   awards/NTPs planned on or about May 22, 2026).
// - Six solicitations: 47QRCA23R0001 Total Small Business, 0002 8(a),
//   0003 HUBZone, 0004 SDVOSB, 0005 WOSB, 0006 Unrestricted (SAM.gov).
// - 13 domains per GSA's Dec 4, 2025 release and contract Section C.2:
//   Management and Advisory, Technical and Engineering, Research and
//   Development, Intelligence Services, Enterprise Solutions (Unrestricted
//   only), Environmental, Facilities, Logistics, Business Administration,
//   Financial Services, Human Capital, Marketing and Public Relations,
//   Social Services. Small business families carry 12 domains.
// - Thresholds (GSA seller guide + Attachment J.P-1): SB/socioeconomic
//   36 of 50; Unrestricted 42 of 50; Enterprise Solutions 45 of 50.
// - Qualifying Projects: max five distinct QPs per Domain; minimum
//   average annual value per J.P-1 (GSA guide gives >=$500K for Technical
//   and Engineering relevant work as the example); protege QPs at 50% of
//   the minimum AAV; FEP minimum AAV $250K ($125K protege); QPs ongoing
//   with >=6 months performance or completed within five years before
//   June 15, 2023; no negative past performance (average below 3.0 on a
//   5-point scale). All per GSA's "Do I qualify" seller guide.
// - Amentum award (war.gov, Contracts for Nov. 30, 2026): maximum
//   $5,244,267,203 OASIS+ cost-plus-fixed-fee task order, ICBM
//   Development, Operations, and Sustainment Systems Engineering and
//   Integration; Hill AFB, Utah; through June 1, 2035; competitive,
//   two offers; about $16.6 million obligated at award (FA8207-27-F-B003).
//   The $5.24B is a maximum task-order value (ceiling), not money paid.
// - OASIS+ vehicle-wide task-order totals (a secondary source claims 552
//   task orders and $2.12B obligated) could NOT be verified on a primary
//   source (GSA D2D portal is a generic landing page; USAspending keyword
//   search returns unrelated "OASIS" companies). They are OMITTED from
//   this guide by design — see the note in the "proof" section.
// - SAM.gov lists Jan 11, 2027 as the offers-due date on the notice, but
//   the solicitation text states the solicitations are continuously open
//   with rolling admissions and no fixed award timeline; the notice itself
//   says the solicitation governs in a conflict. Do not present Jan 11,
//   2027 as a submission deadline.
// - Do not confuse OASIS+ with legacy OASIS: separate contract, separate
//   solicitation and scoring. Check current status in the OSP.
// Registry metadata (for lib/blog.ts at push time):
// slug "how-to-get-on-oasis-plus"; title "How to Get on OASIS+ (2026):
// A Small Business Guide to GSA's Continuously Open Contract";
// date 2026-12-08; readingMinutes 11;
// (body prose ~2,700 words; 11 min at a normal reading pace. Full
// visible text including tables, FAQs, and sources is ~3,500 words.)
// excerpt "OASIS+ reopened on January 12, 2026 with 13 domains and no
// proposal deadline. This guide covers the six solicitations, the 36-point
// self-score, the five-project rule, and how small firms get on GSA's
// professional-services vehicle — with the $5.24B Amentum award as proof
// the vehicle pays."
// Push-time wiring: add to app/blog/[slug]/page.tsx:
// import HowToGetOnOasisPlusContent from
// "@/lib/blog/posts/how-to-get-on-oasis-plus"; and
// "how-to-get-on-oasis-plus": HowToGetOnOasisPlusContent in COMPONENTS.
// Also add the registry entry to lib/blog.ts (same FAQs as below).
import Link from "next/link";

function Table({
  head,
  rows,
}: {
  head: string[];
  rows: React.ReactNode[][];
}) {
  return (
    <div className="mt-6 overflow-x-auto rounded-lg border border-slate-200">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="bg-slate-50">
            {head.map((h) => (
              <th key={h} className="px-4 py-3 font-semibold text-slate-900">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-t border-slate-200">
              {row.map((cell, j) => (
                <td key={j} className="px-4 py-3 text-slate-700">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const FAQS: { q: string; a: string }[] = [
  {
    q: "What is OASIS+?",
    a: "OASIS+ — One Acquisition Solution for Integrated Services Plus — is the General Services Administration's governmentwide multiple-award contract for non-IT professional services. It is a family of six indefinite-delivery, indefinite-quantity (IDIQ) contracts, five reserved for small businesses and one unrestricted, organized into 13 service domains. Agencies order services through task orders competed among the contract holders in the relevant domain.",
  },
  {
    q: "How do I get on OASIS+?",
    a: "In four moves: first, register your business on SAM.gov and keep the registration active. Second, self-score your firm against Attachment J.P-1, the Domain Qualifications Matrix and Scorecards, for each domain you want. Third, assemble up to five Qualifying Projects per domain with the documentation the solicitation requires. Fourth, register and submit your offer through the OASIS+ Symphony Portal at oasis.app.cloud.gov. There is no proposal deadline — the solicitations have been continuously open since January 12, 2026.",
  },
  {
    q: "What score do I need to get on OASIS+?",
    a: "Small business and socioeconomic contracts require 36 out of 50 credits per domain. Unrestricted requires 42 out of 50, and 45 out of 50 for the Enterprise Solutions domain. The score comes from your Qualifying Projects, federal experience, business systems and certifications, as set out in Attachment J.P-1. GSA recommends doing the self-scoring exercise before you submit anything.",
  },
  {
    q: "Is OASIS+ still open? Is there a deadline?",
    a: "Yes, it is open, and there is no proposal deadline. GSA reopened all six solicitations on January 12, 2026 under Amendment 0008 (Amendment 0009, issued July 7, 2026, is the current amendment) and intends to keep them continuously open for rolling admissions. SAM.gov shows a January 11, 2027 date on the notice, but that is the notice's administrative date, not a submission deadline — the solicitation text states there is no fixed timeline for award, and that GSA will give public notice before closing any domain or solicitation.",
  },
  {
    q: "What are the 13 OASIS+ domains?",
    a: "Management and Advisory, Technical and Engineering, Research and Development, Intelligence Services, Enterprise Solutions, Environmental, Facilities, Logistics, Business Administration, Financial Services, Human Capital, Marketing and Public Relations, and Social Services. The last five were added in Phase II. Enterprise Solutions exists only on the Unrestricted contract, so the small business families carry 12 domains.",
  },
  {
    q: "What is a Qualifying Project (QP)?",
    a: "A Qualifying Project is a past project you submit as proof you can do the work in a domain — a single contract, task order, blanket purchase agreement call, basic ordering agreement order, Other Transaction award, or a collection of task orders. It must be for services, meet the minimum average annual value for that domain, be ongoing with at least six months of performance or completed within the window the solicitation defines, and carry no record of negative past performance. You may submit up to five distinct QPs per domain.",
  },
  {
    q: "How much past work do I need to qualify?",
    a: "It depends on the domain: each domain sets its own minimum average annual value for Qualifying Projects in Attachment J.P-1 — GSA's guide uses at least $500,000 average annual value for relevant work in the Technical and Engineering domain as the example. Federal Experience Projects, which are optional and add credits, need a minimum average annual value of $250,000. Projects submitted in a protege's name need only meet 50% of the minimum average annual value for QPs, or $125,000 for FEPs.",
  },
  {
    q: "Can a small business really win OASIS+ task orders?",
    a: "Yes — that is what the five small business families are for. In those families you compete only against other small firms: the $5.24 billion Amentum ICBM task order was awarded under OASIS+, but Amentum is a large business in the unrestricted space. Small firms win by getting on the right family first, then competing for task orders inside their domains. Admission alone wins nothing; each task order is its own competition.",
  },
  {
    q: "Does it cost anything to get on OASIS+?",
    a: "GSA charges no fee to submit a proposal, and SAM.gov registration is free. The real cost is your own time: gathering project records, documenting relevance, and preparing the submission. Anyone charging you a fee just to register on SAM.gov is selling you a service you can do yourself for free — the same warning applies here as with every federal program on this site.",
  },
  {
    q: "What happens after I get on OASIS+?",
    a: "You become eligible to compete for task orders in the domains you hold, and only in those domains — so choose domains you can actually evidence. Keep your SAM.gov registration active, watch for task order solicitations in your domains, and remember that existing holders can add domains when eligible. If GSA decides to close a domain or solicitation, it must give public notice first.",
  },
];

export default function HowToGetOnOasisPlusContent() {
  return (
    <div>
      <p className="mt-6 text-lg leading-relaxed text-slate-700">
        OASIS+ is the federal government&apos;s main doorway for buying
        professional services — and since January 12, 2026, that doorway
        has no closing date. GSA reopened all six OASIS+ solicitations for
        continuous on-ramping, added five new service domains, and now
        evaluates proposals as they arrive instead of in a single
        high-stakes window. For a small business, that changes the
        calculation completely: the question is no longer whether you can
        catch the next opening, but whether your past work scores high
        enough. This guide walks through how to get on OASIS+ —
        the six solicitations, the 13 domains, the 36-point self-score,
        and the five-project rule — with every figure checked against
        GSA and SAM.gov.
      </p>

      <div className="mt-8 rounded-lg border border-slate-200 bg-slate-50 px-5 py-4">
        <p className="font-semibold text-slate-900">At a glance</p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-slate-700">
          <li>
            <strong>What it is:</strong> OASIS+ (One Acquisition Solution
            for Integrated Services Plus), GSA&apos;s governmentwide
            multiple-award IDIQ for non-IT professional services.
          </li>
          <li>
            <strong>Status:</strong> continuously open since January 12,
            2026 (Amendment 0008; Amendment 0009 of July 2026 is current). No proposal deadline; rolling
            admissions, evaluated in the order received.
          </li>
          <li>
            <strong>Structure:</strong> six solicitations (five small
            business families plus Unrestricted) across 13 domains.
            Small business families carry 12 — Enterprise Solutions is
            Unrestricted only.
          </li>
          <li>
            <strong>The bar:</strong> 36 of 50 credits per domain for
            small business and socioeconomic contracts; 42 of 50 for
            Unrestricted; 45 of 50 for Enterprise Solutions.
          </li>
          <li>
            <strong>The proof:</strong> up to five Qualifying Projects
            per domain, scored through Attachment J.P-1. Self-score
            before you submit — GSA recommends it as the first step.
          </li>
          <li>
            <strong>Where to file:</strong> the OASIS+ Symphony Portal
            (OSP) at oasis.app.cloud.gov. SAM.gov registration must be
            active first.
          </li>
        </ul>
      </div>

      <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <p className="text-xs font-bold uppercase tracking-wide text-blue-700">Step 1</p>
          <p className="mt-1 font-bold text-slate-900">Pick your families</p>
          <p className="mt-1 text-sm text-slate-600">Total SB, 8(a), HUBZone, SDVOSB, WOSB or Unrestricted</p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <p className="text-xs font-bold uppercase tracking-wide text-blue-700">Step 2</p>
          <p className="mt-1 font-bold text-slate-900">Self-score</p>
          <p className="mt-1 text-sm text-slate-600">Score your firm against Attachment J.P-1 per domain</p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <p className="text-xs font-bold uppercase tracking-wide text-blue-700">Step 3</p>
          <p className="mt-1 font-bold text-slate-900">Gather projects</p>
          <p className="mt-1 text-sm text-slate-600">Up to five Qualifying Projects per domain, documented</p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <p className="text-xs font-bold uppercase tracking-wide text-blue-700">Step 4</p>
          <p className="mt-1 font-bold text-slate-900">Submit in the OSP</p>
          <p className="mt-1 text-sm text-slate-600">Register and file through the Symphony Portal</p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <p className="text-xs font-bold uppercase tracking-wide text-blue-700">Step 5</p>
          <p className="mt-1 font-bold text-slate-900">Compete for orders</p>
          <p className="mt-1 text-sm text-slate-600">Bid task orders inside the domains you hold</p>
        </div>
      </div>
      <p className="mt-3 text-center text-sm text-slate-600">
        There is no deadline to beat — but there is a score to clear, and
        a weak submission now costs you the months a stronger one would
        have used.
      </p>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        What OASIS+ is — and what changed in Phase II
      </h2>
      <p className="mt-4 leading-relaxed text-slate-700">
        OASIS+ is a family of six governmentwide indefinite-delivery,
        indefinite-quantity (IDIQ) contracts run by GSA&apos;s Federal
        Acquisition Service. Agencies across the government use it to buy
        professional services — management consulting, engineering,
        research, logistics, facilities work — without running a full
        competition of their own each time. Once a firm holds an OASIS+
        contract, it competes for task orders inside the domains it holds,
        against only the other holders there.
      </p>
      <p className="mt-4 leading-relaxed text-slate-700">
        Phase II is the expansion GSA announced on December 4, 2025. It
        did two things that matter to a small firm. First, it added five
        new service domains — Business Administration, Financial Services,
        Human Capital, Marketing and Public Relations, and Social Services
        — taking the vehicle from 8 domains to 13. Second, it moved all
        six solicitations to a continuously open model: Amendment 0008,
        posted January 12, 2026, reopened the solicitations for rolling
        admissions (Amendment 0009, issued July 7, 2026, is the current
        amendment), and the OASIS+ Symphony Portal opened for
        registration and submissions the same day. GSA evaluates proposals
        as they arrive, subject to the volume received and the resources
        available, and says it will give public notice before closing any
        domain or solicitation.
      </p>
      <p className="mt-4 leading-relaxed text-slate-700">
        One distinction to keep straight: OASIS+ is a separate contract
        from the legacy OASIS and OASIS Small Business vehicles, with its
        own solicitation, its own domains and its own scoring. Do not
        assume work done under an older vehicle carries over. Check your
        current standing in the OSP and in the solicitation posted on
        SAM.gov — which the notice itself states is the official source
        for this procurement, and which governs if anything else
        conflicts.
      </p>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        The 13 OASIS+ domains: pick where your work actually fits
      </h2>
      <p className="mt-4 leading-relaxed text-slate-700">
        A domain is a functional grouping of related services, built from
        specific NAICS codes. Task orders are competed inside one domain,
        so the domain you hold decides which competitions you can even
        enter. The eight original domains cover the core professional
        services; the five Phase II domains extend the vehicle into work
        that used to sit on separate contracts. Enterprise Solutions is
        the exception: it covers large-dollar, wide-reaching, highly
        complex requirements, and it exists only on the Unrestricted
        contract — so a small business family offers 12 domains, not 13.
      </p>
      <Table
        head={["Domain", "Phase", "What it covers"]}
        rows={[
          [
            "Management and Advisory",
            "Phase I",
            "Management and consulting services: acquisition and grants support, program management, organizational development.",
          ],
          [
            "Technical and Engineering",
            "Phase I",
            "Engineering and technical professional services, including systems engineering and scientific support.",
          ],
          [
            "Research and Development",
            "Phase I",
            "Basic and applied research and experimental development.",
          ],
          [
            "Intelligence Services",
            "Phase I",
            "Intelligence analysis and mission support, including C4ISR-related services.",
          ],
          [
            "Environmental",
            "Phase I",
            "Multidisciplinary environmental work: compliance, remediation, sustainability.",
          ],
          [
            "Facilities",
            "Phase I",
            "Building and real property operations, maintenance and related services.",
          ],
          [
            "Logistics",
            "Phase I",
            "Movement of supplies, equipment and people; supply chain and distribution support.",
          ],
          [
            "Enterprise Solutions",
            "Phase I — Unrestricted only",
            "Large-dollar, wide-reaching, highly complex requirements spanning disciplines and locations.",
          ],
          [
            "Business Administration",
            "Phase II — new",
            "Administrative management and organizational operations support.",
          ],
          [
            "Financial Services",
            "Phase II — new",
            "Financial management, accounting, budget and fiscal advisory services.",
          ],
          [
            "Human Capital",
            "Phase II — new",
            "Workforce, staffing and human-capital support services.",
          ],
          [
            "Marketing and Public Relations",
            "Phase II — new",
            "Marketing, communications and public relations services.",
          ],
          [
            "Social Services",
            "Phase II — new",
            "Social-services program support.",
          ],
        ]}
      />
      <p className="mt-4 leading-relaxed text-slate-700">
        Choose domains by evidence, not ambition. Each domain you propose
        needs its own qualifying projects, and each project must be
        relevant to that domain&apos;s scope as defined in Section C.2 of
        the solicitation. A firm with deep logistics work and one
        unrelated marketing contract should propose Logistics — relevance
        is where most of the points live. You may submit a single proposal
        for multiple domains under one solicitation, and existing holders
        can compete for additional domains when eligible — so start with
        the domains you can prove, and add more later.
      </p>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        The six solicitations: which families should you bid?
      </h2>
      <p className="mt-4 leading-relaxed text-slate-700">
        OASIS+ is not one contract. It is six separate IDIQ solicitations,
        and the family you bid decides who you compete against. Five are
        reserved for small businesses; the sixth is open to all. Pick the
        families that match statuses you actually hold — you may submit
        separate proposals to every family you qualify for. For the 8(a),
        HUBZone, and SDVOSB families, GSA requires active SBA
        certification on the day you submit. Only WOSB/EDWOSB allows a
        pending application at submission, provided it shows as pending
        in SBA&apos;s Small Business Search and is certified before award.
      </p>
      <Table
        head={["Family", "Solicitation", "Who can bid", "Score needed"]}
        rows={[
          [
            "Total Small Business",
            "47QRCA23R0001",
            "Any small business concern",
            "36 of 50",
          ],
          [
            "8(a)",
            "47QRCA23R0002",
            "Current SBA 8(a) participants",
            "36 of 50",
          ],
          [
            "HUBZone",
            "47QRCA23R0003",
            "SBA-certified HUBZone firms",
            "36 of 50",
          ],
          [
            "SDVOSB",
            "47QRCA23R0004",
            "SBA-certified service-disabled veteran-owned firms",
            "36 of 50",
          ],
          [
            "WOSB",
            "47QRCA23R0005",
            "SBA-certified women-owned firms",
            "36 of 50",
          ],
          [
            "Unrestricted",
            "47QRCA23R0006",
            "Any business, including small firms",
            "42 of 50 (45 for Enterprise Solutions)",
          ],
        ]}
      />
      <p className="mt-4 leading-relaxed text-slate-700">
        You do not have to choose just one: you may submit separate
        proposals to every family you qualify for, and most certified
        8(a), HUBZone, SDVOSB, and WOSB firms bid both their socioeconomic
        family and Total Small Business. Note that the socioeconomic
        families require at least two QPs per domain from a concern
        holding that certification — and if you earn a socioeconomic
        certification after winning Total Small Business, GSA&apos;s Lateral
        Springboarding process (Attachment J.P-14) lets you add that
        family later. An 8(a) firm with strong logistics projects and weak
        management-advisory work will score better in the 8(a) family on
        Logistics than in the Total Small Business family on Management
        and Advisory — the threshold is the same 36 points either way,
        and the score, not the pool size, decides admission. Small firms
        can also bid Unrestricted, but the bar is higher at 42 points and
        the competition includes the largest primes, so it is rarely the
        right first move. For the sibling programs behind these
        statuses, see our{" "}
        <Link href="/blog/8a-certification" className="text-blue-700 hover:underline">
          8(a) certification guide
        </Link>{" "}
        and our{" "}
        <Link href="/blog/hubzone" className="text-blue-700 hover:underline">
          HUBZone certification guide
        </Link>
        .
      </p>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        The score: how OASIS+ grades you before you bid
      </h2>
      <p className="mt-4 leading-relaxed text-slate-700">
        OASIS+ does not ask for a narrative proposal. It scores you. The
        instrument is Attachment J.P-1, the Domain Qualifications Matrix
        and Scorecards, and GSA recommends performing the self-scoring
        exercise against it before submitting an offer in the OSP. Each
        domain has its own matrix, and each matrix has a qualifying
        threshold: 36 of 50 credits for the small business and
        socioeconomic families, 42 of 50 for Unrestricted, and 45 of 50
        for the Enterprise Solutions domain. You do not submit J.P-1 with
        your proposal — it is the yardstick you measure yourself against
        first.
      </p>
      <p className="mt-4 leading-relaxed text-slate-700">
        Most of the points come from your Qualifying Projects: a single
        contract, task order, blanket purchase agreement call, basic
        ordering agreement order, Other Transaction award, or collection
        of task orders, for services as defined in FAR Part 37. To count,
        each project must meet the minimum average annual value set for
        that domain in J.P-1 — GSA gives at least $500,000 average annual
        value for relevant work in the Technical and Engineering domain as
        the example — and must be ongoing with at least six months of
        performance completed, or completed within five years before June
        15, 2023, with no record of negative past performance (an average
        below 3.0 on a 5-point scale disqualifies it). You may submit a
        maximum of five distinct Qualifying Projects per domain, and a
        project submitted in a protege&apos;s name needs only 50% of the
        minimum average annual value. Relevance is the multiplier: a
        project earns relevance credits only if it fits the domain&apos;s
        scope, proven automatically through its NAICS code or PSC, or
        through standard verification with tagged contract documentation
        and, if needed, a Project Verification Form signed by the cognizant
        contracting officer.
      </p>
      <p className="mt-4 leading-relaxed text-slate-700">
        The remaining points come from Federal Experience Projects and
        from your systems and certifications. Federal Experience Projects
        are optional — prime federal awards, including contracts, grants
        and cooperative agreements in some cases, with a minimum average
        annual value of $250,000 ($125,000 for a protege) — and they add
        credits on top of your Qualifying Projects. Business systems and
        certifications are not mandatory either, but they add credits: an
        adequate accounting system, an approved purchasing system,
        estimating or earned value management systems, a facility
        clearance, forward pricing rate agreements, or certifications
        such as CMMI and ISO 9001, ISO 27001 and ISO 22301. If you claim
        a certification, the certificate alone is not enough — GSA
        requires the name, email, address and point of contact of the
        certifying organization. Contractor teaming arrangements and joint
        ventures are permitted, including mentor-protege joint ventures,
        which is how a small firm can combine its own projects with a
        partner&apos;s systems and scale — but for the socioeconomic
        families, at least two QPs per domain must come from a concern
        holding that certification, so a joint venture cannot carry a
        family on a partner&apos;s projects alone.
      </p>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        How to get on OASIS+: the steps in order
      </h2>
      <p className="mt-4 leading-relaxed text-slate-700">
        Work in this order. The portal will not accept an offer from a
        firm whose SAM.gov registration is not active, so do not start
        the submission before the registration is done.
      </p>
      <ol className="mt-4 list-decimal space-y-3 pl-6 leading-relaxed text-slate-700">
        <li>
          <strong>Register on SAM.gov and get your UEI.</strong>{" "}
          Registration is free and gives you the Unique Entity ID the
          portal requires. Confirm the registration is active, and check
          that your size status is correct for the NAICS codes in the
          domains you want — size is judged against the standard for
          each NAICS, not against a single company-wide figure.
        </li>
        <li>
          <strong>Pick your families and your domains.</strong> Match the
          statuses you hold to the solicitations you qualify for, then pick the
          domains your past work can evidence. Download the current
          solicitation and Attachment J.P-1 from SAM.gov — the notice
          itself warns that the solicitation governs over anything on
          other websites.
        </li>
        <li>
          <strong>Self-score every domain.</strong> Score your firm
          against the J.P-1 matrix for each proposed domain. If you are
          below 36 (or 42 for Unrestricted), fix the gap first: gather a
          stronger project, document relevance properly, or claim a system
          or certification you already hold. Do not submit a
          below-threshold offer hoping for leniency.
        </li>
        <li>
          <strong>Assemble the project file.</strong> For each domain,
          up to five Qualifying Projects with the award document or
          statement of work, the passages that prove relevance tagged,
          and past-performance evidence. Add Federal Experience Projects
          where they add credits, and complete Attachment J.P-9 (the
          Cost/Price Template) with your ceiling labor rates for
          Time-and-Materials and Labor-Hour work. If relevance cannot be shown from the
          contract documents alone, get the Project Verification Form
          signed by the cognizant contracting officer — it needs the
          officer&apos;s direct phone number and email.
        </li>
        <li>
          <strong>Register and submit in the OSP.</strong> Create your
          account in the OASIS+ Symphony Portal at oasis.app.cloud.gov,
          build the offer, and submit. Acknowledge the current amendment
          (Amendment 0009 as of July 2026) in the OSP as part of the
          submission. A signed SF 33 is still required; a separate signed
          SF 30 upload is only needed if your offer was pending from
          before Amendment 0009. There is no fixed timeline for
          award: GSA evaluates in the order received, and the wait varies
          with the volume of proposals (for reference, GSA posted the
          first Phase II rolling awards on May 12, 2026 — four months
          after the January 12 reopening).
        </li>
      </ol>
      <p className="mt-4 leading-relaxed text-slate-700">
        One date that confuses people: SAM.gov lists January 11, 2027 as
        the offers-due date on the solicitation notice. That is the
        notice&apos;s administrative date, not a submission deadline.
        The solicitation text states the solicitations are continuously
        open with rolling admissions and no fixed timeline for award, and
        that GSA will give public notice before closing any domain or
        solicitation. Plan around the score, not around that date.
      </p>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        Proof it pays: the $5.24 billion Amentum task order
      </h2>
      <p className="mt-4 leading-relaxed text-slate-700">
        On November 30, 2026, the Air Force awarded Amentum Services a
        maximum $5,244,267,203 OASIS+ cost-plus-fixed-fee task order for
        the Intercontinental Ballistic Missile Development, Operations,
        and Sustainment Systems Engineering and Integration effort — the
        ICBM work for the Air Force Nuclear Weapons Center and Air Force
        Global Strike Command, performed mainly at Hill Air Force Base in
        Utah, running through June 1, 2035. It was a competitive award:
        two offers were received. Read the number correctly, though: $5.24
        billion is the maximum task-order value — a ceiling, not money
        paid. About $16.6 million was obligated at award, across fiscal
        2025, 2026 and 2027 funds. The ceiling is what the vehicle can
        carry; the obligations are what the work has actually been funded
        for so far.
      </p>
      <p className="mt-4 leading-relaxed text-slate-700">
        The award matters for a small firm for two reasons. First, it
        shows where the largest professional-services work now flows: a
        single OASIS+ task order can carry the engineering for the
        nation&apos;s land-based nuclear deterrent, including the Minuteman
        III and its Sentinel replacement. Second, it shows the competition
        is real but thin — two offers for a $5.24 billion order. In the
        small business families, the field is smaller still, because the
        large primes cannot enter those competitions at all. That is the
        structural advantage OASIS+ gives a small firm: not a guarantee of
        work, but a room where the competitors are firms your own size.
      </p>
      <p className="mt-4 leading-relaxed text-slate-700">
        A note on numbers: some vendor analyses quote vehicle-wide OASIS+
        totals — task-order counts and obligated dollars across all six
        families. Those figures could not be verified against a primary
        source at the time of writing, so this guide does not repeat them.
        Task-order activity is public record — each award appears in the
        daily Department of War contract announcements and, with the usual
        reporting lag, on USAspending — so check the live record for your
        own domain before you bid. For the scale of the market as a whole,
        see our{" "}
        <Link href="/blog/top-federal-contractors" className="text-blue-700 hover:underline">
          FY2025 ranking of the top 1,000 federal contractors
        </Link>
        , and to see who already wins work in your industry, use the{" "}
        <Link
          href="/tools/contractor-finder"
          className="text-blue-700 hover:underline"
        >
          Contractor Finder
        </Link>
        . Amentum&apos;s own record is on its{" "}
        <Link href="/contractors/amentum-holdings-inc" className="text-blue-700 hover:underline">
          contractor page
        </Link>
        .
      </p>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        Five mistakes that sink OASIS+ proposals
      </h2>
      <p className="mt-4 leading-relaxed text-slate-700">
        <strong>Submitting before self-scoring.</strong> A proposal below
        the threshold fails on arithmetic, and the months spent waiting
        for that answer are months a stronger submission could have used.
      </p>
      <p className="mt-4 leading-relaxed text-slate-700">
        <strong>Claiming irrelevant projects.</strong> A project earns
        relevance credits only if it fits the domain&apos;s scope. Five
        strong projects in one domain beat five scattered projects across
        five domains.
      </p>
      <p className="mt-4 leading-relaxed text-slate-700">
        <strong>Under-documenting relevance.</strong> Relevance runs on
        tagged passages in the contract documents, or on a signed Project
        Verification Form. A summary in your own words, without the award
        document or the contracting officer&apos;s signature, is not
        verification.
      </p>
      <p className="mt-4 leading-relaxed text-slate-700">
        <strong>Bidding the wrong family.</strong> A status you do not
        hold does not open that family&apos;s door. Bid the family your
        certification supports on the day you offer.
      </p>
      <p className="mt-4 leading-relaxed text-slate-700">
        <strong>Treating admission as the finish line.</strong> Getting
        on OASIS+ buys eligibility to compete for task orders, not a
        single dollar of work. The firms that earn from the vehicle watch
        for task order solicitations in their domains and bid them — and
        keep their SAM.gov registration active so the portal keeps
        accepting their offers.
      </p>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        Frequently asked questions
      </h2>
      {FAQS.map((f) => (
        <div key={f.q} className="mt-6">
          <p className="font-semibold text-slate-900">{f.q}</p>
          <p className="mt-2 leading-relaxed text-slate-700">{f.a}</p>
        </div>
      ))}

      <h2 className="mt-10 text-2xl font-bold text-slate-900">Sources</h2>
      <ul className="mt-4 list-disc space-y-2 pl-6 text-sm leading-relaxed text-slate-700">
        <li>
          <a
            href="https://www.gsa.gov/about-gsa/newsroom/news-releases/next-phase-of-gsas-oasis-contract-enabling-procurement-consolidation-12042025"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-700 hover:underline"
          >
            GSA: OASIS+ enters Phase II (December 4, 2025)
          </a>{" "}
          — 13 domains, five new, continuously open from January 12,
          2026.
        </li>
        <li>
          <a
            href="https://sam.gov/opp/054681f0d55040c0836c86223bf83c33/view"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-700 hover:underline"
          >
            SAM.gov: OASIS+ Total Small Business solicitation
            47QRCA23R0001 (Amendment 0009)
          </a>{" "}
          — continuously open solicitations, rolling admissions, OSP
          submission, attachments J.P-1 to J.P-14.
        </li>
        <li>
          <a
            href="https://sam.gov/opp/5128f3563e0d469eb68c12029962ad0b/view"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-700 hover:underline"
          >
            SAM.gov: OASIS+ Unrestricted solicitation 47QRCA23R0006
            (Amendment 0009)
          </a>{" "}
          — Unrestricted terms and the same continuous-open structure.
        </li>
        <li>
          <a
            href="https://www.gsa.gov/buy-through-us/products-and-services/professional-services/buy-services/oasis-plus/sellers-guide/do-i-qualify-to-be-an-oasis-vendor"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-700 hover:underline"
          >
            GSA seller guide: Do I qualify to be an OASIS+ vendor?
          </a>{" "}
          — self-scoring, thresholds (36 / 42 / 45), Qualifying Project
          and Federal Experience Project rules, teaming.
        </li>
        <li>
          <a
            href="https://www.gsa.gov/buy-through-us/products-and-services/professional-services/buy-professional-services/oasis-plus/about-oasis-plus/domains-scope-and-labor-categories"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-700 hover:underline"
          >
            GSA: OASIS+ domains, scope and labor categories
          </a>{" "}
          — the 13 domains and their scope; Enterprise Solutions
          Unrestricted only.
        </li>
        <li>
          <a
            href="https://www.war.gov/News/Contracts/Contract/Article/4661220/contracts-for-nov-30-2026/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-700 hover:underline"
          >
            U.S. Department of War: Contracts for Nov. 30, 2026
          </a>{" "}
          — Amentum $5,244,267,203 OASIS+ ICBM task order (FA8207-27-F-B003).
        </li>
        <li>
          <a
            href="https://sam.gov/entity-registration"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-700 hover:underline"
          >
            SAM.gov entity registration
          </a>{" "}
          — registration and Unique Entity ID.
        </li>
      </ul>
      <p className="mt-8 text-sm leading-relaxed text-slate-500">
        This guide is general information about the OASIS+ program as
        of December 8, 2026. It is not legal advice. Solicitation terms,
        thresholds and domain scopes change — check the current
        solicitation on SAM.gov and the GSA OASIS+ pages before filing,
        and treat the solicitation as controlling where any other source
        conflicts with it.
      </p>
    </div>
  );
}
