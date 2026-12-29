import { KEY_METRICS } from "../data/nklContent";
import { TiltCard } from "./TiltCard";
function MetricsStrip() {
  return <section
    aria-label="Engineering credibility metrics"
    className="bg-[#F1E8DC] text-[#16222B] border-y border-[#E8D9C8]"
  >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-[#DFD0BD]">
          {KEY_METRICS.map((metric, idx) => <TiltCard
    key={metric.label}
    className={`card-hover-highlight rounded-2xl border border-transparent p-4 ${idx === 0 ? "lg:pr-8" : idx === KEY_METRICS.length - 1 ? "lg:pl-8" : "lg:px-8"}`}
  >
              <p className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#16222B] tabular-nums">
                {metric.value}
              </p>
              <p className="mt-1.5 text-sm font-semibold text-[#C94B1C]">
                {metric.label}
              </p>
              <p className="mt-1 text-xs text-[#65717A] leading-relaxed">
                {metric.context}
              </p>
            </TiltCard>)}
        </div>
      </div>
    </section>;
}
export {
  MetricsStrip
};
