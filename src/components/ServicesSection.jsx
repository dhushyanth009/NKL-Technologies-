import { SERVICES } from "../data/nklContent";
import { RevealSection } from "./RevealSection";
import { ArrowRightIcon, ServiceIcon } from "./ServiceIcons";
import { TiltCard } from "./TiltCard";
const iconToneClasses = {
  orange: "bg-[#FFF0E8] text-[#D94B1D]",
  blue: "bg-[#EAF1FF] text-[#326AFF]",
  amber: "bg-[#FFF5D8] text-[#9A6A00]",
  green: "bg-[#E8F8F1] text-[#149768]",
  red: "bg-[#FCE8E8] text-[#D43D47]"
};
function ServicesSection({ onSelectService }) {
  return <RevealSection id="services" className="bg-[#FFFBF5] py-20 sm:py-24 border-b border-[#E8DECE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-wide text-[#A94825]">
            Core Engineering Services
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#16222B] [text-wrap:balance]">
            Full-lifecycle software capabilities built for enterprise reliability
          </h2>
          <p className="mt-4 text-base text-[#53606D] leading-relaxed">
            From product discovery and UI/UX systems to ASP.NET Core backends and cloud
            operations, every engagement is led by senior engineers focused on measurable
            business outcomes.
          </p>
        </div>

        <img
    src="/website-services.png"
    alt="Business website, e-commerce, web application, admin dashboard, and website maintenance services"
    className="mx-auto mt-10 block h-auto w-full max-w-4xl rounded-2xl shadow-lg shadow-[#16222B]/10"
  />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SERVICES.map((service) => <div
    key={service.id}
    id={`service-${service.id}`}
    className={service.wide ? "lg:col-span-2" : ""}
  >
              <TiltCard
    as="article"
    className="card-hover-highlight group min-h-[320px] rounded-3xl border bg-white border-[#E8D9C8] p-7 flex h-full flex-col shadow-sm"
  >
                <div>
                <span className="w-16 h-16 rounded-2xl flex items-center justify-center">
                  <span
    className={`card-hover-highlight-icon w-full h-full rounded-2xl flex items-center justify-center ${iconToneClasses[service.iconTone]}`}
  >
                    <ServiceIcon name={service.icon} className="w-7 h-7" />
                  </span>
                </span>

                <span className="mt-4 block">
                  <span className="card-hover-highlight-title block font-display text-xl font-bold leading-snug text-[#16222B]">
                    {service.title}
                  </span>

                  <span className="mt-3 block text-base leading-relaxed text-[#586579]">
                    {service.summary}
                  </span>
                </span>
                </div>

                <div className="mt-auto pt-7 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {service.stack.map((item) => <span
    key={item}
    className="rounded-full bg-[#F4ECE2] px-3 py-1.5 font-mono text-xs font-medium text-[#384250]"
  >
                      {item}
                    </span>)}
                </div>
                <button
    type="button"
    onClick={() => onSelectService(service)}
    aria-label={`Learn more about ${service.title}`}
    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#A94825] transition-colors hover:text-[#D94B1D] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E45119]"
  >
                  <span>Learn More</span>
                  <ArrowRightIcon className="w-4 h-4" />
                </button>
                </div>
              </TiltCard>
            </div>)}
        </div>
      </div>
    </RevealSection>;
}
export {
  ServicesSection
};
