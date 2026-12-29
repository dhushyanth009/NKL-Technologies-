import { useState } from "react";
import { SOLUTIONS } from "../data/nklContent";
import { RevealSection } from "./RevealSection";
import { ArrowRightIcon } from "./ServiceIcons";
import { TiltCard } from "./TiltCard";
const FILTER_OPTIONS = [
  "All",
  "Operations",
  "Client Portals",
  "Enterprise APIs"
];
function SolutionsSection({ onRequestSolutionQuote }) {
  const [activeFilter, setActiveFilter] = useState("All");
  const visibleSolutions = activeFilter === "All" ? SOLUTIONS : SOLUTIONS.filter((item) => item.category === activeFilter);
  return <RevealSection id="solutions" className="bg-[#FFFBF5] py-20 sm:py-24 border-b border-[#E8DECE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#A94825]">
              Featured Solutions &amp; Case Studies
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#16222B] [text-wrap:balance]">
              Production platforms engineered to eliminate operational bottlenecks
            </h2>
          </div>

          {
    /* Interactive category filter controls */
  }
          <div
    role="group"
    aria-label="Filter solutions by category"
    className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-xl bg-[#F4ECE2] border border-[#E8D9C8] self-start lg:self-auto"
  >
            {FILTER_OPTIONS.map((filter) => {
    const selected = activeFilter === filter;
    return <button
      key={filter}
      type="button"
      aria-pressed={selected}
      onClick={() => setActiveFilter(filter)}
      className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${selected ? "bg-[#E45119] text-white" : "text-[#4F5B66] hover:text-[#16222B] hover:bg-white"}`}
    >
                  {filter === "All" ? "All Solutions" : filter}
                </button>;
  })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {visibleSolutions.map((solution, index) => {
    const isFeaturedLead = activeFilter === "All" && index === 0;
    return <div
      key={solution.id}
      className={isFeaturedLead ? "lg:col-span-2" : ""}
    >
                <TiltCard className="card-hover-highlight rounded-2xl bg-white border border-[#E8D9C8] p-7 sm:p-8 flex flex-col justify-between shadow-sm shadow-[#76543A]/5">
                  <div
      className={isFeaturedLead ? "grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start" : ""}
    >
                    <div className={isFeaturedLead ? "lg:col-span-8" : ""}>
                      {
      /* Unboxed clean metadata row */
    }
                      <div className="flex items-center gap-2 text-xs text-[#596570]">
                        <span className="font-semibold text-[#A94825]">{solution.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">{solution.clientSector}</span>
                      </div>

                      <h3 className="mt-3 font-display text-2xl font-bold text-[#16222B]">
                        {solution.name}
                      </h3>

                      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <p className="text-xs font-semibold text-[#596570]">Challenge</p>
                          <p className="mt-1 text-sm text-[#37434D] leading-relaxed">
                            {solution.problem}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-[#596570]">Engineered Solution</p>
                          <p className="mt-1 text-sm text-[#46525C] leading-relaxed">
                            {solution.architectureSummary}
                          </p>
                        </div>
                      </div>

                      {
      /* Unboxed clean tech stack metadata */
    }
                      <div className="mt-5 pt-4 border-t border-[#E8D9C8] flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-[#46525C]">
                        {solution.stack.map((item, idx) => <span key={item} className="inline-flex items-center gap-2.5">
                            {idx > 0 && <span aria-hidden="true" className="text-[#C9BFAF]">·</span>}
                            <span>{item}</span>
                          </span>)}
                      </div>
                    </div>

                    <div
      className={isFeaturedLead ? "lg:col-span-4 lg:border-l lg:border-[#E8D9C8] lg:pl-8 flex flex-col justify-between h-full" : "mt-6 pt-5 border-t border-[#E8D9C8]"}
    >
                      <div>
                        <p className="text-xs font-semibold text-[#596570]">
                          Measured Impact
                        </p>
                        <p className="mt-1.5 font-display text-xl font-extrabold text-[#16222B] tabular-nums">
                          {solution.outcomeMetric}
                        </p>
                        <p className="mt-1.5 text-xs sm:text-sm text-[#596570] leading-relaxed">
                          {solution.outcomeDetail}
                        </p>
                      </div>

                      <button
      type="button"
      onClick={() => onRequestSolutionQuote(solution.name)}
      className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#A94825] hover:text-[#D94B1D] transition-colors cursor-pointer whitespace-nowrap self-start"
    >
                        <span>Discuss similar architecture</span>
                        <ArrowRightIcon className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </TiltCard>
              </div>;
  })}
        </div>
      </div>
    </RevealSection>;
}
export {
  SolutionsSection
};
