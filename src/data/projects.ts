export const projects = [
  {
    slug: "saucedemo-qa-product-improvements",
    name: "SauceDemo",
    number: "01",
    discipline: "Functional QA / Product improvement",
    title: "From checkout friction to clear next steps.",
    short:
      "A hands-on checkout review connecting functional defects to user impact, priorities, and testable requirements.",
    summary:
      "A focused manual review of SauceDemo, a demo testing application. The work connects observed checkout and cart failures with annotated evidence, structured bug reports, and a prioritized development handoff.",
    pdf: "/portfolio/Product_QA_Improvement_Case_Study.pdf",
    pdfLabel: "6 pages · PDF · 354 KB",
    tags: ["Manual testing", "Bug reporting", "Acceptance criteria"],
    scope: "Desktop web · Checkout & cart",
    type: "Independent hands-on review",
    context:
      "A purchase journey needs to work from the first customer detail to the final confirmation. This review examined functional behavior in SauceDemo and separated defects that blocked progress from opportunities to make the flow easier to use.",
    boundary:
      "Chrome and Safari were included in the review, but issue-level browser attribution, browser versions, OS, build, and account scenario were not recorded. This does not establish that each issue reproduced in both browsers. Mobile, security, load testing, and production payment processing were outside scope.",
    findingsLabel: "Observed in manual testing",
    findingsTitle: "Three functional issues, clearly documented.",
    snapshotTitle: "The review at a glance",
    highlights: [
      {
        value: "03",
        label: "Functional bugs",
        detail: "Observed in manual testing",
      },
      {
        value: "02",
        label: "Product improvements",
        detail: "Proposed, not implemented",
      },
      {
        value: "05",
        label: "Annotated screenshots",
        detail: "Evidence in the original report",
      },
    ],
    summaryPoints: [
      "3 functional bugs",
      "2 proposed improvements",
      "5 annotated screenshots",
    ],
    validationMetrics: [],
    findings: [
      {
        tag: "P1 · High severity",
        title: "Required surname entry failed.",
        text: "The Last Name field could not be completed during testing, preventing the customer information step from being finished. The report provides reproduction steps and retest conditions; the root cause requires technical investigation.",
      },
      {
        tag: "P1 · High severity",
        title: "The final action did not respond.",
        text: "Selecting Finish on the checkout overview did not advance the journey or show confirmation. The recommendation is to investigate completion handling and verify both success and actionable failure feedback.",
      },
      {
        tag: "P2 · Medium severity",
        title: "Product-list removal failed.",
        text: "Remove did not work in Products, while removal directly in Cart did. The workaround adds navigation; the proposed retest covers consistent item, badge, and button state in both views.",
      },
    ],
    recommendations: [
      {
        title: "Resolve the blockers first.",
        text: "Prioritize surname entry and checkout completion, followed by product-list removal. Verify behavior against the report’s acceptance conditions after fixes.",
      },
      {
        title: "Make menu choices distinct.",
        text: "The proposed Dynamic Catalog layout stacks options in separate rows, with clear selection areas and keyboard support.",
      },
      {
        title: "Define quantity behavior before building.",
        text: "A proposed quantity control covers Cart and the checkout overview. Agree stock limits, zero handling, multi-unit support, pricing, and tax rules before implementation.",
      },
    ],
    deliverables: [
      "Reproducible reports for three observed defects",
      "Five annotated screenshots in the original report",
      "Two clearly labeled improvement concepts",
      "A prioritized backlog, user story, and acceptance criteria",
    ],
    story:
      "As a shopper, I want to change quantity in the checkout overview so I can adjust my order before completing it.",
    criteria: [
      "Valid changes update Cart, Overview, and totals using agreed pricing and tax rules.",
      "Invalid or above-stock values show a specific error and retain the last valid quantity.",
      "Accepted quantities persist between views; Finish uses the latest quantity and total.",
      "Controls have accessible labels, keyboard support, and visible focus.",
    ],
    handoffNote:
      "Proposed requirement. Multi-unit support, stock limits, and zero handling must be agreed before development.",
    visuals: [
      {
        page: 3,
        title: "The finding, with evidence.",
        caption:
          "Original report, page 3. Annotated surname-entry evidence, expected versus observed behavior, reproduction steps, and retest acceptance.",
        alt: "Original SauceDemo report page documenting the failed surname input, annotated screenshot, reproduction steps, and retest conditions.",
      },
      {
        page: 5,
        title: "The opportunity, clearly separated.",
        caption:
          "Original report, page 5. Existing evidence sits beside proposed menu and quantity concepts. These changes were not implemented.",
        alt: "Original report showing current screenshots next to proposed vertical menu and quantity controls, explicitly labeled as concepts.",
      },
    ],
    imageKey: "saucedemo",
    outcome:
      "The output is an evidence-backed report and development handoff. Fixes and proposed designs were not implemented as part of this case study, and no improvement was measured.",
  },
  {
    slug: "nike-product-discovery-ux-audit",
    name: "Nike",
    number: "02",
    discipline: "Product discovery / UX audit",
    title: "A clearer path to the right product.",
    short:
      "An independent look at women’s football boot discovery: variant availability, product transparency, and requirements for a more informed choice.",
    summary:
      "An independent review of Nike Portugal’s women’s football boot category, supported by secondary research. Three product concepts explore how shoppers could find suitable variants, understand fit designations, and compare a shortlist.",
    pdf: "/portfolio/Nike_Product_Discovery_Portfolio_Case_Study.pdf",
    pdfLabel: "6 pages · PDF · 3.8 MB",
    tags: ["Product discovery", "UX analysis", "Product requirements"],
    scope: "Nike PT · Desktop category review",
    type: "Independent review & concepts",
    context:
      "A category label is only a starting point. A shopper also needs to understand whether a suitable variant is available, what a model’s fit designation means, and how options compare. The review used category screenshots captured on 23 October 2026 and public research signals to frame those questions.",
    boundary:
      "The scope was category screenshots and secondary research. It did not include a logged-in journey, combined-stock testing, a mobile audit, or a participant usability study. Historical forum accounts, often from other markets, informed hypotheses; they do not establish Nike PT stock conditions or representative customer needs.",
    findingsLabel: "Observations & research hypotheses",
    findingsTitle: "Discovery, transparency, and comparison.",
    snapshotTitle: "What this independent study explores",
    highlights: [
      {
        value: "01",
        label: "Variant discovery",
        detail: "Size, surface, and color availability",
      },
      {
        value: "02",
        label: "Product transparency",
        detail: "Model information and fit designations",
      },
      {
        value: "03",
        label: "Comparison concepts",
        detail: "An optional, data-grounded AI extension",
      },
      {
        value: "04",
        label: "A practical handoff",
        detail: "Proposed requirements and success metrics",
      },
    ],
    summaryPoints: [
      "Variant discovery",
      "Fit transparency",
      "Comparison concepts",
    ],
    validationMetrics: [
      {
        title: "Finding a suitable variant",
        text: "Share of shoppers finding an in-stock variant matching their size, surface, and color.",
      },
      {
        title: "Understanding the fit designation",
        text: "Share of tested shoppers correctly interpreting the product designation.",
      },
      {
        title: "Trustworthy comparison answers",
        text: "Share of comparison answers that are factually accurate and appropriately sourced.",
      },
    ],
    findings: [
      {
        tag: "Observation → hypothesis",
        title: "Availability needs variant-level validation.",
        text: "Size choices and color swatches were visible in the reviewed category. Combined-selection behavior was not tested. The concept explores matching size, surface, and color to an exact available variant; it is not a finding that current filters fail.",
      },
      {
        tag: "Observation → opportunity",
        title: "A category does not explain a model’s design.",
        text: "The reviewed cards foregrounded model, surface, and price. The category heading alone did not explain the design basis of an individual boot. The proposal adds substantiated model-level fit and design information.",
      },
      {
        tag: "Optional product concept",
        title: "Comparison can keep constraints in view.",
        text: "An optional AI-assisted comparison concept helps interpret a shortlist using approved product facts. This review makes no claim about the absence of existing Nike assistant or comparison capabilities.",
      },
    ],
    recommendations: [
      {
        title: "Start with reliable variant data.",
        text: "Verify existing behavior first. The proposal preserves size and surface across color changes, rechecks stock, and offers alternatives without silently relaxing a shopper’s constraints.",
      },
      {
        title: "Make product labels defensible.",
        text: "Use separate approved fields for fit designation and design research. Show missing information explicitly, and never infer women-specific fit from color, imagery, or category placement.",
      },
      {
        title: "Explore AI comparison after data readiness.",
        text: "Ground answers in approved product information, make sources visible, and disclose unknowns. Pilot only after core product and inventory data are reliable.",
      },
    ],
    deliverables: [
      "Evidence-led observations with explicit research limits",
      "Three proposed concepts, including one optional extension",
      "A dependency-aware priority order",
      "A user story, acceptance criteria, and proposed validation metrics",
    ],
    story:
      "As a shopper, I want to see variants available in my size and surface so I can choose a color without reaching an unavailable product.",
    criteria: [
      "Size and surface selections resolve to exact product variants.",
      "Available colorways reflect the selected size and surface.",
      "Changing color preserves those constraints; stock is rechecked before availability is claimed.",
      "No-results suggestions retain size and surface instead of silently relaxing filters.",
    ],
    handoffNote:
      "Proposed requirement. Existing combined-filter behavior and inventory readiness must be verified first.",
    visuals: [
      {
        page: 3,
        title: "From a constraint to a concept.",
        caption:
          "Original report, page 3. Current category evidence and a proposed variant-matching interface. Inventory states are illustrative; the unbranded concept boot is an original AI-generated illustration, not an official Nike product.",
        alt: "Original Nike study page comparing captured category filters with an explicitly labeled sample inventory concept preserving size, surface, and budget.",
      },
      {
        page: 4,
        title: "Clarity at the model level.",
        caption:
          "Original report, page 4. A proposed information model for fit and design evidence. The sample metadata is not assigned to a pictured Nike boot.",
        alt: "Original Nike report page presenting a proposed fit-transparency panel beside the reviewed category context.",
      },
      {
        page: 5,
        title: "An optional, grounded comparison.",
        caption:
          "Original report, page 5. An illustrative AI conversation discloses mismatches and missing stock information. This is a proposed extension, not a shipped feature.",
        alt: "Original study page showing a proposed AI shortlist comparison that explains surface and budget mismatches and discloses unknown size stock.",
      },
    ],
    imageKey: "nike",
    outcome:
      "The output is a set of proposed product decisions and requirements. All interfaces, sample stock states, and metrics are conceptual. No features were shipped and no improvement was measured; validation requires a baseline and further testing.",
  },
] as const;
export type Project = (typeof projects)[number];
