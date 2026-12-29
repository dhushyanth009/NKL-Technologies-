import { ServiceDetailTemplate } from "./ServiceDetailTemplate";
const config = {
  id: "application-maintenance",
  label: "Application Maintenance",
  title: "Keep important software secure, stable, and useful.",
  intro: "We plan transitions, resolve incidents, improve performance, and manage ongoing updates so your existing applications continue to serve the business reliably.",
  image: "/application-maintenance-overview.png",
  imageAlt: "Illustration of a website undergoing planned maintenance",
  secondaryImage: "/application-maintenance-support.png",
  secondaryImageAlt: "Application maintenance service displayed on a laptop",
  challengeTitle: "Maintenance works better when support is planned, not reactive.",
  challenge: [
    "Applications accumulate operating issues, dependency changes, security fixes, and new business demands over time.",
    "We create a clear support model, establish priorities, and keep the application understandable enough for your team to sustain.",
    "Planned maintenance helps reduce avoidable downtime and keeps critical services compatible with current platforms and dependencies.",
    "A visible improvement backlog turns everyday support into a steady path toward a safer, faster, and more useful application."
  ],
  supportingDetails: [
    {
      heading: "Reliable day-to-day support",
      description: "Clear triage and communication help resolve incidents with less disruption."
    },
    {
      heading: "Planned updates",
      description: "Schedule security patches, dependency upgrades, and platform changes."
    },
    {
      heading: "Health and performance",
      description: "Use monitoring and practical checks to spot issues before they grow."
    },
    {
      heading: "Continuous improvement",
      description: "Prioritise small enhancements that make the application work better."
    }
  ],
  capabilities: [
    { title: "Incident support", description: "Diagnose issues, restore service, communicate clearly, and identify the root cause to reduce recurrence." },
    { title: "Preventive maintenance", description: "Plan dependency updates, security patches, backups, monitoring, and routine health improvements." },
    { title: "Performance tuning", description: "Measure slow journeys and bottlenecks, then improve response times, resource use, and capacity." },
    { title: "Enhancement delivery", description: "Add controlled improvements while protecting existing workflows and preserving technical stability." },
    { title: "Transition planning", description: "Document systems, review ownership, and move support to a structured arrangement with a clean handover." },
    { title: "Application modernisation", description: "Modernise selected components or move toward a safer architecture without rewriting everything at once." }
  ],
  process: [
    { number: "01", title: "Assess the application", detail: "Review code, infrastructure, dependencies, incidents, usage, security posture, and team ownership." },
    { number: "02", title: "Agree the support model", detail: "Set priorities, response targets, planned activities, service governance, and an improvement roadmap." },
    { number: "03", title: "Stabilise and maintain", detail: "Resolve urgent issues while addressing the maintenance backlog and high-risk technical debt." },
    { number: "04", title: "Improve with evidence", detail: "Use incidents, performance data, and user feedback to guide the next set of practical enhancements." }
  ],
  faqs: [
    { question: "Can you support software you did not build?", answer: "Yes. We begin with an application review to understand the architecture, dependencies, operational risks, and existing documentation." },
    { question: "Do you offer emergency support?", answer: "We can arrange urgent incident support, with an agreed response process based on the service needs and system risk." },
    { question: "What is included in application maintenance?", answer: "Support can include monitoring, incident resolution, security updates, backups, performance work, small enhancements, and documentation." },
    { question: "Can you modernise the application later?", answer: "Yes. Maintenance can become a staged modernisation plan that reduces risk and avoids changing everything before there is a clear need." }
  ],
  related: [
    { title: "Testing & Compliance", description: "Protect releases with focused quality assurance.", href: "/testing-compliance" },
    { title: "Application Development", description: "Build a new capability around a dependable foundation.", href: "/application-development" },
    { title: "Emerging Technologies", description: "Modernise legacy capabilities and connected systems.", href: "/emerging-technologies" },
    { title: "Reporting & Data Platforms", description: "Add dependable operational and performance reporting.", href: "/reporting-data-platforms" }
  ]
};
function ApplicationMaintenancePage() {
  return <ServiceDetailTemplate config={config} />;
}
export {
  ApplicationMaintenancePage
};
