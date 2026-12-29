import { useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  BarChart3,
  Bot,
  Code2,
  Factory,
  GraduationCap,
  HeartPulse,
  House,
  Landmark,
  Megaphone,
  MessageCircle,
  Plug,
  RefreshCw,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
  Users
} from "lucide-react";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";
import { TiltCard } from "./TiltCard";
const AI_SERVICES = [
  {
    title: "AI chatbots & virtual assistants",
    description: "Give customers and teams a helpful first response with assistants grounded in your approved business information.",
    icon: MessageCircle,
    iconStyle: "bg-[#E8EEFF] text-[#526AE4]"
  },
  {
    title: "Business process automation",
    description: "Reduce repetitive work by connecting AI to the workflows and tools your team already uses.",
    icon: RefreshCw,
    iconStyle: "bg-[#E5F6F0] text-[#21A77A]"
  },
  {
    title: "Custom AI applications",
    description: "Build focused AI features into secure web and mobile applications designed around your users.",
    icon: Code2,
    iconStyle: "bg-[#F0E9FF] text-[#8A58E8]"
  },
  {
    title: "Data analytics & forecasting",
    description: "Bring business data into clearer view with useful reporting, pattern analysis, and forecasts.",
    icon: BarChart3,
    iconStyle: "bg-[#E3F4FC] text-[#2794C8]"
  },
  {
    title: "AI integrations",
    description: "Connect carefully selected AI capabilities with your existing apps, platforms, and data sources.",
    icon: Plug,
    iconStyle: "bg-[#FFF0E7] text-[#F07838]"
  },
  {
    title: "AI content workflows",
    description: "Help teams draft, review, and organise content with human approval built into the process.",
    icon: Megaphone,
    iconStyle: "bg-[#FCE9F0] text-[#DD5A8B]"
  }
];
const DELIVERY_STEPS = [
  {
    number: "01",
    title: "Discover",
    description: "We learn how your team works, identify a useful opportunity, and agree on how success will be measured."
  },
  {
    number: "02",
    title: "Design",
    description: "We map the experience, data needs, integrations, and safeguards before development begins."
  },
  {
    number: "03",
    title: "Build",
    description: "We create a focused solution, test it with real workflows, and refine it with your team."
  },
  {
    number: "04",
    title: "Launch & support",
    description: "We help deploy, monitor, and improve the solution as your needs and feedback evolve."
  }
];
const INDUSTRIES = [
  { title: "Retail & e-commerce", icon: ShoppingBag },
  { title: "Healthcare", icon: HeartPulse },
  { title: "Finance & insurance", icon: Landmark },
  { title: "Manufacturing", icon: Factory },
  { title: "Education", icon: GraduationCap },
  { title: "Real estate", icon: House },
  { title: "Logistics", icon: Truck },
  { title: "Professional services", icon: Users }
];
function AiSolutionsPage() {
  const [activeDeliveryStep, setActiveDeliveryStep] = useState(0);
  const cyclistRef = useRef(null);
  const handleProcessPointerMove = (event) => {
    if (event.pointerType === "touch") {
      return;
    }
    const bounds = event.currentTarget.getBoundingClientRect();
    const pointerPosition = (event.clientX - bounds.left) / bounds.width * 100;
    const nextPosition = Math.min(80, Math.max(3.5, pointerPosition));
    const progress = (nextPosition - 3.5) / (80 - 3.5);
    cyclistRef.current?.style.setProperty("left", `${nextPosition}%`);
    setActiveDeliveryStep(Math.round(progress * (DELIVERY_STEPS.length - 1)));
  };
  const resetProcessPointer = () => {
    cyclistRef.current?.style.setProperty("left", "3.5%");
    setActiveDeliveryStep(0);
  };
  return <div className="min-h-screen flex flex-col bg-[#FFFBF5] text-[#16222B]">
      <Navbar page="ai-solutions" />

      <main className="flex-1">
        <section
    id="home"
    className="relative overflow-hidden bg-[#101522] text-white"
  >
          <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 opacity-30"
    style={{
      backgroundImage: "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
      backgroundSize: "56px 56px",
      maskImage: "linear-gradient(to right, transparent, black)"
    }}
  />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-14 lg:pb-24">
            <nav aria-label="Breadcrumb" className="mb-9 text-sm text-white/55">
              <a href="/#home" className="hover:text-white transition-colors">
                Home
              </a>
              <span className="px-2.5 text-white/30" aria-hidden="true">
                /
              </span>
              <span className="text-white/85">AI Solutions</span>
            </nav>

            <div className="grid items-center gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
              <div className="max-w-2xl">
                <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-[11px] font-bold tracking-[0.2em] text-[#C2C9FF]">
                  <Sparkles className="h-3.5 w-3.5 text-[#FF8A4B]" aria-hidden="true" />
                  AI SOLUTIONS
                </p>
                <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.08] tracking-[-0.045em] sm:text-5xl lg:text-[3.65rem]">
                  Smarter business,
                  <span className="block bg-gradient-to-r from-[#FF965F] to-[#F7C0A2] bg-clip-text text-transparent">
                    simplified.
                  </span>
                </h1>
                <p className="mt-6 max-w-xl text-base leading-7 text-[#B8BECD] sm:text-lg sm:leading-8">
                  Practical AI tools can help answer customer questions, process
                  documents, reduce repetitive admin, and surface useful patterns in
                  your data. We help you start with one clear use case, validate it,
                  and grow from there.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
    href="/contact"
    className="inline-flex items-center gap-2 rounded-xl bg-[#FF7538] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#FF7538]/20 transition hover:bg-[#F36328] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
  >
                    Book a free consultation
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
    href="#ai-services"
    className="inline-flex items-center gap-2 px-2 py-3 text-sm font-semibold text-white/80 transition hover:text-white"
  >
                    Explore AI services
                    <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
                <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-xs font-medium text-white/60">
                  <span className="inline-flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-[#69D8B1]" aria-hidden="true" />
                    Built around your data and safeguards
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Bot className="h-4 w-4 text-[#B6A1FF]" aria-hidden="true" />
                    Practical solutions, human-led
                  </span>
                </div>
              </div>

              <div className="relative mx-auto w-full max-w-[590px] lg:ml-auto">
                <TiltCard className="relative rounded-[26px] border border-white/15 bg-[#F8F9FC] p-3 shadow-[0_35px_100px_rgba(0,0,0,0.45)] sm:p-5">
                  <div className="flex items-center justify-between border-b border-[#E8EAF0] px-1 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#E8EAFE] text-[#556BE1]">
                        <Sparkles className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-bold text-[#202638]">NKL AI Assistant</p>
                        <p className="text-[10px] text-[#82899A]">Business workspace</p>
                      </div>
                    </div>
                    <span className="rounded-full bg-[#E7F7EF] px-2.5 py-1 text-[10px] font-semibold text-[#28845F]">
                      Ready
                    </span>
                  </div>

                  <div className="space-y-3 px-1 py-4 sm:px-3 sm:py-5">
                    <div className="ml-auto max-w-[83%] rounded-2xl rounded-br-sm bg-[#252B3A] px-4 py-3 text-xs leading-5 text-white sm:text-sm">
                      Summarise this week&apos;s orders and flag anything that needs
                      attention.
                    </div>
                    <div className="flex gap-2.5">
                      <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#E8EAFE] text-[#556BE1]">
                        <Bot className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="max-w-[90%] rounded-2xl rounded-tl-sm border border-[#EAECF2] bg-white px-4 py-3 text-xs leading-5 text-[#50586B] sm:text-sm">
                        Orders were steady this week. Three delayed shipments may
                        need a follow-up.
                        <div className="mt-3 flex flex-wrap gap-2">
                          <span className="rounded-md bg-[#F2F4FF] px-2 py-1 text-[10px] font-semibold text-[#5266C7]">
                            Weekly summary
                          </span>
                          <span className="rounded-md bg-[#FFF2EA] px-2 py-1 text-[10px] font-semibold text-[#C45C2B]">
                            3 items to review
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#EAECF2] bg-white p-3 sm:p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-[10px] font-bold tracking-[0.12em] text-[#8990A0]">
                          OPERATIONS SNAPSHOT
                        </p>
                        <p className="mt-1 text-xs font-semibold text-[#282E3D]">
                          Activity overview
                        </p>
                      </div>
                      <span className="text-[10px] text-[#9198A7]">Last 7 days</span>
                    </div>
                    <div className="mt-4 flex h-20 items-end gap-2 sm:h-24 sm:gap-3">
                      {[42, 59, 49, 73, 62, 86, 70, 95, 78, 89, 68, 100].map(
    (height, index) => <span
      key={index}
      className={`flex-1 rounded-t-md ${index === 7 ? "bg-[#7667E8]" : "bg-[#DDE0FA]"}`}
      style={{ height: `${height}%` }}
    />
  )}
                    </div>
                    <div className="mt-2 flex justify-between text-[9px] text-[#A0A6B3]">
                      <span>MON</span>
                      <span>TUE</span>
                      <span>WED</span>
                      <span>THU</span>
                      <span>FRI</span>
                      <span>SAT</span>
                      <span>SUN</span>
                    </div>
                  </div>
                </TiltCard>

                <div className="absolute -bottom-5 right-4 hidden items-center gap-2.5 rounded-2xl border border-white/15 bg-[#20283A]/95 px-4 py-3 shadow-2xl sm:flex">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E7F7EF] text-[#27845D]">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold text-white">
                      Helpful, on demand
                    </span>
                    <span className="block text-[10px] text-white/55">
                      With a human in control
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#F4F5F9] py-16 sm:py-20 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-2 lg:items-end lg:gap-16">
              <div>
                <p className="text-xs font-bold tracking-[0.18em] text-[#6A72B6]">
                  WHY AI, WHY NOW?
                </p>
                <h2 className="mt-4 max-w-xl font-display text-3xl font-semibold leading-tight tracking-[-0.035em] text-[#202638] sm:text-4xl">
                  AI is now within reach of{" "}
                  <span className="text-[#7566DC]">every business.</span>
                </h2>
              </div>
              <div className="max-w-2xl text-sm leading-7 text-[#687184] sm:text-base">
                <p>
                  You don&apos;t need to overhaul your whole business to start using
                  AI. A well-chosen first project can help your team spend less time
                  on repetitive tasks and more time on work that needs people.
                </p>
                <p className="mt-3">
                  We help you choose an appropriate use case, understand the data and
                  risks, and build a solution that fits your existing systems.
                </p>
              </div>
            </div>

            <div id="ai-services" className="scroll-mt-24 pt-16 sm:pt-20">
              <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs font-bold tracking-[0.18em] text-[#6A72B6]">
                    OUR AI SERVICES
                  </p>
                  <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.035em] text-[#202638] sm:text-4xl">
                    Thoughtful AI, built for <span className="text-[#7566DC]">real work.</span>
                  </h2>
                </div>
                <p className="max-w-md text-sm leading-6 text-[#747C8D]">
                  Start small with a clear need. Add the right capabilities as your
                  team learns what works.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {AI_SERVICES.map((service) => <TiltCard
    as="article"
    key={service.title}
    className="card-hover-highlight group rounded-2xl border border-[#E8EAF0] bg-white p-6"
  >
                    <span
    className={`card-hover-highlight-icon inline-flex h-12 w-12 items-center justify-center rounded-2xl ${service.iconStyle}`}
  >
                      <service.icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="card-hover-highlight-title mt-5 font-display text-lg font-semibold text-[#242A3B]">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-6 text-[#737B8C]">
                      {service.description}
                    </p>
                    <a
    href="#ai-consultation"
    className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-[#6661CA] transition group-hover:gap-3"
  >
                      Explore this service
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </TiltCard>)}
              </div>
            </div>
          </div>
        </section>

        <section id="ai-process" className="scroll-mt-16 bg-[#101522] py-16 text-white sm:py-20 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.18em] text-[#A6A9FF]">
                HOW WE WORK
              </p>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.035em] sm:text-4xl">
                Four steps, <span className="text-[#FF8A4B]">no surprises.</span>
              </h2>
              <p className="mt-4 text-sm leading-7 text-[#AEB5C4] sm:text-base">
                A clear, collaborative path from your first question to a solution
                your team can confidently use.
              </p>
            </div>

            <div
    className="relative mt-12"
    onPointerMove={handleProcessPointerMove}
    onPointerLeave={resetProcessPointer}
  >
              <div
    aria-hidden="true"
    className="absolute bottom-3 left-[3.5%] hidden h-px w-[76.5%] bg-white/15 lg:block"
  />
              <div
    ref={cyclistRef}
    aria-hidden="true"
    className="process-cyclist absolute bottom-1 left-[3.5%] z-20 hidden -translate-x-1/2 transition-[left] duration-300 ease-out motion-reduce:transition-none lg:block"
  >
                <svg viewBox="0 0 48 36" className="h-10 w-12 drop-shadow-lg">
                  <g
    fill="none"
    stroke="#FF8A4B"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="2"
  >
                    <g className="process-cyclist-wheel">
                      <circle cx="10" cy="26" r="6" />
                      <path d="M10 20v12m-6-6h12" />
                    </g>
                    <g className="process-cyclist-wheel">
                      <circle cx="38" cy="26" r="6" />
                      <path d="M38 20v12m-6-6h12" />
                    </g>
                    <path d="m10 26 10-12 8 12H10l10-12 18 12-8-14h7" />
                    <path d="m20 14-2-4h-5m13 7 6-5" />
                  </g>
                  <circle cx="21" cy="5" r="3" fill="#FF8A4B" />
                  <path
    d="m20 9-2 6 7 3 4-6m-11 3-6 7m13-4-4 7m4-11 7-1"
    fill="none"
    stroke="#FF8A4B"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="2.5"
  />
                </svg>
              </div>

              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
                {DELIVERY_STEPS.map((step, index) => {
    const isActive = index === activeDeliveryStep;
    return <TiltCard
      as="article"
      key={step.number}
      className={`card-hover-highlight-dark relative rounded-2xl border bg-white/[0.03] p-5 transition-all duration-500 lg:pb-14 ${isActive ? "border-[#FF8A4B] bg-[#202C3A] shadow-[0_0_0_2px_rgba(255,138,75,0.12),0_12px_30px_rgba(0,0,0,0.18)]" : "border-white/10"}`}
    >
                      {index < DELIVERY_STEPS.length - 1 && <span
      aria-hidden="true"
      className="absolute left-12 right-[-1.75rem] top-6 hidden h-px bg-white/15 lg:block"
    />}
                      <span
      aria-current={isActive ? "step" : void 0}
      className={`card-hover-highlight-icon relative flex h-12 w-12 items-center justify-center rounded-2xl border font-display text-sm font-bold text-[#FF9A63] ${isActive ? "border-[#FF8A4B]/60 bg-[#FF8A4B]/15 shadow-[0_0_0_4px_rgba(255,138,75,0.16)]" : "border-[#FF8A4B]/40 bg-[#FF8A4B]/10"}`}
    >
                        {step.number}
                      </span>
                      <h3 className="mt-5 font-display text-lg font-semibold text-white">
                        {step.title}
                      </h3>
                      <p className="mt-3 text-sm leading-6 text-[#AEB5C4]">
                        {step.description}
                      </p>
                    </TiltCard>;
  })}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#F4F5F9] py-16 sm:py-20 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-bold tracking-[0.18em] text-[#6A72B6]">
                INDUSTRIES WE SERVE
              </p>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.035em] text-[#202638] sm:text-4xl">
                AI that fits your <span className="text-[#7566DC]">industry.</span>
              </h2>
              <p className="mt-3 text-sm leading-6 text-[#747C8D] sm:text-base">
                We shape each solution around your people, processes, and the way
                your industry works.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
              {INDUSTRIES.map((industry) => <TiltCard
    as="article"
    key={industry.title}
    className="card-hover-highlight flex min-h-28 flex-col items-center justify-center gap-3 rounded-2xl border border-[#E8EAF0] bg-white px-3 py-5 text-center sm:min-h-32"
  >
                  <industry.icon
    className="card-hover-highlight-icon h-6 w-6 rounded-lg text-[#7770D8]"
    strokeWidth={1.8}
    aria-hidden="true"
  />
                  <h3 className="card-hover-highlight-title text-xs font-semibold text-[#343B4C] sm:text-sm">
                    {industry.title}
                  </h3>
                </TiltCard>)}
            </div>
          </div>
        </section>

        <section
    id="ai-consultation"
    className="scroll-mt-16 bg-[#F4F5F9] px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8"
  >
          <TiltCard className="relative mx-auto max-w-7xl overflow-hidden rounded-[28px] bg-[#F36A2F] px-6 py-12 text-white sm:px-10 sm:py-14 lg:px-16 lg:py-16">
            <div
    aria-hidden="true"
    className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full border border-white/15"
  />
            <div
    aria-hidden="true"
    className="pointer-events-none absolute -right-8 -top-20 h-72 w-72 rounded-full border border-white/15"
  />
            <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="text-xs font-bold tracking-[0.18em] text-white/75">
                  LET&apos;S MAKE AI USEFUL
                </p>
                <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-[-0.035em] sm:text-4xl">
                  Have a task you&apos;d like AI to take off your hands?
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-7 text-white/80 sm:text-base">
                  Tell us what slows your team down. We&apos;ll help you explore
                  whether AI is a good fit and what a sensible first step could be.
                </p>
              </div>
              <a
    href="/contact"
    className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#202638] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#131826] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
  >
                Schedule a consultation
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </TiltCard>
        </section>
      </main>

      <Footer isStandalonePage />
    </div>;
}
export {
  AiSolutionsPage
};
