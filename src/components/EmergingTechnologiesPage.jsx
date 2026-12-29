import { ServiceDetailTemplate } from "./ServiceDetailTemplate";
const config = {
  id: "emerging-technologies",
  label: "Emerging Technologies",
  title: "Use new technology where it creates a real advantage.",
  intro: "We explore, prototype, and deliver practical connected experiences across mobile enablement, IoT, cloud infrastructure, AI, and legacy modernisation.",
  image: "/emerging-technologies-exploration.png",
  imageAlt: "Professional exploring an immersive digital technology interface",
  secondaryImage: "/emerging-technologies-connected-ai.png",
  secondaryImageAlt: "Connected AI systems linking people, devices, and secure cloud services",
  challengeTitle: "Innovation is valuable only when it solves a business need.",
  challenge: [
    "New technologies can create opportunity, but they can also add cost and complexity when adopted without a clear outcome.",
    "We start with the user or operating problem, validate feasibility with a focused prototype, and scale only when the evidence supports it.",
    "Successful pilots account for real-world integration, data quality, privacy, security, and the people who will operate the solution.",
    "We help teams move from exploration to a dependable implementation with a clear view of benefits, limitations, and next steps."
  ],
  supportingDetails: [
    {
      heading: "Prototype before scaling",
      description: "Test the riskiest assumptions with a focused proof of concept or pilot."
    },
    {
      heading: "Connect existing systems",
      description: "Plan APIs, devices, and data flows around the tools your teams already use."
    },
    {
      heading: "Build in trust",
      description: "Consider security, privacy, access, and operational ownership from the start."
    },
    {
      heading: "Measure real outcomes",
      description: "Agree on adoption, reliability, and business measures before expanding."
    }
  ],
  capabilities: [
    { title: "Legacy modernization", description: "Extend older systems through APIs, mobile experiences, integration, and staged replacement instead of disruptive rewrites." },
    { title: "IoT solutions", description: "Connect devices, collect useful telemetry, and turn operational events into secure actions and insights." },
    { title: "Cloud infrastructure", description: "Design resilient environments, deployment pipelines, observability, and cost controls around the workload." },
    { title: "AI-enabled experiences", description: "Prototype focused AI features for research, support, analysis, automation, and improved customer journeys." },
    { title: "Mobile enablement", description: "Bring field operations, legacy workflows, and connected services to dependable mobile experiences." },
    { title: "Design thinking", description: "Use workshops and rapid evidence-gathering to align technology decisions with real people and measurable needs." }
  ],
  process: [
    { number: "01", title: "Define the opportunity", detail: "Identify the business problem, user need, constraints, risks, and evidence that a technology should improve." },
    { number: "02", title: "Validate the idea", detail: "Use workshops and a focused prototype to test assumptions, feasibility, integration requirements, and user response." },
    { number: "03", title: "Build the pilot", detail: "Deliver a usable release with security, observability, ownership, and operational considerations built in." },
    { number: "04", title: "Scale selectively", detail: "Expand the capability where performance and adoption are proven, and avoid scaling unvalidated complexity." }
  ],
  faqs: [
    { question: "Do we need an existing technology strategy?", answer: "No. We can begin with a clear business problem and help assess which technologies, if any, are appropriate." },
    { question: "Can you work with our legacy platforms?", answer: "Yes. We can expose selected capabilities through APIs or modern interfaces and plan modernization in stages." },
    { question: "How do you reduce emerging technology risk?", answer: "We isolate the most important assumptions, use prototypes and pilots, define success measures, and keep each phase reversible where possible." },
    { question: "Can you handle cloud and integration work too?", answer: "Yes. We include infrastructure, security, deployment, monitoring, and integration planning as part of the solution where required." }
  ],
  related: [
    { title: "Mobile App Development", description: "Extend operations and services to connected mobile experiences.", href: "/mobile-app-development" },
    { title: "AI Solutions", description: "Explore practical AI features for real workflows.", href: "/ai-solutions" },
    { title: "Application Maintenance", description: "Modernise and support existing platforms safely.", href: "/application-maintenance" },
    { title: "Application Development", description: "Build a pilot or production platform around the opportunity.", href: "/application-development" }
  ]
};
function EmergingTechnologiesPage() {
  return <ServiceDetailTemplate config={config} />;
}
export {
  EmergingTechnologiesPage
};
