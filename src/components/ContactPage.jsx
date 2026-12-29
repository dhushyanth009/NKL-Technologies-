import {
  ArrowRight,
  Check,
  Clock3,
  Mail,
  MessageSquareText,
  Sparkles
} from "lucide-react";
import { SERVICES } from "../data/nklContent";
import { EnquiryForm } from "./EnquiryForm";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";
import { TiltCard } from "./TiltCard";
const ENQUIRY_TYPES = ["General Enquiry", "Custom Project", "AI Solutions"];
function ContactPage() {
  return <div className="min-h-screen flex flex-col bg-[#F0F3F7] text-[#172432]">
      <Navbar page="contact" />

      <main className="flex-1">
        <section className="relative overflow-hidden bg-[#101923] text-white">
          <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 opacity-30"
    style={{
      backgroundImage: "linear-gradient(rgba(255,255,255,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.055) 1px, transparent 1px)",
      backgroundSize: "54px 54px"
    }}
  />
          <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-8 sm:px-6 sm:pb-16 sm:pt-10 lg:px-8 lg:pb-20">
            <nav aria-label="Breadcrumb" className="mb-8 text-sm text-white/55">
              <a href="/#home" className="transition-colors hover:text-white">
                Home
              </a>
              <span className="px-2.5 text-white/30" aria-hidden="true">
                /
              </span>
              <span className="text-white/85">Contact</span>
            </nav>

            <div className="max-w-4xl">
              <p className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] text-[#78D7CA]">
                <span className="h-[2px] w-6 bg-[#F5B54A]" aria-hidden="true" />
                CONTACT NKL TECHNOLOGIES
              </p>
              <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.08] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
                We&apos;d love to hear
                <span className="block bg-gradient-to-r from-[#69D6C6] via-[#8CBFEA] to-[#B7A7FF] bg-clip-text text-transparent">
                  what you&apos;re building.
                </span>
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-[#B6C2CC] sm:text-lg sm:leading-8">
                Wherever you are, tell us about your project or question. We&apos;ll
                help you find a practical next step and get back to you as soon as we can.
              </p>
            </div>
          </div>
        </section>

        <section
    id="project-form"
    aria-labelledby="contact-form-heading"
    className="scroll-mt-20 bg-[#F0F3F7] py-10 sm:py-14 lg:py-20"
  >
          <div className="mx-auto grid max-w-7xl items-start gap-6 px-4 sm:px-6 lg:grid-cols-[0.82fr_1.18fr] lg:gap-8 lg:px-8">
            <TiltCard
    as="aside"
    className="card-hover-highlight-dark relative min-w-0 overflow-hidden rounded-[26px] border border-transparent bg-[#152334] p-6 text-white shadow-xl shadow-[#213447]/10 sm:p-8 lg:p-9"
  >
              <div
    aria-hidden="true"
    className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-[#78D7CA]/15"
  />
              <div className="relative">
                <p className="text-[11px] font-bold tracking-[0.19em] text-[#83DCCF]">
                  LET&apos;S TALK
                </p>
                <h2 className="mt-3 font-display text-2xl font-semibold leading-tight tracking-[-0.03em] sm:text-3xl">
                  Tell us what you need.
                </h2>
                <p className="mt-3 text-sm leading-6 text-[#B6C2CC]">
                  You don&apos;t need a finished brief. Share what you know, and
                  we&apos;ll work through the details together.
                </p>

                <a
    href="mailto:enquiries@nkltechnologies.com"
    className="mt-7 flex w-full min-w-0 items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.045] p-4 transition hover:border-[#78D7CA]/40 hover:bg-white/[0.08]"
  >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#78D7CA]/10 text-[#78D7CA]">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[10px] font-bold tracking-[0.16em] text-white/50">
                      EMAIL OUR TEAM
                    </span>
                    <span className="mt-1 block break-all text-sm font-semibold text-white">
                      enquiries@nkltechnologies.com
                    </span>
                  </span>
                  <ArrowRight
    className="ml-auto h-4 w-4 shrink-0 text-[#F5B54A]"
    aria-hidden="true"
  />
                </a>

                <div className="mt-8 border-t border-white/10 pt-7">
                  <p className="text-[10px] font-bold tracking-[0.17em] text-white/50">
                    WHAT HAPPENS NEXT
                  </p>
                  <ul className="mt-4 space-y-4">
                    <li className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#78D7CA]/10 text-[#78D7CA]">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span className="text-sm leading-6 text-[#D4DCE3]">
                        We review your goals and the support you need.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#78D7CA]/10 text-[#78D7CA]">
                        <MessageSquareText className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span className="text-sm leading-6 text-[#D4DCE3]">
                        We get in touch to clarify details and answer questions.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#78D7CA]/10 text-[#78D7CA]">
                        <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span className="text-sm leading-6 text-[#D4DCE3]">
                        Together, we outline a sensible next step and timeline.
                      </span>
                    </li>
                  </ul>
                </div>

                <a
    href="/ai-solutions"
    className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#F5B54A] transition hover:text-[#FFD37F]"
  >
                  Exploring AI for your business?
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </TiltCard>

            <div className="card-hover-highlight min-w-0 rounded-[26px] border border-[#E0E6EC] bg-white p-5 shadow-sm shadow-[#25374A]/5 sm:p-8 lg:p-9">
              <div className="mb-6">
                <div className="flex items-center gap-2 text-[#168C85]">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <p className="text-[10px] font-bold tracking-[0.18em]">
                    PROJECT ENQUIRY
                  </p>
                </div>
                <h2
    id="contact-form-heading"
    className="mt-2 font-display text-2xl font-semibold tracking-[-0.03em] text-[#172432] sm:text-3xl"
  >
                  Start with a few details.
                </h2>
                <p className="mt-2 text-sm leading-6 text-[#687687]">
                  Choose a topic if you like, then tell us how we can help.
                </p>
              </div>

              <EnquiryForm
    idPrefix="contact-page"
    submitLabel="Send enquiry"
    variant="contact"
    showSelectedInterest={false}
    interestTypes={ENQUIRY_TYPES}
    serviceOptions={SERVICES.map((service) => service.title)}
  />
            </div>
          </div>
        </section>

      </main>

      <Footer isStandalonePage />
    </div>;
}
export {
  ContactPage
};
