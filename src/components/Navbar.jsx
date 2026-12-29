import { useEffect, useRef, useState } from "react";
import { NAV_ITEMS, SERVICES } from "../data/nklContent";
import { ArrowRightIcon, CloseIcon, MenuIcon } from "./ServiceIcons";
const SERVICE_GROUPS = [
  { title: "Software & Apps", serviceIds: ["application-development", "mobile-app-development"] },
  { title: "Data & AI", serviceIds: ["reporting-data-platforms"] },
  { title: "Quality & Support", serviceIds: ["testing-compliance", "application-maintenance"] },
  { title: "Modernization", serviceIds: ["emerging-technologies"] }
];
function Navbar({ page = "home" }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);
  const headerRef = useRef(null);
  const isStandalonePage = page !== "home";
  const projectHref = page === "contact" ? "#project-form" : "/contact#project-form";
  const handleNavClick = () => {
    setMobileMenuOpen(false);
    setMobileServicesOpen(false);
  };
  useEffect(() => {
    if (!servicesOpen) return;
    const handlePointerDown = (event) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) {
        setServicesOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setServicesOpen(false);
    };
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [servicesOpen]);
  const serviceHref = (serviceId) => `${isStandalonePage ? "/" : ""}#service-${serviceId}`;
  const renderServiceLinks = (mobile = false) => <>
      {SERVICE_GROUPS.map((group) => <div key={group.title} className={mobile ? "py-2" : "min-w-0"}>
          <h3
    className={mobile ? "px-3 pb-2 text-xs font-bold uppercase tracking-[0.12em] text-[#A94825]" : "border-b border-[#E8DECE] px-4 py-4 text-sm font-bold text-[#16222B]"}
  >
            {group.title}
          </h3>
          <div className={mobile ? "space-y-1" : "pt-1"}>
            {SERVICES.filter((service) => group.serviceIds.includes(service.id)).map((service) => <a
    key={service.id}
    href={serviceHref(service.id)}
    onClick={handleNavClick}
    className={mobile ? "block rounded-lg px-3 py-2.5 text-sm font-medium text-[#16222B] hover:bg-[#FFF0E5] focus-visible:outline-2 focus-visible:outline-[#D94B1D]" : "group block border-b border-[#F0E9DF] px-4 py-3 last:border-0 hover:bg-[#FFF5EC] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#D94B1D]"}
  >
                <span className="flex items-center justify-between gap-2 text-sm font-semibold text-[#16222B]">
                  {service.title}
                  {!mobile && <ArrowRightIcon className="h-3.5 w-3.5 text-[#A94825] opacity-0 transition-opacity group-hover:opacity-100" />}
                </span>
                <span className="mt-1 block text-xs leading-relaxed text-[#69727B]">
                  {service.summary}
                </span>
              </a>)}
            {group.title === "Data & AI" && <a
    href="/ai-solutions"
    onClick={handleNavClick}
    className={mobile ? "block rounded-lg px-3 py-2.5 text-sm font-medium text-[#16222B] hover:bg-[#FFF0E5] focus-visible:outline-2 focus-visible:outline-[#D94B1D]" : "group block border-b border-[#F0E9DF] px-4 py-3 last:border-0 hover:bg-[#FFF5EC] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#D94B1D]"}
  >
                <span className="flex items-center justify-between gap-2 text-sm font-semibold text-[#16222B]">
                  AI Solutions
                  {!mobile && <ArrowRightIcon className="h-3.5 w-3.5 text-[#A94825] opacity-0 transition-opacity group-hover:opacity-100" />}
                </span>
                <span className="mt-1 block text-xs leading-relaxed text-[#69727B]">
                  Practical AI tools and intelligent workflows.
                </span>
              </a>}
          </div>
        </div>)}
    </>;
  return <header
    ref={headerRef}
    className="sticky top-0 z-40 w-full border-b border-[#E8DECE] bg-[#FFFBF5]/95 backdrop-blur-md"
  >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {
    /* Zone 1: Square boxed brand logo image only (no adjacent company text) */
  }
        <a
    href={isStandalonePage ? "/#home" : "#home"}
    aria-label="NKL Technologies Home"
    className="shrink-0 inline-flex items-center justify-center w-16 h-16 bg-transparent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94B1D] transition-transform duration-150 hover:scale-[1.03]"
  >
          {!logoFailed ? <img
    src="/logo.png"
    alt="NKL Technologies"
    referrerPolicy="no-referrer"
    onError={() => setLogoFailed(true)}
    className="w-full h-full object-contain scale-110"
  /> : <svg viewBox="0 0 40 40" className="w-full h-full" aria-hidden="true">
              <rect width="40" height="40" fill="#F4ECE2" />
              <path d="M9 28V12l8 9v-9h4v16l-8-9v9H9zm15-16h4v7l6-7h4.5l-6.5 7.5L38.5 28H34l-6-7v7h-4V12z" fill="#D94B1D" />
            </svg>}
        </a>

        {
    /* Zone 2: Clean single-line navigation links */
  }
        <nav
    aria-label="Primary Navigation"
    className="hidden lg:flex items-center gap-4 xl:gap-7 text-sm font-medium text-[#53606D]"
  >
          {NAV_ITEMS.map((item) => item.label === "Services" ? <button
    key={item.href}
    type="button"
    aria-expanded={servicesOpen}
    aria-controls="services-mega-menu"
    onClick={() => setServicesOpen((open) => !open)}
    className={`inline-flex items-center gap-1 relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:bg-[#E45119] after:transition-all after:duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D94B1D] ${servicesOpen ? "text-[#16222B] after:w-full" : "hover:text-[#16222B] after:w-0 hover:after:w-full"}`}
  >
                {item.label}
                <svg
    viewBox="0 0 16 16"
    fill="none"
    aria-hidden="true"
    className={`h-3.5 w-3.5 transition-transform ${servicesOpen ? "rotate-180" : ""}`}
  >
                  <path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button> : <a
    key={item.href}
    href={isStandalonePage && item.href.startsWith("#") ? `/${item.href}` : item.href}
    className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#16222B] transition-colors duration-150 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#E45119] after:transition-all after:duration-150 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D94B1D]"
  >
                {item.label}
              </a>)}
        </nav>

        {
    /* Zone 3: Single primary CTA action + mobile menu toggle */
  }
        <div className="flex items-center gap-3 shrink-0">
          <a
    href={projectHref}
    className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#E45119] hover:bg-[#C84417] active:bg-[#AC3914] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E45119]"
  >
            Start a Project
            <ArrowRightIcon className="ml-2 h-4 w-4" />
          </a>

          <button
    type="button"
    aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
    aria-expanded={mobileMenuOpen}
    onClick={() => setMobileMenuOpen((prev) => !prev)}
    className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#E8D9C8] bg-white text-[#16222B] hover:bg-[#F4ECE2] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94B1D]"
  >
            {mobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {servicesOpen && <div
    id="services-mega-menu"
    className="absolute inset-x-0 top-full hidden lg:block"
  >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="ml-auto max-w-5xl overflow-hidden rounded-b-2xl border border-t-0 border-[#E8DECE] bg-[#FFFBF5] shadow-[0_20px_50px_rgba(22,34,43,0.14)]">
              <div className="grid grid-cols-4 divide-x divide-[#E8DECE]">
                {renderServiceLinks()}
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-[#E8DECE] bg-[#F7F1E8] px-6 py-3">
                <p className="text-xs text-[#53606D]">
                  Not sure where to start? Let’s shape the right solution together.
                </p>
                <a
    href={projectHref}
    onClick={() => setServicesOpen(false)}
    className="inline-flex shrink-0 items-center gap-1.5 text-xs font-bold text-[#A94825] hover:text-[#D94B1D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94B1D]"
  >
                  Talk to our team
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>}

      {
    /* Responsive mobile drawer */
  }
      {mobileMenuOpen && <div className="lg:hidden border-t border-[#E8DECE] bg-[#FFFBF5] px-4 py-4 space-y-2 shadow-lg">
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => item.label === "Services" ? <div key={item.href}>
                  <button
    type="button"
    aria-expanded={mobileServicesOpen}
    onClick={() => setMobileServicesOpen((open) => !open)}
    className="flex w-full items-center justify-between rounded-lg px-3 py-3 text-left text-base font-medium text-[#53606D] transition-colors hover:bg-white hover:text-[#A94825]"
  >
                    {item.label}
                    <svg
    viewBox="0 0 16 16"
    fill="none"
    aria-hidden="true"
    className={`h-4 w-4 transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`}
  >
                      <path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                  {mobileServicesOpen && <div className="ml-3 border-l border-[#E8DECE] pl-3">
                      {renderServiceLinks(true)}
                    </div>}
                </div> : <a
    key={item.href}
    href={isStandalonePage && item.href.startsWith("#") ? `/${item.href}` : item.href}
    onClick={handleNavClick}
    className="rounded-lg px-3 py-3 text-base font-medium text-[#53606D] transition-colors hover:bg-white hover:text-[#A94825]"
  >
                  {item.label}
                </a>)}
          </nav>
          <div className="pt-2 border-t border-[#E8DECE]">
            <a
    href={projectHref}
    onClick={handleNavClick}
    className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 text-sm font-semibold text-white bg-[#E45119] hover:bg-[#C84417] rounded-lg transition-colors"
  >
              Start a Project
              <ArrowRightIcon className="h-4 w-4" />
            </a>
          </div>
        </div>}
    </header>;
}
export {
  Navbar
};
