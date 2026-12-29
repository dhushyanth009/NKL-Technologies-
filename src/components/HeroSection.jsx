import { useEffect, useState } from "react";
import { ArrowRightIcon } from "./ServiceIcons";
const HERO_SLIDES = [
  {
    title: "Application Development",
    headlineColor: "bg-gradient-to-r from-[#2563EB] to-[#C2410C] bg-clip-text text-transparent",
    image: "/web-application-banner.webp",
    alt: "Custom web application development with a modern analytics dashboard",
    tags: ["Web apps", "Custom software", "Integrations"]
  },
  {
    title: "Mobile App Development",
    headlineColor: "bg-gradient-to-r from-[#E45119] to-[#F5B950] bg-clip-text text-transparent",
    image: "/ecommerce-banner.webp",
    alt: "Online shopping experience shown on desktop and mobile screens",
    tags: ["Mobile experiences", "Secure checkout", "App integrations"]
  },
  {
    title: "Reporting & Data Platforms",
    headlineColor: "bg-gradient-to-r from-[#059669] to-[#2563EB] bg-clip-text text-transparent",
    image: "/reporting-data-platforms.png",
    alt: "Analytics dashboard with traffic, revenue, and advertising performance reports",
    tags: ["Analytics", "Marketing dashboards", "Data insights"]
  },
  {
    title: "Testing & Compliance",
    headlineColor: "bg-gradient-to-r from-[#7C3AED] to-[#DB2777] bg-clip-text text-transparent",
    image: "/testing-compliance.png",
    alt: "Compliance checklist and verification interface displayed on a laptop",
    tags: ["Quality assurance", "Compliance checks", "Risk reduction"]
  },
  {
    title: "Application Maintenance",
    headlineColor: "bg-gradient-to-r from-[#059669] to-[#2563EB] bg-clip-text text-transparent",
    image: "/website-maintenance-banner.webp",
    alt: "Website maintenance, security updates, and ongoing support",
    tags: ["Security updates", "Performance", "Ongoing support"]
  },
  {
    title: "Emerging Technologies",
    headlineColor: "bg-gradient-to-r from-[#E45119] to-[#F5B950] bg-clip-text text-transparent",
    image: "/emerging-technologies-vr.png",
    alt: "Professional exploring a virtual reality interface in a digital workspace",
    tags: ["AR/VR", "Immersive experiences", "Innovation"]
  }
];
function HeroSection({ onStartProject }) {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const activeSlide = HERO_SLIDES[activeSlideIndex];
  useEffect(() => {
    if (isPaused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const intervalId = window.setInterval(() => {
      setActiveSlideIndex((index) => (index + 1) % HERO_SLIDES.length);
    }, 4e3);
    return () => window.clearInterval(intervalId);
  }, [isPaused]);
  return <section
    id="home"
    className="relative overflow-hidden bg-[#FFFBF5] pt-12 pb-16 text-[#16222B] sm:pt-16 sm:pb-24 lg:pt-16 lg:pb-20"
  >
      <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 bg-[radial-gradient(#e9ddce_1px,transparent_1px)] [background-size:28px_28px] opacity-50"
  />
      <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(ellipse_at_80%_20%,rgba(244,81,11,0.08),transparent_65%)]"
  />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="inline-flex items-center gap-3 self-start mb-5">
              <span aria-hidden="true" className="w-7 h-[2px] bg-[#F45A0A]" />
              <span className="text-xs sm:text-sm font-semibold text-[#8D4A2C] tracking-[0.18em] uppercase">
                Custom Software &amp; Digital Engineering
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.55rem] font-extrabold tracking-tight text-[#16222B] leading-[1.08] [text-wrap:balance] max-w-2xl">
              We build
              <span
    key={activeSlide.title}
    className={`hero-keyword block ${activeSlide.headlineColor}`}
  >
                {activeSlide.title}
              </span>
              to move your business forward.
            </h1>

            <p className="mt-6 text-base sm:text-lg text-[#53606D] leading-relaxed max-w-xl">
              From business websites and e-commerce to custom applications, mobile apps,
              data platforms, and ongoing support, we turn your ideas into reliable digital
              solutions.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
    type="button"
    onClick={onStartProject}
    className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-[#E45119] hover:bg-[#C84417] active:bg-[#AC3914] rounded-xl shadow-lg shadow-[#E45119]/20 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94B1D]"
  >
                <span>Start a project</span>
                <ArrowRightIcon className="w-4 h-4" />
              </button>

              <a
    href="#services"
    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#16222B] bg-white hover:bg-[#FFF7EE] border border-[#E4D8C8] hover:border-[#D9C6AE] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94B1D]"
  >
                <span>Explore services</span>
              </a>
            </div>

            <div className="mt-9 pt-5 border-t border-[#E8DECE] flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-[#65717A]">
              <span>Full-stack React &amp; .NET delivery</span>
              <span aria-hidden="true" className="text-[#F45A0A]">·</span>
              <span>Cloud &amp; data platforms</span>
              <span aria-hidden="true" className="text-[#F45A0A]">·</span>
              <span>Ongoing support</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div
    role="region"
    onMouseEnter={() => setIsPaused(true)}
    onMouseLeave={() => setIsPaused(false)}
    onFocusCapture={() => setIsPaused(true)}
    onBlurCapture={(event) => {
      const nextTarget = event.relatedTarget;
      if (!(nextTarget instanceof Node) || !event.currentTarget.contains(nextTarget)) {
        setIsPaused(false);
      }
    }}
    aria-label="Featured NKL Technologies services"
  >
              <div className="relative pt-5 pb-12">
              <div className="absolute left-4 top-0 z-20 inline-flex items-center gap-2 rounded-full border border-[#E8D8C5] bg-white/95 px-4 py-2.5 text-xs sm:text-sm font-medium text-[#52606C] shadow-lg backdrop-blur">
                <span className="w-2 h-2 rounded-full bg-[#E45119] shadow-[0_0_12px_#E45119]" />
                Built around your business
              </div>

              <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-[#E8DCCB] bg-[#F1E8DD] shadow-2xl shadow-[#76543A]/15">
                {HERO_SLIDES.map((slide, index) => {
    const isActive = index === activeSlideIndex;
    return <img
      key={slide.image}
      src={slide.image}
      alt={isActive ? slide.alt : ""}
      aria-hidden={!isActive}
      className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-500 ease-in-out motion-reduce:transition-none ${isActive ? "scale-100 opacity-100" : "scale-[1.025] opacity-0"}`}
    />;
  })}
              </div>

              <div
    aria-hidden="true"
    className="absolute bottom-8 right-0 z-10 max-w-[92%] rounded-2xl border border-[#E1E7F5] bg-white p-4 text-[#101828] shadow-xl sm:p-5"
  >
                <div className="flex items-center gap-2 text-sm sm:text-base font-bold">
                  <span className="w-2.5 h-2.5 rounded-[3px] bg-[#3974FF]" />
                  {activeSlide.title}
                </div>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {activeSlide.tags.map((tag) => <span
    key={tag}
    className="rounded-full bg-[#EEF2FF] px-2.5 py-1 text-[10px] sm:text-xs font-semibold text-[#24324D]"
  >
                      {tag}
                    </span>)}
                </div>
              </div>

              <div className="absolute bottom-0 left-4 z-20 flex items-center gap-2">
                {HERO_SLIDES.map((slide, index) => <button
    key={slide.image}
    type="button"
    aria-label={`Show ${slide.title}`}
    aria-current={index === activeSlideIndex}
    onClick={() => setActiveSlideIndex(index)}
    className={`h-2.5 rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${index === activeSlideIndex ? "w-7 bg-[#E45119]" : "w-2.5 bg-[#B7A58F] hover:bg-[#82705F]"}`}
  />)}
              </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>;
}
export {
  HeroSection
};
