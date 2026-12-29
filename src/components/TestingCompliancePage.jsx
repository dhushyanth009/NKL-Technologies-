import { ServiceDetailTemplate } from "./ServiceDetailTemplate";
const config = {
  id: "testing-compliance",
  label: "Testing & Compliance",
  title: "Release with confidence. Protect every important journey.",
  intro: "We combine risk-based testing, automation, accessibility checks, and compliance validation to find defects early and improve the speed and reliability of delivery.",
  image: "/testing-compliance-certified.png",
  imageAlt: "Certified software testing and quality approval interface",
  secondaryImage: "/testing-compliance-governance.png",
  secondaryImageAlt: "Compliance documents, controls, governance, and audit verification",
  challengeTitle: "Quality is strongest when it is built into the way your team delivers.",
  challenge: [
    "Defects are most expensive when they are discovered after release or hidden between disconnected systems.",
    "A useful testing strategy covers the highest-risk journeys, the integrations they depend on, and the environments customers actually use.",
    "We provide traceable evidence throughout delivery, from requirements and test coverage to defect status, controls, approvals, and release readiness.",
    "Our approach helps teams balance speed with confidence while keeping accessibility, privacy, security, and operational reliability in view."
  ],
  supportingDetails: [
    {
      heading: "Risk-based coverage",
      description: "Prioritise critical user journeys, integrations, and business-impacting failure points."
    },
    {
      heading: "Visible release readiness",
      description: "Review test results, open defects, and agreed exit criteria before release."
    },
    {
      heading: "Traceable evidence",
      description: "Connect requirements to test coverage, findings, controls, and approvals."
    },
    {
      heading: "Continuous quality",
      description: "Build repeatable checks into delivery so teams catch issues earlier."
    }
  ],
  capabilities: [
    { title: "Test strategy", description: "Turn risks, requirements, and release constraints into a focused plan with clear ownership and evidence." },
    { title: "Automated testing", description: "Build dependable UI, API, integration, and regression automation that fits the pace of your delivery pipeline." },
    { title: "Compliance validation", description: "Assess controls, audit trails, privacy requirements, accessibility, and industry-specific obligations." },
    { title: "Performance testing", description: "Measure response times, throughput, capacity, and resilience under realistic operating conditions." },
    { title: "Security testing", description: "Use focused checks and specialist review to uncover vulnerabilities across applications and integrations." },
    { title: "Release assurance", description: "Provide traceable sign-off, defect visibility, environment checks, and a clear view of readiness." }
  ],
  process: [
    { number: "01", title: "Assess risk", detail: "Map critical journeys, likely failure points, compliance obligations, and the environments your users depend on." },
    { number: "02", title: "Shape the coverage", detail: "Define the right balance of manual, automated, exploratory, performance, accessibility, and security testing." },
    { number: "03", title: "Test in delivery", detail: "Run tests continuously, provide fast defect feedback, and keep evidence and release status visible." },
    { number: "04", title: "Improve continuously", detail: "Track outcomes, refine automation, close coverage gaps, and make quality evidence easier to maintain." }
  ],
  faqs: [
    { question: "Can you test an application that is already in production?", answer: "Yes. We can assess the live system in a controlled way, prioritise critical risks, and establish regression coverage without disrupting users." },
    { question: "Do you replace our internal QA team?", answer: "No. We can strengthen an existing team with strategy, specialist testing, automation, or release support, with knowledge shared as we work." },
    { question: "Which kinds of testing can you automate?", answer: "We commonly automate web and mobile journeys, APIs, integration flows, accessibility checks, and repeatable regression scenarios." },
    { question: "How do you demonstrate compliance?", answer: "We build a traceable set of requirements, test evidence, findings, approvals, and recommended controls that can support audit and release reviews." }
  ],
  related: [
    { title: "Application Development", description: "Build quality into purpose-designed software.", href: "/application-development" },
    { title: "Application Maintenance", description: "Keep tested applications stable after launch.", href: "/application-maintenance" },
    { title: "Reporting & Data Platforms", description: "Give quality metrics and release data a reliable home.", href: "/reporting-data-platforms" },
    { title: "Mobile App Development", description: "Test native and cross-platform experiences.", href: "/mobile-app-development" }
  ]
};
function TestingCompliancePage() {
  return <ServiceDetailTemplate config={config} />;
}
export {
  TestingCompliancePage
};
