const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Solutions", href: "#solutions" },
  { label: "AI Solutions", href: "/ai-solutions" },
  { label: "Expertise", href: "#expertise" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "/contact" }
];
const KEY_METRICS = [
  {
    value: "50+",
    label: "Projects Delivered",
    context: "Production web, mobile, and enterprise systems"
  },
  {
    value: "99.9%",
    label: "Uptime SLA",
    context: "Measured across managed cloud workloads"
  },
  {
    value: "24/7",
    label: "Dedicated Support",
    context: "Active monitoring and incident response"
  },
  {
    value: "5+ Yrs",
    label: "Engineering Experience",
    context: "Full-lifecycle architecture and delivery"
  }
];
const SERVICES = [
  {
    id: "application-development",
    index: "01",
    title: "Application Development",
    summary: "Custom applications designed around your business and technology challenges: flexible, reliable, secure, and straightforward to enhance and maintain.",
    outcome: "Custom software that fits your workflows and grows with your business.",
    icon: "code",
    theme: "featured",
    iconTone: "orange",
    wide: true,
    timeline: "6\u201314 weeks",
    deliverables: [
      "Custom web applications and business software",
      "Secure integrations designed around your systems",
      "Maintainable architecture built for future changes"
    ],
    stack: ["Web apps", "Custom software", "Integrations"]
  },
  {
    id: "mobile-app-development",
    index: "02",
    title: "Mobile App Development",
    summary: "Android, iOS, and cross-platform apps with thoughtful design and reliable technology, from simple content apps to complete e-commerce solutions.",
    outcome: "Mobile experiences that keep working smoothly after launch.",
    icon: "mobile",
    theme: "accent",
    iconTone: "blue",
    timeline: "8\u201316 weeks",
    deliverables: [
      "Native or cross-platform Android and iOS apps",
      "App Store and Google Play release support",
      "Ongoing updates and post-launch support"
    ],
    stack: ["Android", "iOS", "Cross-platform"]
  },
  {
    id: "reporting-data-platforms",
    index: "03",
    title: "Reporting & Data Platforms",
    summary: "Data modelling, lakehouse platforms, Azure Data Warehouse, and Power BI reporting, with conversational analytics using Databricks Genie.",
    outcome: "Make trusted business data easier to understand and act on.",
    icon: "reporting",
    theme: "light",
    iconTone: "amber",
    timeline: "4\u201312 weeks",
    deliverables: [
      "Data models and lakehouse platform foundations",
      "Azure Data Warehouse and Power BI reporting",
      "Conversational analytics and business insights"
    ],
    stack: ["Lakehouse", "Power BI", "Databricks Genie"]
  },
  {
    id: "testing-compliance",
    index: "04",
    title: "Testing & Compliance",
    summary: "Testing strategies and models that prevent defects, shorten time to market, and optimise delivery costs for teams across industries.",
    outcome: "More dependable releases with fewer defects and delays.",
    icon: "testing",
    theme: "light",
    iconTone: "green",
    timeline: "Project-based",
    deliverables: [
      "Risk-based test strategies and quality plans",
      "Manual and automated functional testing",
      "Compliance checks and release readiness reporting"
    ],
    stack: ["Manual", "Automation"]
  },
  {
    id: "application-maintenance",
    index: "05",
    title: "Application Maintenance",
    summary: "Get more from your existing systems through a structured approach to planning, transition, support, and ongoing maintenance.",
    outcome: "Existing applications stay supported, useful, and dependable.",
    icon: "maintenance",
    theme: "light",
    iconTone: "red",
    timeline: "Ongoing support",
    deliverables: [
      "Application support and incident resolution",
      "Planned transitions and maintenance schedules",
      "Performance, security, and dependency updates"
    ],
    stack: ["Support", "AMC"]
  },
  {
    id: "emerging-technologies",
    index: "06",
    title: "Emerging Technologies",
    summary: "We extend our work into mobile-enabling legacy applications, open-source testing, design thinking, IoT, and cloud infrastructure.",
    outcome: "Practical new technology that connects with real business needs.",
    icon: "emerging",
    theme: "light",
    iconTone: "blue",
    wide: true,
    timeline: "Scoped to your needs",
    deliverables: [
      "Legacy application modernisation and mobile enablement",
      "IoT and cloud infrastructure solutions",
      "Design thinking and open-source testing practices"
    ],
    stack: ["IoT", "Cloud", "Legacy to mobile", "Design thinking"]
  }
];
const PLATFORM_PILLARS = [
  {
    id: "experience",
    tabLabel: "Digital Experience",
    layerTag: "Presentation & Client Layer",
    title: "Responsive interfaces built for speed and daily clarity",
    description: "We engineer frontends in React and Tailwind CSS with strict accessibility, predictable state management, and sub-100ms interaction responsiveness across desktop and mobile devices.",
    technologies: ["React 19", "Vite", "TypeScript", "Tailwind CSS"],
    capabilities: [
      {
        heading: "Component Design Systems",
        detail: "Reusable UI primitives with consistent spacing, keyboard navigation, and accessible contrast baked in."
      },
      {
        heading: "Performance Budgets",
        detail: "Code-split bundles, optimized media delivery, and minimal client overhead for instant first paint."
      },
      {
        heading: "Cross-Device Parity",
        detail: "Fluid layouts engineered for 1440px executive monitors, tablets, and field mobile viewports."
      }
    ],
    metrics: [
      { label: "Interaction Latency", value: "< 50 ms" },
      { label: "Accessibility Target", value: "WCAG AA" },
      { label: "Bundle Strategy", value: "Route Split" }
    ]
  },
  {
    id: "apis",
    tabLabel: "Core Services & APIs",
    layerTag: "Application & Domain Layer",
    title: "Strongly typed ASP.NET Core services built for enterprise scale",
    description: "Our backend architecture centers on ASP.NET Core Web APIs with strict JSON request validation, CORS governance, role-based authorization, and clean separation of domain logic.",
    technologies: ["ASP.NET Core", "C# .NET 8", "REST / OpenAPI", "JWT & RBAC"],
    capabilities: [
      {
        heading: "Strict Contract Validation",
        detail: "Every payload is validated at the boundary with structured error codes and deterministic schemas."
      },
      {
        heading: "High-Concurrency Throughput",
        detail: "Asynchronous request pipelines, connection pooling, and graceful retry policies under peak load."
      },
      {
        heading: "Observable Endpoints",
        detail: "Structured correlation IDs, latency histograms, and health probes integrated into your cloud stack."
      }
    ],
    metrics: [
      { label: "API p95 Response", value: "14 ms" },
      { label: "Auth Standard", value: "OAuth / JWT" },
      { label: "Availability SLA", value: "99.9%" }
    ]
  },
  {
    id: "persistence",
    tabLabel: "Data & Persistence",
    layerTag: "Storage & Audit Layer",
    title: "MongoDB document persistence with UTC audit integrity",
    description: "We model operational records, customer enquiries, and multi-tenant workflows in MongoDB with indexed query patterns, UTC timestamping, and automated point-in-time backups.",
    technologies: ["MongoDB Atlas", "UTC Time-Series", "Compound Indexes", "Encrypted Backups"],
    capabilities: [
      {
        heading: "Flexible Schema Evolution",
        detail: "Adapt product records and customer intake models smoothly without disruptive database locks."
      },
      {
        heading: "UTC Audit Trail",
        detail: "Every enquiry, status change, and integration event records immutable UTC timestamps for compliance."
      },
      {
        heading: "Resilient Replication",
        detail: "Multi-zone replica sets and automated failover protect critical business records around the clock."
      }
    ],
    metrics: [
      { label: "Timestamp Standard", value: "ISO-8601 UTC" },
      { label: "Replication", value: "Multi-AZ" },
      { label: "Recovery Point", value: "< 5 min" }
    ]
  }
];
const DELIVERY_STAGES = [
  {
    step: "01",
    title: "Discovery & Strategy",
    summary: "Technical scoping, workflow audits, data modeling, and a fixed milestone roadmap aligned to business outcomes.",
    artifact: "Architecture Blueprint & Scope",
    cadence: "Week 1\u20132",
    checklist: [
      "Stakeholder workflow mapping and bottleneck audit",
      "ASP.NET Core API contract & MongoDB schema specification",
      "Fixed-milestone delivery plan and risk register"
    ]
  },
  {
    step: "02",
    title: "Agile Development",
    summary: "Two-week engineering sprints delivering tested vertical slices across React interfaces, ASP.NET Core APIs, and data layers.",
    artifact: "Staging Builds Every Sprint",
    cadence: "2-Week Sprints",
    checklist: [
      "Modular React & Tailwind CSS UI implementation",
      "Validated backend endpoints with CORS & RBAC governance",
      "Bi-weekly live staging demos with engineering leads"
    ]
  },
  {
    step: "03",
    title: "Quality Testing",
    summary: "Automated integration tests, API contract checks, security validation, and cross-device performance verification.",
    artifact: "QA Sign-off & Load Report",
    cadence: "Continuous & Pre-Release",
    checklist: [
      "End-to-end browser journeys across desktop and mobile viewports",
      "API boundary validation, payload fuzzing, and load benchmarks",
      "WCAG AA accessibility and regression verification"
    ]
  },
  {
    step: "04",
    title: "Launch & Support",
    summary: "Zero-downtime production cutover, live telemetry dashboards, SLA monitoring, and proactive feature iteration.",
    artifact: "99.9% SLA Operations",
    cadence: "Ongoing 24/7",
    checklist: [
      "Blue-green cloud deployment with automated rollback guardrails",
      "24/7 uptime probing, structured logging, and incident response",
      "Quarterly roadmap reviews and performance tuning"
    ]
  }
];
const SOLUTIONS = [
  {
    id: "opsflow",
    category: "Operations",
    name: "NKL OpsFlow",
    clientSector: "Regional Logistics & Fleet Distribution",
    problem: "Fragmented spreadsheet scheduling and manual dispatch calls delayed regional job assignments by up to 4 hours daily.",
    architectureSummary: "Real-time dispatch board with Kotlin driver check-ins, automated route exception alerts, and unified invoice export backed by MongoDB.",
    stack: ["React", "ASP.NET Core", "Kotlin", "MongoDB"],
    outcomeMetric: "42% faster dispatch turnaround",
    outcomeDetail: "Across 180 active daily fleet routes within 90 days of rollout"
  },
  {
    id: "clienthub",
    category: "Client Portals",
    name: "NKL ClientHub",
    clientSector: "B2B Financial & Advisory Services",
    problem: "Clients relied on slow email threads to submit compliance documents, track onboarding milestones, and request quotes.",
    architectureSummary: "Encrypted self-service client portal with structured intake validation, automated status notifications, and audit trails.",
    stack: ["React", ".NET", "MongoDB", "Cloud"],
    outcomeMetric: "68% reduction in onboarding email volume",
    outcomeDetail: "Cut average client onboarding from 9 business days to 3 days"
  },
  {
    id: "databridge",
    category: "Enterprise APIs",
    name: "NKL DataBridge",
    clientSector: "Multi-Site Wholesale & Manufacturing",
    problem: "Warehouse inventory, billing systems, and e-commerce storefronts drifted out of sync during peak order windows.",
    architectureSummary: "Idempotent ASP.NET Core integration hub synchronizing stock counts, supplier orders, and MongoDB event logs in real time.",
    stack: ["ASP.NET Core", "MongoDB", "Docker", "Cloud"],
    outcomeMetric: "99.96% order sync accuracy",
    outcomeDetail: "Processing 120,000+ daily inventory events with automated retry"
  }
];
const TESTIMONIALS = [
  {
    id: "t1",
    quote: "Before NKL Technologies stepped in, our dispatch team reconciled three separate spreadsheets every morning. Their engineering team replaced that bottleneck with a single web and mobile platform that cut job assignment delays by over 40% in the first quarter.",
    name: "Rachel Thornton",
    role: "Head of Operations",
    company: "Harbourline Freight Group",
    result: "42% faster dispatch turnaround"
  },
  {
    id: "t2",
    quote: "NKL delivered our ASP.NET Core integration layer on schedule and documented every endpoint clearly for our internal developers. Our inventory systems now stay synchronized across four warehouses without manual intervention.",
    name: "Marcus Bell",
    role: "VP of Technology",
    company: "Kestrel Industrial Supply",
    result: "Zero sync outages across 4 sites"
  },
  {
    id: "t3",
    quote: "What stood out was their product discipline. They redesigned our client onboarding portal from the ground up, validated every form flow with our account managers, and brought onboarding time down from nine days to three.",
    name: "Ananya Deshmukh",
    role: "Managing Director",
    company: "Veridian Advisory Partners",
    result: "3-day client onboarding"
  }
];
export {
  DELIVERY_STAGES,
  KEY_METRICS,
  NAV_ITEMS,
  PLATFORM_PILLARS,
  SERVICES,
  SOLUTIONS,
  TESTIMONIALS
};
