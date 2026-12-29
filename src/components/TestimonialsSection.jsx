import { TESTIMONIALS } from "../data/nklContent";
import { RevealSection } from "./RevealSection";
import { TiltCard } from "./TiltCard";
function TestimonialsSection() {
  return <RevealSection className="bg-[#F4ECE0] py-20 sm:py-24 border-b border-[#E8DECE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#A94825]">
            Client Outcomes
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#16222B] [text-wrap:balance]">
            Trusted by operations and technology leaders
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item) => <TiltCard
    as="article"
    key={item.id}
    className="card-hover-highlight rounded-2xl border border-[#E8D9C8] bg-white p-7 flex flex-col justify-between shadow-sm shadow-[#76543A]/5"
  >
              <div>
                <p className="text-xs font-semibold text-[#A94825] tabular-nums">
                  {item.result}
                </p>
                <blockquote className="mt-4 text-sm sm:text-base text-[#37434D] leading-relaxed">
                  “{item.quote}”
                </blockquote>
              </div>

              <div className="mt-6 pt-5 border-t border-[#EEE4D8]">
                <p className="card-hover-highlight-title font-display text-sm font-bold text-[#16222B]">
                  {item.name}
                </p>
                <p className="mt-0.5 text-xs text-[#596570]">
                  {item.role} · {item.company}
                </p>
              </div>
            </TiltCard>)}
        </div>
      </div>
    </RevealSection>;
}
export {
  TestimonialsSection
};
