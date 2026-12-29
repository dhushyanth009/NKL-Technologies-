import { useState } from "react";
import { ArrowRightIcon } from "./ServiceIcons";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";
function ServiceDetailTemplate({ config }) {
  const [openFaq, setOpenFaq] = useState(0);
  const pageLinks = [
    { label: "Overview", href: "#overview" },
    { label: "Capabilities", href: "#capabilities" },
    { label: "Approach", href: "#approach" },
    { label: "FAQ", href: "#faq" },
    { label: "Related", href: "#related" }
  ];
  return <div className="min-h-screen flex flex-col bg-[#FFFBF5] text-[#16222B]">
      <Navbar page={config.id} />

      <nav
    aria-label={`${config.label} sections`}
    className="sticky top-16 z-30 border-b border-[#E8DECE] bg-[#FFFBF5]/95 backdrop-blur-md"
  >
        <div className="mx-auto flex max-w-7xl items-center gap-6 overflow-x-auto px-4 py-3 text-sm sm:px-6 lg:gap-8 lg:px-8">
          {pageLinks.map((link) => <a
    key={link.href}
    href={link.href}
    className="shrink-0 whitespace-nowrap text-[#68716F] transition-colors hover:text-[#A94825]"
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
        <section id="overview" className="scroll-mt-32 px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.17em] text-[#A94825]">
                {config.label} · NKL Technologies
              </p>
              <h1 className="mt-5 max-w-2xl font-display text-4xl font-extrabold leading-[1.04] tracking-[-0.055em] sm:text-5xl lg:text-6xl">
                {config.title}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-7 text-[#68716F] sm:text-lg sm:leading-8">
                {config.intro}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
                <a
    href="/contact#project-form"
    className="inline-flex items-center gap-2 rounded-lg bg-[#D65E2E] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#B94E26]"
  >
                  Start a project <ArrowRightIcon className="h-4 w-4" />
                </a>
                <a
    href="#capabilities"
    className="inline-flex items-center gap-2 text-sm font-semibold text-[#16222B] underline decoration-[#B9AA98] underline-offset-4 hover:text-[#A94825]"
  >
                  Explore capabilities <ArrowRightIcon className="h-4 w-4" />
                </a>
              </div>
              <a
    href="/#services"
    className="mt-7 inline-flex items-center gap-2 text-xs font-medium text-[#68716F] hover:text-[#A94825]"
  >
                <span aria-hidden="true">←</span> Back to all services
              </a>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-[#E2D5C4] bg-[#EEE4D4] shadow-xl shadow-[#4D3A2A]/10">
              <img
    src={config.image}
    alt={config.imageAlt}
    className="block h-auto w-full object-contain"
    fetchPriority="high"
    decoding="async"
  />
              <div className="absolute inset-x-5 bottom-5 rounded-xl border border-white/15 bg-[#16222B]/92 p-4 text-white backdrop-blur-sm sm:inset-x-7 sm:bottom-7">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E8A16E]">
                  Delivery focus
                </p>
                <p className="mt-1 text-sm font-medium sm:text-base">{config.label} built around measurable outcomes</p>
              </div>
            </div>
          </div>
        </section>

        <section id="capabilities" className="scroll-mt-32 border-t border-[#E8DECE] bg-[#FBF7F0] px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A94825]">
                  The challenge
                </p>
                <h2 className="mt-4 max-w-xl font-display text-3xl font-bold leading-tight tracking-[-0.045em] sm:text-5xl">
                  {config.challengeTitle}
                </h2>
                {config.secondaryImage && <figure className="mt-6 overflow-hidden rounded-xl border border-[#E8DECE] bg-[#EAF1F4]">
                    <img
    src={config.secondaryImage}
    alt={config.secondaryImageAlt ?? config.label}
    className="block h-auto w-full object-contain"
    loading="lazy"
    decoding="async"
  />
                  </figure>}
              </div>
              <div className="space-y-4 text-base leading-7 text-[#68716F] sm:text-lg">
                {config.challenge.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {config.supportingDetails && <div className="pt-3">
                    <h3 className="font-display text-xl font-semibold tracking-[-0.025em] text-[#16222B]">
                      What your team gets
                    </h3>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      {config.supportingDetails.map((detail) => <article
    key={detail.heading}
    className="rounded-xl border border-[#E8DECE] bg-white p-4"
  >
                          <h4 className="text-sm font-semibold text-[#16222B]">{detail.heading}</h4>
                          <p className="mt-2 text-sm leading-6 text-[#68716F]">{detail.description}</p>
                        </article>)}
                    </div>
                  </div>}
              </div>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {config.capabilities.map((capability, index) => <article
    key={capability.title}
    className="group rounded-xl border border-[#E8DECE] bg-white p-6 transition duration-200 hover:-translate-y-1 hover:border-[#D9793F] hover:shadow-lg hover:shadow-[#5B4636]/5"
  >
                  <span className="font-mono text-xs text-[#A94825]">0{index + 1}</span>
                  <h3 className="mt-4 font-display text-xl font-semibold leading-snug group-hover:text-[#A94825]">
                    {capability.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[#68716F]">{capability.description}</p>
                </article>)}
            </div>
          </div>
        </section>

        <section id="approach" className="scroll-mt-32 bg-[#141413] px-4 py-16 text-[#FFFBF5] sm:px-6 sm:py-24 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-7 border-b border-white/15 pb-10 md:grid-cols-2 md:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E8A16E]">
                  How we work
                </p>
                <h2 className="mt-4 max-w-2xl font-display text-3xl font-bold leading-tight tracking-[-0.045em] sm:text-5xl">
                  Clear steps, visible progress, and no unnecessary surprises.
                </h2>
              </div>
              <p className="max-w-xl text-base leading-7 text-white/65 md:justify-self-end sm:text-lg">
                We make priorities, risks, decisions, and delivery status easy for your team to review.
              </p>
            </div>
            <div className="divide-y divide-white/15">
              {config.process.map((item) => <article key={item.number} className="grid gap-3 py-6 sm:grid-cols-[72px_0.85fr_1.15fr] sm:gap-8 sm:py-8">
                  <span className="font-mono text-sm text-[#E8A16E]">{item.number}</span>
                  <h3 className="font-display text-xl font-semibold tracking-[-0.02em] sm:text-2xl">{item.title}</h3>
                  <p className="max-w-2xl leading-7 text-white/65">{item.detail}</p>
                </article>)}
            </div>
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="rounded-2xl bg-[#EFDCC8] p-7 sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8B4529]">
                A practical first step
              </p>
              <h2 className="mt-4 max-w-3xl font-display text-3xl font-bold leading-tight tracking-[-0.045em] sm:text-5xl">
                Tell us what needs to change, improve, or become more dependable.
              </h2>
              <a
    href="/contact#project-form"
    className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#D65E2E] px-5 py-3 text-sm font-semibold text-white hover:bg-[#B94E26]"
  >
                Discuss your project <ArrowRightIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>

        <section id="faq" className="scroll-mt-32 border-t border-[#E8DECE] px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A94825]">FAQ</p>
              <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-[-0.045em] sm:text-5xl">
                Common questions
              </h2>
            </div>
            <div className="divide-y divide-[#E8DECE] border-t border-[#E8DECE]">
              {config.faqs.map((faq, index) => {
    const isOpen = openFaq === index;
    const answerId = `${config.id}-faq-${index}`;
    return <div key={faq.question}>
                    <button
      type="button"
      aria-expanded={isOpen}
      aria-controls={answerId}
      onClick={() => setOpenFaq(isOpen ? null : index)}
      className="flex w-full items-center justify-between gap-5 py-5 text-left font-semibold text-[#16222B] hover:text-[#A94825]"
    >
                      {faq.question}
                      <span aria-hidden="true" className="text-xl font-normal text-[#8A8177]">{isOpen ? "\u2212" : "+"}</span>
                    </button>
                    {isOpen && <p id={answerId} className="max-w-3xl pb-5 leading-7 text-[#68716F]">{faq.answer}</p>}
                  </div>;
  })}
            </div>
          </div>
        </section>

        <section id="related" className="scroll-mt-32 border-t border-[#E8DECE] bg-[#FBF7F0] px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A94825]">Related capabilities</p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.045em] sm:text-5xl">Related services</h2>
              </div>
              <a href="/#services" className="inline-flex items-center gap-2 text-sm font-semibold text-[#16222B] hover:text-[#A94825]">
                All services <ArrowRightIcon className="h-4 w-4" />
              </a>
            </div>
            <div className="mt-9 grid gap-x-10 sm:grid-cols-2">
              {config.related.map((service) => <a key={service.title} href={service.href} className="group border-t border-[#E8DECE] py-6 hover:border-[#C86534]">
                  <h3 className="font-display text-xl font-semibold group-hover:text-[#A94825]">{service.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#68716F]">{service.description}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#16222B] group-hover:text-[#A94825]">
                    Explore <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </a>)}
            </div>
          </div>
        </section>
      </main>

      <Footer isStandalonePage />
    </div>;
}
export {
  ServiceDetailTemplate
};
