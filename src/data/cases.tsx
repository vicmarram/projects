import type { ReactNode } from "react";

/*
 * The four UX cases — public phase-1 summary only (NDA): TL;DR, first page and main
 * outcomes. Text is copied word for word from the portfolio (see about-me/context/ux-cases.md).
 */

export interface UxCase {
  /** "01" … "04" */
  number: string;
  company: string;
  title: string;
  summary: string;
  tldr: ReactNode;
  /** the first paragraph is the "lead" (the goal), the rest is context */
  lead: ReactNode;
  intro: ReactNode[];
  outcomes: ReactNode[];
  note?: ReactNode;
}

const MORTGAGE_TLDR =
  "In long, demanding flows where several roles must step in, focusing on the biggest friction points is what makes the flow lighter and helps users complete tasks effectively and efficiently.";

export const uxCases: UxCase[] = [
  {
    number: "01",
    company: "CaixaBank",
    title: "Designing Trust Into A High-Stake Banking Flow",
    summary: "A high-stakes business mortgage journey, redesigned around clarity and confidence.",
    tldr: MORTGAGE_TLDR,
    lead: (
      <>
        <strong>
          We wanted to move the Resolution task of the business mortgage process from the legacy system to the
          bank&apos;s new technology stack and Design System,
        </strong>{" "}
        in order to help every role involved complete the task with confidence.
      </>
    ),
    intro: [
      <>
        <strong>The process was so long, and coordination so fragmented, that it had been split into several MVPs.</strong>{" "}
        Customers only entered the new flow if their offer met the conditions to continue through that channel.
        Otherwise, they were sent back to the legacy system.
      </>,
      <>
        <strong>The Resolution task was just as complex</strong>. All I had was a functional report and an analysis of
        legacy screens, annotated with what to keep and what to drop, but with no reasoning behind those decisions.
      </>,
      <>
        <strong>My first flows and wireframes</strong>, based on that documentation,{" "}
        <strong>were repeatedly rejected by Backend as technically unfeasible</strong>, and meetings between business
        and engineering became confrontational.
      </>,
    ],
    outcomes: [
      <>
        In the follow-up test, <strong>80% of 7 participants</strong> described the{" "}
        <strong>
          new flow as direct and fast, and felt better informed about the available actions and where the contract stood
        </strong>
        .
      </>,
      <>
        <strong>The redesigned Resolution task was released as part of MVP2</strong>. Business and engineering agreed on
        a single, technically feasible flow.
      </>,
      <>
        <strong>Real needs surfaced before build.</strong> Testing a navigable prototype revealed two problems no
        document had captured: the lack of visibility between roles, and managers’ fear of making mistakes.
      </>,
      <>
        <strong>More control, fewer risks.</strong> Users chose who received the contract next, and clearer approval
        conditions were designed to reduce mistakes in a task that could lead to sanctions.
      </>,
    ],
  },
  {
    number: "02",
    company: "CaixaBank",
    title: "Reducing Perceived Cognitive Load In A Data-heavy Flow",
    summary: "A data-heavy mortgage flow, rethought to reduce perceived cognitive load.",
    tldr: MORTGAGE_TLDR,
    lead: (
      <>
        <strong>We wanted to reduce processing times for individual mortgage applications,</strong> so the bank could
        close more mortgage contracts.
      </>
    ),
    intro: [
      <>
        To speed up the process, the business created a <strong>new role: the Mortgage Center.</strong> These were
        back-office agents who wouldn’t deal with customers directly.{" "}
        <strong>Their only job was to enter large amounts of data</strong> in the most time-consuming tasks, freeing up
        branch managers to focus on sales.
      </>,
      <>
        This introduced a completely new user into the process, with needs nobody had defined yet. On top of that, we
        had to <strong>identify which tasks were taking up the most time</strong>.
      </>,
    ],
    outcomes: [
      <>
        <strong>A new pattern for dense data entry.</strong> The Guarantees solution turned an endless table into 5
        fields plus contextual subflows.
      </>,
      <>
        <strong>A Design System audit</strong>. The gap this task exposed led to auditing navigation patterns across 20+
        B2E projects.
      </>,
      <>
        <strong>A need identified for cross-role communication</strong>. The Appraisal task surfaced the need for an
        in-application communication channel, which was taken on by another team.
      </>,
    ],
    note: (
      <>
        <strong>Note:</strong> The project didn’t reach the prototype phase. The bank moved its leadership to another
        part of the company, to turn it into a flagship product and introduce AI, an approach that fits a flow this
        complex well.
      </>
    ),
  },
  {
    number: "03",
    company: "CaixaBank",
    title: "Reducing Discrepancies On B2E Navigation Patterns",
    summary: "A navigation audit across more than 20 B2E projects.",
    tldr:
      "When DS navigation patterns scales to 20+ projects, each team risks interpreting them differently. I audited the navigation patterns across CaixaBank's internal tools, then defined and documented a new standard and set of components for complex processes.",
    lead: (
      <>
        <strong>
          We wanted to assess how navigation patterns were implemented across complex processes in internal tools,
        </strong>{" "}
        in order to help us measure adoption, consistency and technical debt, and define the real needs of B2E product
        teams.
      </>
    ),
    intro: [
      <>
        <strong>
          This need came up while I was defining the navigation for the mortgage application process for individual
          customers.
        </strong>{" "}
        The process required a level of navigation depth that the existing Design System patterns couldn&apos;t support.
      </>,
      <>
        I partnered with a UX designer from <strong>International Banking</strong>, while I covered{" "}
        <strong>Domestic Banking</strong>. Together, we audited the solutions proposed across B2E projects in both
        divisions, <strong>covering both BPM-modeled and non-modeled processes</strong>.
      </>,
    ],
    outcomes: [
      <>
        We <strong>established a new navigation pattern</strong> that adapts to each use case based on task complexity,
        and covers specific needs with technical sign-off. Drove its adoption through stakeholder presentations,
        hands-on support for product teams during implementation. The{" "}
        <strong>v.2 documentation became the single source of truth</strong> for navigation standards in complex
        internal processes.
      </>,
      <>
        <strong>Design System and technical documentation were aligned</strong>, so components could be implemented as
        documented.
      </>,
      <>
        Teams with <strong>ongoing projects migrated to the new pattern, reducing UX and technical debt</strong>. The
        pattern was adopted in 13 projects, and the remaining 7 were logged as known debt to be addressed.
      </>,
      <>
        <strong>Both Domestic and International Banking now share the same navigation standards.</strong>
      </>,
    ],
  },
  {
    number: "04",
    company: "BeInCrypto",
    title: "Restructure & Redesign a Crypto Media Website",
    summary: "Understanding and redesigning a crypto media experience.",
    tldr:
      "A crypto-media platform with a 95% bounce rate, more than 75% of users not scrolling past the initial fold, and an average session time of 1:07 min. needed to understand why its users were leaving.",
    lead: (
      <>
        <strong>We wanted to understand why users were leaving the website so quickly,</strong> that would help define a
        new brand strategy that would adapt to their requirements, achieving more user engagement and attracting more
        advertisers.
      </>
    ),
    intro: [
      <>
        So, I started with a <strong>heuristic evaluation</strong> that combined the SIRIUS and PURE methodologies, and
        I involved the entire product team in it.
      </>,
      <>
        Next, I ran a <strong>competitive benchmark</strong> to see what competitors were doing and how.
      </>,
      <>
        Finally, I did a <strong>behavioral analysis with Hotjar</strong> metrics and combined it with{" "}
        <strong>demographic data from Google Analytics</strong>, which gave me a first picture of how users were
        segmented.
      </>,
    ],
    outcomes: [
      <>
        <strong>The average session time grew 2.5x</strong> (01:07 to 02:50min)
      </>,
      <>
        <strong>Bounce rate dropped by nearly 10%</strong> (from 95.8% to 85%)
      </>,
      <>
        <strong>
          The company started a conversation with their users creating an opportunity to improve the adoption of
          existing products
        </strong>{" "}
        through better content, marketing and communication strategies, design, etc., and even diversify into other
        industries that can attract their users.
      </>,
      <>
        If they continue to increase returned users and attract new ones, <strong>it can mean better B2B advertising services</strong>,
        offering relevant ads to users, generating more leads to partners, <strong>and increasing revenues</strong>.
      </>,
    ],
    note: (
      <>
        <strong>Heads up:</strong> This case study reflects my work on the product up to 2021. The live site may have
        changed since then, so what you see today may differ from what&apos;s shown here.
      </>
    ),
  },
];
