import { Headphones, RefreshCw, ShieldCheck, TrendingUp } from "lucide-react";
import { RevealSection } from "./RevealSection";
import { TiltCard } from "./TiltCard";
const consultingBenefits = [
  {
    title: "Drive Digital Transformation",
    detail: "Modernize your business with cutting-edge technology.",
    icon: RefreshCw,
    tone: "orange"
  },
  {
    title: "Boost Business Growth",
    detail: "Get scalable solutions for long-term success.",
    icon: TrendingUp,
    tone: "blue"
  },
  {
    title: "Strengthen Security",
    detail: "Keep your data and business safe.",
    icon: ShieldCheck,
    tone: "green"
  },
  {
    title: "Get Expert Support",
    detail: "Partner with experts at every step.",
    icon: Headphones,
    tone: "purple"
  }
];
const benefitToneClasses = {
  orange: "bg-[#FFF0E8] text-[#E64F1D]",
  blue: "bg-[#EAF1FF] text-[#326AFF]",
  green: "bg-[#E8F8F1] text-[#149768]",
  purple: "bg-[#F1EDFF] text-[#7357D9]"
};
function PlatformAndProcessSection() {
  return <RevealSection
    id="about"
    className="relative overflow-hidden bg-[#FFF7EE] py-20 sm:py-24 border-b border-[#F0E2D3]"
  >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-3 font-mono text-xs font-semibold tracking-[0.2em] text-[#526078]">
            <span className="h-1 w-7 rounded-full bg-gradient-to-r from-[#FF6038] via-[#FFC83D] to-[#18C782]" />
            TECHNOLOGY CONSULTING
          </p>
          <h2 className="mt-5 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-[#11192D] sm:text-5xl [text-wrap:balance]">
            Innovative consulting
            <br className="hidden sm:block" /> that{" "}
            <span className="text-[#E64F1D]">keeps you ahead.</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#65718A] sm:text-lg">
            We help leaders use technology to run their businesses better.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {consultingBenefits.map(({ title, detail, icon: Icon, tone }) => <TiltCard
    as="article"
    key={title}
    className="card-hover-highlight rounded-3xl border border-[#F0E5D8] bg-white p-6 shadow-sm shadow-[#7A4E2A]/5"
  >
              <span
    className={`card-hover-highlight-icon flex h-14 w-14 items-center justify-center rounded-2xl ${benefitToneClasses[tone]}`}
  >
                <Icon className="h-6 w-6" strokeWidth={2} aria-hidden="true" />
              </span>
              <h3 className="card-hover-highlight-title mt-6 font-display text-xl font-bold tracking-tight text-[#11192D]">
                {title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#65718A]">
                {detail}
              </p>
            </TiltCard>)}
        </div>
      </div>
    </RevealSection>;
}
export {
  PlatformAndProcessSection
};
