import { useState } from "react";
import { SOLUTIONS } from "../data/nklContent";
import { ArrowRightIcon } from "./ServiceIcons";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";
const pageLinks = [
  { label: "The Challenge", href: "#challenge" },
  { label: "What We Build", href: "#capabilities" },
  { label: "Our Approach", href: "#approach" },
  { label: "Selected Work", href: "#work" },
  { label: "FAQs", href: "#faqs" }
];
const capabilities = [
  {
    number: "01",
    title: "Web applications",
    description: "Purpose-built browser applications for teams, customers, and partners, from internal tools to self-service portals.",
    tags: ["Customer portals", "Workflow tools", "Admin systems"]
  },
  {
    number: "02",
    title: "Business software",
    description: "Replace disconnected spreadsheets and manual handoffs with software that reflects the way your business actually operates.",
    tags: ["Operations", "Approvals", "Automation"]
  },
  {
    number: "03",
    title: "Integrations & APIs",
    description: "Connect your existing platforms with dependable APIs and clear data flows, so important information stays in sync.",
    tags: ["REST APIs", "Cloud services", "Data connections"]
  }
];
const approachSteps = [
  {
    number: "01",
    title: "Start with the problem",
    description: "We map the people, processes, and constraints behind the request, then agree on what a useful result looks like."
  },
  {
    number: "02",
    title: "Shape the right solution",
    description: "We define the experience, system boundaries, integrations, and delivery plan before committing to a build."
  },
  {
    number: "03",
    title: "Build in visible steps",
    description: "Your team reviews working software throughout development, with testing and feedback built into each milestone."
  },
  {
    number: "04",
    title: "Launch and keep improving",
    description: "We prepare the release, share knowledge with your team, and can continue supporting the application after launch."
  }
];
const faqs = [
  {
    question: "How long does a custom application take to build?",
    answer: "It depends on the workflows, integrations, and level of assurance required. After discovery, we provide a phased scope and a realistic timeline, including the earliest useful release."
  },
  {
    question: "Can you connect to our existing systems?",
    answer: "Yes. We assess the available APIs and data flows early, then design and test integrations around the systems your team already uses."
  },
  {
    question: "Will our team be able to maintain the application?",
    answer: "We build for clarity and handover. We can document the system, walk your team through how it works, and discuss ongoing support that fits your needs."
  },
  {
    question: "Do we need a complete specification before we start?",
    answer: "No. We can begin with the business challenge and what you know today. Discovery helps turn that into a shared scope, priorities, and technical plan."
  },
  {
    question: "Can you improve an application we already have?",
    answer: "We can review an existing product, identify the highest-impact improvements, and plan enhancements or modernisation without assuming a full rebuild is necessary."
  }
];
function ApplicationDevelopmentPage() {
  const [openFaq, setOpenFaq] = useState(0);
  return <div className="min-h-screen flex flex-col bg-[#FFFBF5] text-[#16222B]">
      <Navbar page="application-development" />

      <nav
    aria-label="Application development sections"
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
            Discuss a project <ArrowRightIcon className="h-4 w-4" />
          </a>
        </div>
      </nav>

      <main className="flex-1">
        <section className="px-4 pb-14 pt-14 sm:px-6 sm:pb-20 sm:pt-20 lg:px-8 lg:pb-24">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-4xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A94825]">
                Custom software, built around your business
              </p>
              <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.04] tracking-[-0.055em] text-[#16222B] sm:text-5xl lg:text-7xl">
                Application development that moves work forward.
              </h1>
              <p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-[#68716F] sm:text-lg sm:leading-8">
                From customer portals to complex business platforms, we design and
                engineer useful software around real workflows, existing systems, and
                the people who rely on them.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
                <a
    href="/contact#project-form"
    className="inline-flex items-center gap-2 rounded-lg bg-[#E45119] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#C84417] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E45119]"
  >
                  Talk through your project <ArrowRightIcon className="h-4 w-4" />
                </a>
                <a
    href="#approach"
    className="inline-flex items-center gap-2 text-sm font-semibold text-[#16222B] underline decoration-[#B9AA98] underline-offset-4 hover:text-[#A94825]"
  >
                  See how we work <ArrowRightIcon className="h-4 w-4" />
                </a>
              </div>
            </div>

            <figure className="mx-auto mt-12 max-w-5xl overflow-hidden rounded-2xl border border-[#E8DECE] bg-[#10283A] shadow-xl shadow-[#16222B]/10 sm:mt-16">
              <img
    src="/application-development-team.png"
    alt="Software team reviewing application code and data"
    className="block h-auto max-h-[620px] w-full object-contain object-center"
    fetchPriority="high"
    decoding="async"
  />
              <figcaption className="sr-only">
                Practical applications designed around the way your team works.
              </figcaption>
            </figure>
          </div>
        </section>

        <section
    id="challenge"
    className="scroll-mt-32 border-t border-[#E8DECE] px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
  >
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center lg:gap-20">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A94825]">
                The challenge
              </p>
              <h2 className="mt-4 max-w-xl font-display text-3xl font-bold leading-tight tracking-[-0.045em] sm:text-5xl">
                Your business is not a template. Your software shouldn&apos;t be either.
              </h2>
              <figure className="mt-8 overflow-hidden rounded-xl border border-[#E8DECE] bg-[#10283A]">
                <img
    src="/application-development-api.png"
    alt="Connected application and API integration interface"
    className="block aspect-[645/360] w-full object-cover"
    loading="lazy"
    decoding="async"
  />
                <figcaption className="bg-[#FFFBF5] px-3 py-2 text-sm text-[#68716F]">
                  Clear interfaces help people make confident decisions.
                </figcaption>
              </figure>
            </div>
            <div className="space-y-5 text-base leading-7 text-[#68716F] sm:text-lg sm:leading-8">
              <p>
                Off-the-shelf tools can be a great fit, until important work gets
                trapped between systems, teams, and manual workarounds.
              </p>
              <p>
                We build custom applications when a tailored workflow, connected data,
                or a better customer experience can make a meaningful difference.
                Every feature has a purpose; every integration has a clear job.
              </p>
              <p>
                The result is software that fits into your operation and can adapt as
                your business changes, rather than another tool your team has to work
                around.
              </p>
              <div className="border-t border-[#E8DECE] pt-5">
                <p className="font-display text-xl font-semibold leading-snug text-[#16222B] sm:text-2xl">
                  Start with the outcome. Build only what gets you closer to it.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
    id="capabilities"
    className="scroll-mt-32 bg-[#F7F0E7] px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
  >
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-6 border-b border-[#E3D8C9] pb-10 md:grid-cols-2 md:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A94825]">
                  What we build
                </p>
                <h2 className="mt-4 max-w-2xl font-display text-3xl font-bold leading-tight tracking-[-0.045em] sm:text-5xl">
                  Software for the work that matters most.
                </h2>
              </div>
              <p className="max-w-xl text-base leading-7 text-[#68716F] md:justify-self-end sm:text-lg sm:leading-8">
                We bring product thinking, design, and engineering together to solve
                operational challenges and create better digital experiences.
              </p>
            </div>

            <div className="divide-y divide-[#E3D8C9]">
              {capabilities.map((capability) => <article
    key={capability.number}
    className="grid gap-5 py-8 md:grid-cols-[72px_0.85fr_1.15fr] md:items-start md:gap-8 lg:py-10"
  >
                  <span className="font-mono text-sm text-[#A94825]">
                    {capability.number}
                  </span>
                  <h3 className="font-display text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
                    {capability.title}
                  </h3>
                  <div>
                    <p className="max-w-2xl leading-7 text-[#68716F]">
                      {capability.description}
                    </p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {capability.tags.map((tag) => <li
    key={tag}
    className="rounded-full border border-[#D8C8B5] px-3 py-1.5 text-xs font-medium text-[#53606D]"
  >
                          {tag}
                        </li>)}
                    </ul>
                  </div>
                </article>)}
            </div>
          </div>
        </section>

        <section
    id="approach"
    className="scroll-mt-32 px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
  >
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-8 md:grid-cols-2 md:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A94825]">
                  Our approach
                </p>
                <h2 className="mt-4 max-w-2xl font-display text-3xl font-bold leading-tight tracking-[-0.045em] sm:text-5xl">
                  From first conversation to software your team can own.
                </h2>
              </div>
              <p className="max-w-xl text-base leading-7 text-[#68716F] md:justify-self-end sm:text-lg sm:leading-8">
                A collaborative delivery process keeps decisions visible and gives
                your team a clear view of what is being built and why.
              </p>
            </div>
            <ol className="mt-12 divide-y divide-[#E8DECE] border-y border-[#E8DECE]">
              {approachSteps.map((step) => <li
    key={step.number}
    className="grid gap-4 py-6 sm:grid-cols-[72px_0.8fr_1.2fr] sm:items-start sm:gap-8 sm:py-8"
  >
                  <span className="font-mono text-sm text-[#A94825]">{step.number}</span>
                  <h3 className="font-display text-xl font-semibold tracking-[-0.02em] sm:text-2xl">
                    {step.title}
                  </h3>
                  <p className="max-w-2xl leading-7 text-[#68716F]">{step.description}</p>
                </li>)}
            </ol>
          </div>
        </section>

        <section
    id="work"
    className="scroll-mt-32 bg-[#16222B] px-4 py-16 text-[#FFFBF5] sm:px-6 sm:py-24 lg:px-8"
  >
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-6 border-b border-white/15 pb-10 md:grid-cols-2 md:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F2A078]">
                  Selected work
                </p>
                <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-[-0.045em] sm:text-5xl">
                  Useful software. Measurable outcomes.
                </h2>
              </div>
              <p className="max-w-xl text-base leading-7 text-white/65 md:justify-self-end sm:text-lg sm:leading-8">
                A look at the kinds of operational and customer challenges custom
                applications can help address.
              </p>
            </div>
            <div className="divide-y divide-white/15">
              {SOLUTIONS.map((solution) => <article
    key={solution.id}
    className="grid gap-6 py-8 sm:py-10 md:grid-cols-[0.8fr_1.2fr] md:gap-12"
  >
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F2A078]">
                      {solution.category}
                    </p>
                    <h3 className="mt-3 font-display text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
                      {solution.name}
                    </h3>
                    <p className="mt-2 text-sm text-white/55">{solution.clientSector}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {solution.stack.map((item) => <span
    key={item}
    className="rounded-full border border-white/20 px-3 py-1 text-xs text-white/75"
  >
                          {item}
                        </span>)}
                    </div>
                  </div>
                  <div className="space-y-4">
                    <p className="leading-7 text-white/70">{solution.problem}</p>
                    <p className="leading-7 text-white/70">
                      {solution.architectureSummary}
                    </p>
                    <p className="border-l-2 border-[#F2A078] pl-4 font-semibold text-[#FFFBF5]">
                      {solution.outcomeMetric}
                      <span className="mt-1 block text-sm font-normal text-white/55">
                        {solution.outcomeDetail}
                      </span>
                    </p>
                  </div>
                </article>)}
            </div>
          </div>
        </section>

        <section
    id="faqs"
    className="scroll-mt-32 px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
  >
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A94825]">
                FAQs
              </p>
              <h2 className="mt-4 max-w-md font-display text-3xl font-bold leading-tight tracking-[-0.045em] sm:text-5xl">
                Good questions, clear answers.
              </h2>
              <p className="mt-5 max-w-md leading-7 text-[#68716F]">
                Every project is different. Here are a few things teams often ask
                before getting started.
              </p>
            </div>
            <div className="border-t border-[#E3D8C9]">
              {faqs.map((faq, index) => {
    const isOpen = openFaq === index;
    const answerId = `application-faq-answer-${index}`;
    return <div key={faq.question} className="border-b border-[#E3D8C9]">
                    <button
      type="button"
      aria-expanded={isOpen}
      aria-controls={answerId}
      onClick={() => setOpenFaq(isOpen ? null : index)}
      className="flex w-full items-center justify-between gap-6 py-5 text-left font-semibold text-[#16222B] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#E45119] sm:py-6"
    >
                      <span>{faq.question}</span>
                      <span
      aria-hidden="true"
      className="text-xl font-normal text-[#A94825]"
    >
                        {isOpen ? "\u2212" : "+"}
                      </span>
                    </button>
                    <div id={answerId} hidden={!isOpen}>
                      <p className="max-w-2xl pb-6 pr-8 leading-7 text-[#68716F]">
                        {faq.answer}
                      </p>
                    </div>
                  </div>;
  })}
            </div>
          </div>
        </section>

        <section className="bg-[#F7F0E7] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 border-y border-[#E3D8C9] py-10 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A94825]">
                A good next step
              </p>
              <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold leading-tight tracking-[-0.04em] sm:text-4xl">
                Tell us what your application needs to make easier.
              </h2>
              <p className="mt-3 max-w-2xl leading-7 text-[#68716F]">
                We&apos;ll help you explore the right scope, a sensible delivery plan,
                and what to do next.
              </p>
            </div>
            <a
    href="/contact#project-form"
    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#E45119] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#C84417] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E45119]"
  >
              Start a conversation <ArrowRightIcon className="h-4 w-4" />
            </a>
          </div>
          <div className="mx-auto mt-10 grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
    ["Mobile App Development", "/#services"],
    ["Reporting & Data Platforms", "/#services"],
    ["Application Maintenance", "/#services"]
  ].map(([title, href]) => <a
    key={title}
    href={href}
    className="group border-t border-[#DCCDBB] py-4 font-display text-lg font-semibold text-[#16222B] transition-colors hover:text-[#A94825]"
  >
                {title}
                <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">
                  →
                </span>
              </a>)}
          </div>
        </section>
      </main>

      <Footer isStandalonePage />
    </div>;
}
export {
  ApplicationDevelopmentPage
};
