import { useState } from "react";
import { ArrowRightIcon } from "./ServiceIcons";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";
const pageLinks = [
  { label: "Retention", href: "#retention" },
  { label: "iOS or Android", href: "#platforms" },
  { label: "Native", href: "#native" },
  { label: "For Your CTO", href: "#engineering" },
  { label: "For Startups", href: "#startups" },
  { label: "Proof", href: "#proof" },
  { label: "Questions", href: "#questions" },
  { label: "Related", href: "#related" }
];
const platformOptions = [
  {
    title: "Start with iOS",
    description: "A strong first choice when your early audience is concentrated on iPhone, or when your product depends on Apple-specific capabilities."
  },
  {
    title: "Start with Android",
    description: "A practical first release when your customers, devices, or essential workflows are primarily on Android."
  },
  {
    title: "Launch on both",
    description: "Build for both platforms when customers need to participate together or your product depends on a shared network."
  }
];
const engineeringQuestions = [
  {
    number: "01",
    title: "Technology",
    answer: "We choose native or cross-platform technology around product needs, platform capabilities, team skills, and long-term ownership."
  },
  {
    number: "02",
    title: "Quality",
    answer: "Testing covers important user journeys, supported devices, accessibility, performance, and the integrations the app relies on."
  },
  {
    number: "03",
    title: "Release",
    answer: "We prepare store listings, signing, release tracks, and review requirements, then plan a measured launch and follow-up."
  },
  {
    number: "04",
    title: "Handover",
    answer: "Your team receives the source code, practical setup notes, and the documentation needed to continue developing the product."
  }
];
const faqs = [
  {
    question: "How much does it cost to build a mobile app?",
    answer: "Cost depends on the product scope, platforms, integrations, and assurance needed. We help define a useful first release and provide a clear estimate after understanding your goals."
  },
  {
    question: "How long does mobile app development take?",
    answer: "Timelines vary with complexity and review requirements. We agree on priorities and delivery milestones early, and can shape an initial release before planning later features."
  },
  {
    question: "Do we need both iOS and Android at launch?",
    answer: "Not always. The right launch platform depends on who needs the app first and whether users on different platforms need to interact with each other."
  },
  {
    question: "Who owns the app and its source code?",
    answer: "The project is built for your product and your team. We document the work and plan handover so you can continue to operate and develop it."
  },
  {
    question: "Can you support the app after launch?",
    answer: "Yes. We can help with updates, issue resolution, store requirements, and planned improvements as your product and user feedback evolve."
  }
];
function MobileAppDevelopmentPage() {
  const [openFaq, setOpenFaq] = useState(0);
  return <div className="min-h-screen flex flex-col bg-[#FFFBF5] text-[#16222B]">
      <Navbar page="mobile-app-development" />

      <nav
    aria-label="Mobile app development sections"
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
        <section className="px-4 pb-14 pt-16 sm:px-6 sm:pb-20 sm:pt-24 lg:px-8 lg:pb-24">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-4xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A94825]">
                Mobile app development
              </p>
              <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.04] tracking-[-0.055em] text-[#16222B] sm:text-5xl lg:text-7xl">
                Mobile apps made for real life.
              </h1>
              <p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-[#68716F] sm:text-lg sm:leading-8">
                We design and build considered iOS and Android apps around your
                customers, your business, and what the product needs to do next.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
                <a
    href="/contact#project-form"
    className="inline-flex items-center gap-2 rounded-lg bg-[#E45119] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#C84417] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E45119]"
  >
                  Talk through your app <ArrowRightIcon className="h-4 w-4" />
                </a>
                <a
    href="#proof"
    className="inline-flex items-center gap-2 text-sm font-semibold text-[#16222B] underline decoration-[#B9AA98] underline-offset-4 hover:text-[#A94825]"
  >
                  Explore our approach <ArrowRightIcon className="h-4 w-4" />
                </a>
              </div>
            </div>

            <figure className="mx-auto mt-12 max-w-5xl overflow-hidden rounded-2xl border border-[#E8DECE] bg-[#16222B] shadow-xl shadow-[#16222B]/10 sm:mt-16">
              <img
    src="/mobile-app-development-hero.png"
    alt="Mobile app developer working on an app at a laptop"
    className="block aspect-[16/9] w-full object-cover object-center"
    fetchPriority="high"
  />
              <figcaption className="sr-only">
                Product design and engineering working together on a mobile app.
              </figcaption>
            </figure>
          </div>
        </section>

        <section
    aria-label="Mobile app capabilities"
    className="border-y border-[#E8DECE] px-4 py-9 sm:px-6 lg:px-8"
  >
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 sm:grid-cols-4 sm:gap-5">
            {[
    ["iOS + Android", "Choose the platforms around your audience"],
    ["Product-led", "Start with the problem users need solved"],
    ["Built to evolve", "Plan for learning after the first release"],
    ["Ready to hand over", "Keep your team in control of the code"]
  ].map(([title, description]) => <div key={title}>
                <p className="font-display text-xl font-bold tracking-[-0.04em] sm:text-2xl">
                  {title}
                </p>
                <p className="mt-2 text-xs leading-5 text-[#68716F] sm:text-sm">
                  {description}
                </p>
              </div>)}
          </div>
        </section>

        <section
    id="retention"
    className="scroll-mt-32 px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
  >
          <div className="mx-auto max-w-7xl">
            <h2 className="max-w-4xl font-display text-3xl font-bold leading-tight tracking-[-0.045em] sm:text-5xl">
              Getting an app built is one step. Making it useful every day is the work.
            </h2>
            <div className="mt-10 grid items-center gap-9 lg:grid-cols-2 lg:gap-16">
              <figure className="overflow-hidden rounded-xl border border-[#E8DECE] bg-[#F1E8DC]">
                <img
    src="/mobile-app-design.png"
    alt="A product team reviewing mobile app designs together"
    className="block aspect-[1.75] w-full object-cover"
    loading="lazy"
  />
                <figcaption className="bg-[#FFFBF5] px-3 py-2 text-sm text-[#68716F]">
                  Bring product thinking, design, and engineering together.
                </figcaption>
              </figure>
              <div className="space-y-5 text-base leading-7 text-[#68716F] sm:text-lg sm:leading-8">
                <p>
                  A successful app starts with a clear reason for someone to open
                  it. We focus on the core experience, then make sure it stays
                  dependable as people and requirements change.
                </p>
                <p>
                  We bring design and engineering into the same conversation, so
                  the interface, platform decisions, and technical foundations
                  support one product direction.
                </p>
                <p className="border-t border-[#E8DECE] pt-5 font-display text-xl font-semibold leading-snug text-[#16222B] sm:text-2xl">
                  Build for the people who will use it, not just the day it launches.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
    id="platforms"
    className="scroll-mt-32 border-t border-[#E8DECE] px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
  >
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-8 md:grid-cols-2 md:items-end">
              <h2 className="max-w-2xl font-display text-3xl font-bold leading-tight tracking-[-0.045em] sm:text-5xl">
                iOS and Android development: which comes first?
              </h2>
              <p className="max-w-xl text-base leading-7 text-[#68716F] md:justify-self-end sm:text-lg sm:leading-8">
                Start with the people you need to reach and the job your app needs
                to do. We help you choose a release path that fits both.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {platformOptions.map((option) => <article
    key={option.title}
    className="border-t border-[#E8DECE] pt-6"
  >
                  <h3 className="font-display text-xl font-semibold tracking-[-0.03em] sm:text-2xl">
                    {option.title}
                  </h3>
                  <p className="mt-3 leading-7 text-[#68716F]">
                    {option.description}
                  </p>
                </article>)}
            </div>

            <div className="mt-10 grid items-center gap-6 rounded-xl bg-[#F4F0E7] p-6 sm:p-8 lg:grid-cols-2">
              <p className="font-display text-lg font-semibold leading-relaxed text-[#16222B] sm:text-xl">
                The right first platform is the one that lets you learn from the
                customers you most need to reach.
              </p>
              <p className="leading-7 text-[#68716F] lg:pl-8">
                When your product needs both platforms, we plan for a consistent
                experience and a maintainable delivery approach from the start.
              </p>
            </div>
          </div>
        </section>

        <section
    id="native"
    className="scroll-mt-32 bg-[#15130F] px-4 py-16 text-[#FFFBF5] sm:px-6 sm:py-24 lg:px-8"
  >
          <div className="mx-auto max-w-7xl">
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F2A078]">
                  Native app development
                </p>
                <h2 className="mt-4 max-w-xl font-display text-3xl font-bold leading-tight tracking-[-0.045em] sm:text-5xl">
                  Native experiences, chosen for a reason.
                </h2>
                <p className="mt-6 max-w-xl text-base leading-7 text-white/65 sm:text-lg sm:leading-8">
                  Native apps can make sense when a product depends on platform
                  features, specialised performance, or a deeply integrated
                  device experience. Cross-platform development can be a better
                  fit when shared features and a unified release matter more.
                </p>
              </div>
              <figure className="overflow-hidden rounded-xl border border-white/10 bg-white/5">
                <img
    src="/mobile-app-experience.png"
    alt="Hands interacting with an illuminated digital interface"
    className="block aspect-[1.75] w-full object-cover"
    loading="lazy"
  />
                <figcaption className="px-4 py-3 text-sm text-white/65">
                  Choose the approach that supports the experience your app needs.
                </figcaption>
              </figure>
            </div>

            <div className="mt-12 overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-white/15 text-sm text-white/55">
                    <th scope="col" className="py-4 pr-6 font-medium">Approach</th>
                    <th scope="col" className="px-6 py-4 font-medium">What it means</th>
                    <th scope="col" className="px-6 py-4 font-medium">Consider it when</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-sm leading-6 text-white/75">
                  <tr>
                    <th scope="row" className="py-5 pr-6 font-semibold text-white">Fully native</th>
                    <td className="px-6 py-5">Separate platform-specific app implementations.</td>
                    <td className="px-6 py-5">Device capabilities or platform-specific behaviour are central.</td>
                  </tr>
                  <tr>
                    <th scope="row" className="py-5 pr-6 font-semibold text-white">Cross-platform</th>
                    <td className="px-6 py-5">A shared app codebase for multiple platforms.</td>
                    <td className="px-6 py-5">A shared product and efficient iteration are priorities.</td>
                  </tr>
                  <tr>
                    <th scope="row" className="py-5 pr-6 font-semibold text-white">Web wrapper</th>
                    <td className="px-6 py-5">A website presented inside a mobile app container.</td>
                    <td className="px-6 py-5">Only when the web experience genuinely fits the use case.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="mt-8 max-w-3xl rounded-xl bg-white/[0.07] p-5 text-sm leading-6 text-white/75 sm:text-base">
              The technology is a means to a useful product. We recommend an
              approach based on your requirements rather than treating one
              framework as the answer to every app.
            </p>
          </div>
        </section>

        <section
    id="engineering"
    className="scroll-mt-32 px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
  >
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-8 border-b border-[#E8DECE] pb-10 md:grid-cols-2 md:items-end">
              <h2 className="max-w-2xl font-display text-3xl font-bold leading-tight tracking-[-0.045em] sm:text-5xl">
                What your technical team will want to know.
              </h2>
              <p className="max-w-xl text-base leading-7 text-[#68716F] md:justify-self-end sm:text-lg sm:leading-8">
                Clear decisions on technology, testing, release, and ownership
                before the project gets underway.
              </p>
            </div>
            <div className="divide-y divide-[#E8DECE]">
              {engineeringQuestions.map((item) => <article
    key={item.number}
    className="grid gap-3 py-6 sm:grid-cols-[72px_0.7fr_1.3fr] sm:gap-8 sm:py-8"
  >
                  <span className="font-mono text-sm text-[#A94825]">{item.number}</span>
                  <h3 className="font-display text-xl font-semibold tracking-[-0.02em] sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="max-w-2xl leading-7 text-[#68716F]">{item.answer}</p>
                </article>)}
            </div>
          </div>
        </section>

        <section
    id="startups"
    className="scroll-mt-32 border-t border-[#E8DECE] bg-[#F7F0E7] px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
  >
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A94825]">
                For startups
              </p>
              <h2 className="mt-4 max-w-xl font-display text-3xl font-bold leading-tight tracking-[-0.045em] sm:text-5xl">
                Start with the smallest version that proves the idea.
              </h2>
            </div>
            <div className="space-y-5 text-base leading-7 text-[#68716F] sm:text-lg sm:leading-8">
              <p>
                A first release should help answer a real product question, not
                try to anticipate every feature your business may need later.
              </p>
              <p>
                We work with you to prioritise the core user journey, make
                platform decisions early, and leave room to respond to what you
                learn after release.
              </p>
              <a
    href="/contact#project-form"
    className="inline-flex items-center gap-2 font-semibold text-[#16222B] underline decoration-[#B9AA98] underline-offset-4 hover:text-[#A94825]"
  >
                Discuss your first release <ArrowRightIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>

        <section
    id="proof"
    className="scroll-mt-32 bg-[#15130F] px-4 py-16 text-[#FFFBF5] sm:px-6 sm:py-24 lg:px-8"
  >
          <div className="mx-auto max-w-7xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F2A078]">
              Delivery you can review
            </p>
            <h2 className="mt-4 max-w-2xl font-display text-3xl font-bold leading-tight tracking-[-0.045em] sm:text-5xl">
              A mobile product built with your team, not behind a curtain.
            </h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-3">
              {[
    ["Visible progress", "Review working product increments and raise questions throughout delivery."],
    ["Release confidence", "Prepare and test key user journeys before the app reaches customers."],
    ["Clear ownership", "Keep access to the code, project context, and handover materials."]
  ].map(([title, description]) => <article key={title} className="border-t border-white/15 pt-5">
                  <h3 className="font-display text-xl font-semibold">{title}</h3>
                  <p className="mt-3 leading-7 text-white/65">{description}</p>
                </article>)}
            </div>
          </div>
        </section>

        <section
    id="questions"
    className="scroll-mt-32 px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
  >
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
            <h2 className="font-display text-3xl font-bold leading-tight tracking-[-0.045em] sm:text-5xl">
              Common questions
            </h2>
            <div className="divide-y divide-[#E8DECE] border-t border-[#E8DECE]">
              {faqs.map((faq, index) => {
    const isOpen = openFaq === index;
    const answerId = `mobile-app-faq-${index}`;
    return <div key={faq.question}>
                    <button
      type="button"
      aria-expanded={isOpen}
      aria-controls={answerId}
      onClick={() => setOpenFaq(isOpen ? null : index)}
      className="flex w-full items-center justify-between gap-5 py-5 text-left font-semibold text-[#16222B] hover:text-[#A94825] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E45119]"
    >
                      {faq.question}
                      <span aria-hidden="true" className="text-xl font-normal text-[#68716F]">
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
    className="scroll-mt-32 border-t border-[#E8DECE] px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
  >
          <div className="mx-auto max-w-7xl">
            <h2 className="font-display text-3xl font-bold tracking-[-0.045em] sm:text-5xl">
              Related services
            </h2>
            <div className="mt-9 grid gap-x-10 sm:grid-cols-2">
              {[
    ["Application Development", "Custom software and connected business systems.", "/application-development"],
    ["UI/UX Design", "Useful interfaces shaped around real people and tasks.", "/#services"],
    ["AI Solutions", "Practical AI features for web and mobile products.", "/ai-solutions"],
    ["Application Maintenance", "Support and improvements for software already in use.", "/#services"]
  ].map(([title, description, href]) => <a
    key={title}
    href={href}
    className="border-t border-[#E8DECE] py-6 transition-colors hover:text-[#A94825]"
  >
                  <h3 className="font-display text-xl font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#68716F]">{description}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold">
                    Explore <ArrowRightIcon className="h-4 w-4" />
                  </span>
                </a>)}
            </div>
          </div>
        </section>

        <section className="px-4 py-16 text-center sm:px-6 sm:py-24 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="font-display text-3xl font-bold leading-tight tracking-[-0.045em] sm:text-5xl">
              Bring us your app idea and what you want it to change.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#68716F] sm:text-lg">
              We can help you shape the first release, choose a platform, and
              plan a path from concept to launch.
            </p>
            <a
    href="/contact#project-form"
    className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#E45119] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#C84417] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E45119]"
  >
              Let&apos;s discuss your app <ArrowRightIcon className="h-4 w-4" />
            </a>
          </div>
        </section>
      </main>

      <Footer isStandalonePage />
    </div>;
}
export {
  MobileAppDevelopmentPage
};
