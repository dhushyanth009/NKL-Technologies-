import { useState } from "react";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";
import { ArrowRightIcon } from "./ServiceIcons";
const pageLinks = [
  { label: "Overview", href: "#overview" },
  { label: "Architecture", href: "#architecture" },
  { label: "Approaches", href: "#approaches" },
  { label: "Tech & Delivery", href: "#tech-delivery" },
  { label: "For Leaders", href: "#leaders" },
  { label: "FAQ", href: "#faq" },
  { label: "Related", href: "#related" }
];
const approaches = [
  {
    name: "Lakehouse & Data Warehouse",
    description: "Bring batch and streaming data together, then model it for historical analysis and operational reporting in platforms such as Azure Data Warehouse.",
    when: "Choose this foundation when data is spread across systems or teams need a consistent place to build trusted reports."
  },
  {
    name: "BI & Executive Dashboards",
    description: "Build governed Power BI semantic models, clear KPI definitions, and dashboards for scheduled or near-real-time business reporting.",
    when: "Choose this when leaders and teams need a shared view of performance and a reliable way to follow important measures."
  },
  {
    name: "Conversational Analytics",
    description: "Use Databricks Genie with curated data and governed metrics so people can explore business questions in natural language.",
    when: "Choose this when users need a more direct way to investigate trusted data without replacing established reports or controls."
  }
];
const teamQuestions = [
  {
    number: "01",
    title: "Data architecture & modelling",
    detail: "Map source systems, define useful schemas, and plan governance and scalability around the questions the business needs to answer."
  },
  {
    number: "02",
    title: "Data quality & reliability",
    detail: "Establish validation rules, freshness checks, reconciliation, access controls, and clear handling for incomplete or unexpected data."
  },
  {
    number: "03",
    title: "BI & conversational rollout",
    detail: "Set up Power BI and Databricks Genie with governed access, performance considerations, clear metrics, and practical user guidance."
  },
  {
    number: "04",
    title: "Handover & documentation",
    detail: "Provide pipeline specifications, a data dictionary, operational runbooks, and a transition that helps your team own the platform."
  }
];
const faqs = [
  {
    question: "Do we need perfectly clean data before starting?",
    answer: "No. We can begin by reviewing the available sources and identifying gaps, quality issues, and ownership. That discovery shapes a realistic first phase and helps prioritise the highest-value improvements."
  },
  {
    question: "Can you help with Power BI and Azure Data Warehouse?",
    answer: "Yes. We can help model data, shape warehouse structures, develop governed Power BI semantic models, and design reporting around the needs of your teams."
  },
  {
    question: "How do you govern Databricks Genie and conversational analytics?",
    answer: "We start with trusted, well-described data and clear business definitions, then plan permissions, supported use cases, and review practices so natural-language exploration complements governed reporting."
  },
  {
    question: "How long does a data platform project take?",
    answer: "Timing depends on source systems, data quality, integrations, and reporting needs. We define a focused first milestone, confirm dependencies, and plan later delivery steps with your team."
  },
  {
    question: "Can you support the platform after delivery?",
    answer: "Yes. We can support pipeline changes, reporting improvements, platform operations, and knowledge transfer as your data needs evolve."
  }
];
const relatedServices = [
  {
    title: "Application Development",
    description: "Custom software and connected business systems.",
    href: "/application-development"
  },
  {
    title: "UI/UX Design",
    description: "Useful interfaces shaped around real people and tasks.",
    href: "/#services"
  },
  {
    title: "AI Solutions",
    description: "Practical AI features for web and mobile products.",
    href: "/ai-solutions"
  },
  {
    title: "Application Maintenance",
    description: "Support and improvements for software already in use.",
    href: "/#services"
  }
];
function DataPlatformHeroVisual() {
  return <figure className="mx-auto w-full max-w-2xl overflow-hidden rounded-2xl border border-[#E8DECE] bg-[#F7F0E7] shadow-xl shadow-[#5B4636]/15">
      <img
    src="/reporting-dashboard.png"
    alt="Reporting dashboard showing marketing qualified leads and lifecycle conversion"
    className="block h-auto max-h-[470px] w-full object-contain"
    fetchPriority="high"
    decoding="async"
  />
    </figure>;
}
function DataFlowDiagram() {
  return <figure className="overflow-hidden rounded-2xl border border-[#E8DECE] bg-[#F7F0E7] shadow-lg shadow-[#5B4636]/5">
      <img
    src="/reporting-tablet.png"
    alt="Tablet showing live business analytics and reporting insights"
    className="block h-auto w-full object-contain"
    loading="lazy"
    decoding="async"
  />
    </figure>;
}
function ReportingDataPlatformsPage() {
  const [openFaq, setOpenFaq] = useState(0);
  return <div className="min-h-screen flex flex-col bg-[#FFFBF5] text-[#16222B]">
      <Navbar page="reporting-data-platforms" />

      <nav
    aria-label="Reporting and data platform sections"
    className="sticky top-16 z-30 border-b border-[#E8DECE] bg-[#FFFBF5]/95 backdrop-blur-md"
  >
        <div className="mx-auto flex max-w-7xl items-center gap-6 overflow-x-auto px-4 py-3 text-sm sm:px-6 lg:gap-8 lg:px-8">
          {pageLinks.map((link) => <a
    key={link.href}
    href={link.href}
    className="shrink-0 whitespace-nowrap text-[#68716F] transition-colors hover:text-[#A94825] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E45119]"
  >
              {link.label}
            </a>)}
          <a
    href="/contact#project-form"
    className="ml-auto inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap font-semibold text-[#16222B] hover:text-[#A94825]"
  >
            Start a project <ArrowRightIcon className="h-4 w-4" />
          </a>
        </div>
      </nav>

      <main className="flex-1">
        <section
    id="overview"
    className="scroll-mt-32 px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
  >
          <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.17em] text-[#A94825]">
                Reporting &amp; Data Platforms · NKL Technologies
              </p>
              <h1 className="mt-5 max-w-2xl font-display text-4xl font-extrabold leading-[1.04] tracking-[-0.055em] sm:text-5xl lg:text-6xl">
                Turn business data into decisions teams can trust.
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-7 text-[#68716F] sm:text-lg sm:leading-8">
                From data modelling and lakehouse platforms to Azure Data
                Warehouse, Power BI reporting, and Databricks Genie, we make
                complex information clearer and more useful.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
                <a
    href="/contact#project-form"
    className="inline-flex items-center gap-2 rounded-lg bg-[#D65E2E] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#B94E26] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A94825]"
  >
                  Talk to a data engineer <ArrowRightIcon className="h-4 w-4" />
                </a>
                <a
    href="#architecture"
    className="inline-flex items-center gap-2 text-sm font-semibold text-[#16222B] underline decoration-[#B9AA98] underline-offset-4 transition-colors hover:text-[#A94825]"
  >
                  Explore capabilities <ArrowRightIcon className="h-4 w-4" />
                </a>
              </div>
              <a
    href="/#services"
    className="mt-7 inline-flex items-center gap-2 text-xs font-medium text-[#68716F] transition-colors hover:text-[#A94825]"
  >
                <span aria-hidden="true">←</span> Back to all services
              </a>
            </div>
            <DataPlatformHeroVisual />
          </div>
        </section>

        <section
    id="architecture"
    className="scroll-mt-32 border-t border-[#E8DECE] px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
  >
          <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <DataFlowDiagram />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A94825]">
                How data platforms come together
              </p>
              <h2 className="mt-4 max-w-xl font-display text-3xl font-bold leading-tight tracking-[-0.045em] sm:text-5xl">
                One dependable path from source systems to useful answers.
              </h2>
              <div className="mt-6 space-y-4 text-base leading-7 text-[#68716F]">
                <p>
                  A reliable platform brings source data together, gives it a
                  well-defined model, and makes trusted information easy to find
                  in reports and analysis.
                </p>
                <p>
                  We design pipelines and schemas for the way data is produced
                  and consumed, with quality checks and ownership considered
                  throughout the process.
                </p>
                <p className="border-l-2 border-[#D9793F] py-1 pl-4 font-display text-lg font-semibold leading-relaxed text-[#16222B] sm:text-xl">
                  Built for decision-makers and engineers alike, not just raw tables.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
    id="approaches"
    className="scroll-mt-32 border-t border-[#E8DECE] bg-[#FBF7F0] px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
  >
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-6 border-b border-[#E8DECE] pb-9 md:grid-cols-2 md:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A94825]">
                  Data &amp; analytics approaches
                </p>
                <h2 className="mt-4 max-w-2xl font-display text-3xl font-bold leading-tight tracking-[-0.045em] sm:text-5xl">
                  Match the analytics pattern to the business need.
                </h2>
              </div>
              <p className="max-w-xl text-base leading-7 text-[#68716F] md:justify-self-end sm:text-lg">
                The right platform is the one that makes important information
                dependable, understandable, and available to the people who need it.
              </p>
            </div>

            <div className="mt-3 hidden grid-cols-[0.85fr_1.15fr_1fr] gap-8 py-4 text-xs font-semibold uppercase tracking-[0.1em] text-[#8A8177] md:grid">
              <span>Approach</span>
              <span>What it means</span>
              <span>When to choose it</span>
            </div>
            <div className="divide-y divide-[#E8DECE] border-y border-[#E8DECE]">
              {approaches.map((approach, index) => <article
    key={approach.name}
    className="grid gap-4 py-7 md:grid-cols-[0.85fr_1.15fr_1fr] md:gap-8 lg:py-9"
  >
                  <div>
                    <span className="font-mono text-xs text-[#A94825]">0{index + 1}</span>
                    <h3 className="mt-2 font-display text-xl font-semibold leading-snug tracking-[-0.025em] sm:text-2xl">
                      {approach.name}
                    </h3>
                  </div>
                  <div>
                    <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#A94825] md:hidden">
                      What it means
                    </p>
                    <p className="leading-7 text-[#68716F]">{approach.description}</p>
                  </div>
                  <div>
                    <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#A94825] md:hidden">
                      When to choose it
                    </p>
                    <p className="leading-7 text-[#68716F]">{approach.when}</p>
                  </div>
                </article>)}
            </div>
          </div>
        </section>

        <section className="border-t border-[#E8DECE] px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-6 md:grid-cols-2 md:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A94825]">
                  What the platform makes possible
                </p>
                <h2 className="mt-4 max-w-2xl font-display text-3xl font-bold leading-tight tracking-[-0.045em] sm:text-5xl">
                  Turn scattered information into a shared business picture.
                </h2>
              </div>
              <p className="max-w-xl text-base leading-7 text-[#68716F] md:justify-self-end sm:text-lg">
                Good analytics depends on more than a dashboard. It needs
                dependable connections, clear definitions, and thoughtful
                access for the people who use the data.
              </p>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
    {
      number: "01",
      title: "Bring sources together",
      description: "Connect business applications, finance and operations systems, files, and APIs into a traceable data flow."
    },
    {
      number: "02",
      title: "Model for the business",
      description: "Organise data around useful domains, shared definitions, and the questions teams need to answer."
    },
    {
      number: "03",
      title: "Make quality visible",
      description: "Add validation, freshness checks, and clear ownership so teams can understand where information comes from."
    },
    {
      number: "04",
      title: "Deliver useful insight",
      description: "Present governed measures through Power BI reports and carefully scoped conversational analytics."
    }
  ].map((capability) => <article
    key={capability.number}
    className="group rounded-xl border border-[#E8DECE] bg-white p-5 transition duration-200 hover:-translate-y-1 hover:border-[#D9793F] hover:bg-[#FFF8F0] hover:shadow-lg hover:shadow-[#5B4636]/5"
  >
                  <span className="font-mono text-xs text-[#A94825]">
                    {capability.number}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-[#16222B] transition-colors group-hover:text-[#A94825]">
                    {capability.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[#68716F]">
                    {capability.description}
                  </p>
                </article>)}
            </div>
          </div>
        </section>

        <section
    id="tech-delivery"
    className="scroll-mt-32 bg-[#141413] px-4 py-16 text-[#FFFBF5] sm:px-6 sm:py-24 lg:px-8"
  >
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-7 border-b border-white/15 pb-10 md:grid-cols-2 md:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E8A16E]">
                  Tech &amp; delivery
                </p>
                <h2 className="mt-4 max-w-2xl font-display text-3xl font-bold leading-tight tracking-[-0.045em] sm:text-5xl">
                  What your technical and data team will want to know.
                </h2>
              </div>
              <p className="max-w-xl text-base leading-7 text-white/65 md:justify-self-end sm:text-lg">
                Clear boundaries, dependable information, and a delivery plan
                your team can understand and review.
              </p>
            </div>
            <div className="divide-y divide-white/15">
              {teamQuestions.map((item) => <article
    key={item.number}
    className="grid gap-3 py-6 sm:grid-cols-[72px_0.85fr_1.15fr] sm:gap-8 sm:py-8"
  >
                  <span className="font-mono text-sm text-[#E8A16E]">{item.number}</span>
                  <h3 className="font-display text-xl font-semibold tracking-[-0.02em] sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="max-w-2xl leading-7 text-white/65">{item.detail}</p>
                </article>)}
            </div>
          </div>
        </section>

        <section
    id="leaders"
    className="scroll-mt-32 px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
  >
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-8 rounded-2xl border border-[#E8DECE] bg-[#F5EEE4] p-6 sm:p-9 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-14">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A94825]">
                  For leaders &amp; teams
                </p>
                <h2 className="mt-4 max-w-xl font-display text-3xl font-bold leading-tight tracking-[-0.045em] sm:text-4xl">
                  Start with the reports that can change a decision.
                </h2>
              </div>
              <div className="space-y-4 text-base leading-7 text-[#68716F]">
                <p>
                  Begin with a small number of high-impact questions. Agree on
                  definitions, validate the underlying data, and give people a
                  report they can act on.
                </p>
                <p>
                  Then expand carefully as teams build confidence and new needs
                  become clear. This keeps the platform useful without making
                  every decision depend on a large initial build.
                </p>
              </div>
            </div>

            <div className="mt-14">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A94825]">
                  Delivery you can review
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.045em] sm:text-4xl">
                  Decisions and progress stay visible.
                </h2>
              </div>
              <div className="mt-8 grid gap-6 sm:grid-cols-3">
                {[
    {
      title: "Visible progress",
      description: "Review working data flows and report drafts as they take shape."
    },
    {
      title: "Trusted numbers",
      description: "Agree on definitions, validation, and the sources behind key measures."
    },
    {
      title: "Clean ownership",
      description: "Keep documentation, access, and handover materials with your team."
    }
  ].map((item) => <article
    key={item.title}
    className="border-t border-[#E8DECE] pt-5"
  >
                    <h3 className="font-display text-xl font-semibold">{item.title}</h3>
                    <p className="mt-3 leading-7 text-[#68716F]">{item.description}</p>
                  </article>)}
              </div>
            </div>
          </div>
        </section>

        <section
    id="faq"
    className="scroll-mt-32 border-t border-[#E8DECE] px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
  >
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A94825]">
                FAQ
              </p>
              <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-[-0.045em] sm:text-5xl">
                Common questions
              </h2>
            </div>
            <div className="divide-y divide-[#E8DECE] border-t border-[#E8DECE]">
              {faqs.map((faq, index) => {
    const isOpen = openFaq === index;
    const answerId = `data-platform-faq-${index}`;
    return <div key={faq.question}>
                    <button
      type="button"
      aria-expanded={isOpen}
      aria-controls={answerId}
      onClick={() => setOpenFaq(isOpen ? null : index)}
      className="flex w-full items-center justify-between gap-5 py-5 text-left font-semibold text-[#16222B] transition-colors hover:text-[#A94825] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E45119]"
    >
                      {faq.question}
                      <span aria-hidden="true" className="text-xl font-normal text-[#8A8177]">
                        {isOpen ? "\u2212" : "+"}
                      </span>
                    </button>
                    {isOpen && <p id={answerId} className="max-w-3xl pb-5 leading-7 text-[#68716F]">
                        {faq.answer}
                      </p>}
                  </div>;
  })}
            </div>
          </div>
        </section>

        <section
    id="related"
    className="scroll-mt-32 border-t border-[#E8DECE] bg-[#FBF7F0] px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
  >
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A94825]">
                  Related capabilities
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.045em] sm:text-5xl">
                  Related services
                </h2>
              </div>
              <a
    href="/#services"
    className="inline-flex items-center gap-2 text-sm font-semibold text-[#16222B] transition-colors hover:text-[#A94825]"
  >
                All services <ArrowRightIcon className="h-4 w-4" />
              </a>
            </div>
            <div className="mt-9 grid gap-x-10 sm:grid-cols-2">
              {relatedServices.map((service) => <a
    key={service.title}
    href={service.href}
    className="group border-t border-[#E8DECE] py-6 transition-colors hover:border-[#C86534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A94825]"
  >
                  <h3 className="font-display text-xl font-semibold transition-colors group-hover:text-[#A94825]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#68716F]">
                    {service.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#16222B] transition-colors group-hover:text-[#A94825]">
                    Explore <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </a>)}
            </div>
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 rounded-2xl bg-[#EFDCC8] p-7 sm:p-10 md:flex-row md:items-center">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8B4529]">
                Start a conversation
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-[-0.045em] sm:text-4xl">
                Bring us your data goals and what you want to clarify.
              </h2>
              <p className="mt-3 max-w-2xl leading-7 text-[#665B51]">
                We can help identify a useful first report, understand your data
                landscape, and plan a platform that fits your team.
              </p>
            </div>
            <a
    href="/contact#project-form"
    className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#D65E2E] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#B94E26] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A94825]"
  >
              Start a project <ArrowRightIcon className="h-4 w-4" />
            </a>
          </div>
        </section>
      </main>

      <Footer isStandalonePage />
    </div>;
}
export {
  ReportingDataPlatformsPage
};
