import { ArrowRightIcon } from "./ServiceIcons";
import { TiltCard } from "./TiltCard";
function ConsultationCta() {
  return <section className="bg-[#F4ECE0] px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <TiltCard className="mx-auto flex max-w-7xl flex-col justify-between gap-8 rounded-3xl border border-[#E8D6C1] bg-[#F3E4D2] p-6 text-[#16222B] sm:p-10 lg:flex-row lg:items-center lg:p-12">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#A94825]">
            Start a Conversation
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#16222B] [text-wrap:balance] sm:text-4xl">
            Have a software idea? Let&apos;s turn it into reality.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#53606D] sm:text-base">
            Speak directly with our solution architects for a scoping workshop, technical
            feasibility review, and transparent delivery estimate.
          </p>
        </div>

        <a
    href="/contact"
    className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap rounded-xl bg-[#E45119] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#C84417] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E45119]"
  >
          <span>Schedule Free Consultation</span>
          <ArrowRightIcon className="h-4 w-4" />
        </a>
      </TiltCard>
    </section>;
}
export {
  ConsultationCta
};
