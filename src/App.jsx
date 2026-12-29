import { useEffect, useState } from "react";
import { AiSolutionsPage } from "./components/AiSolutionsPage";
import { ApplicationDevelopmentPage } from "./components/ApplicationDevelopmentPage";
import { ContactPage } from "./components/ContactPage";
import { ConsultationCta } from "./components/ConsultationCta";
import { ExpertiseSection } from "./components/ExpertiseSection";
import { Footer } from "./components/Footer";
import { HeroSection } from "./components/HeroSection";
import { MetricsStrip } from "./components/MetricsStrip";
import { MobileAppDevelopmentPage } from "./components/MobileAppDevelopmentPage";
import { Navbar } from "./components/Navbar";
import { PlatformAndProcessSection } from "./components/PlatformAndProcessSection";
import { QuoteModal } from "./components/QuoteModal";
import { ReportingDataPlatformsPage } from "./components/ReportingDataPlatformsPage";
import { TestingCompliancePage } from "./components/TestingCompliancePage";
import { ApplicationMaintenancePage } from "./components/ApplicationMaintenancePage";
import { EmergingTechnologiesPage } from "./components/EmergingTechnologiesPage";
import { ServiceDetailModal } from "./components/ServiceDetailModal";
import { ServicesSection } from "./components/ServicesSection";
import { SolutionsSection } from "./components/SolutionsSection";
import { TestimonialsSection } from "./components/TestimonialsSection";
function App() {
  const pathname = typeof window === "undefined" ? "/" : window.location.pathname.replace(/\/+$/, "") || "/";
  return <>
      {pathname === "/ai-solutions" ? <AiSolutionsPage /> : pathname === "/application-development" ? <ApplicationDevelopmentPage /> : pathname === "/mobile-app-development" ? <MobileAppDevelopmentPage /> : pathname === "/reporting-data-platforms" ? <ReportingDataPlatformsPage /> : pathname === "/testing-compliance" ? <TestingCompliancePage /> : pathname === "/application-maintenance" ? <ApplicationMaintenancePage /> : pathname === "/emerging-technologies" ? <EmergingTechnologiesPage /> : pathname === "/contact" ? <ContactPage /> : <HomePage />}
      <BackToTopButton />
    </>;
}
function BackToTopButton() {
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const updateVisibility = () => setIsVisible(window.scrollY > 320);
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);
  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  };
  return <button
    type="button"
    aria-label="Back to top"
    aria-hidden={!isVisible}
    tabIndex={isVisible ? 0 : -1}
    onClick={scrollToTop}
    className={`fixed bottom-5 right-5 z-50 flex h-13 w-13 items-center justify-center rounded-full bg-[#0B1020] text-white shadow-xl transition-all duration-200 hover:-translate-y-1 hover:bg-[#16222B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E45119] motion-reduce:transition-none ${isVisible ? "visible scale-100 opacity-100" : "invisible scale-95 opacity-0"}`}
  >
      <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-5 w-5"
    aria-hidden="true"
  >
        <path d="M12 19V5" />
        <path d="m5 12 7-7 7 7" />
      </svg>
    </button>;
}
function HomePage() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [serviceInterest, setServiceInterest] = useState("");
  const handleOpenQuote = (interest = "") => {
    if (interest) {
      setServiceInterest(interest);
    }
    setQuoteModalOpen(true);
  };
  const handleRequestServiceQuote = (serviceTitle) => {
    setSelectedService(null);
    handleOpenQuote(serviceTitle);
  };
  return <div className="min-h-screen flex flex-col bg-[#FFFBF5] text-[#16222B]">
      <Navbar />

      <main className="flex-1">
        <HeroSection onStartProject={() => window.location.assign("/contact#project-form")} />
        <MetricsStrip />
        <ServicesSection
    onSelectService={(service) => {
      if (service.id === "application-development") {
        window.location.assign("/application-development");
        return;
      }
      if (service.id === "mobile-app-development") {
        window.location.assign("/mobile-app-development");
        return;
      }
      if (service.id === "reporting-data-platforms") {
        window.location.assign("/reporting-data-platforms");
        return;
      }
      if (service.id === "testing-compliance") {
        window.location.assign("/testing-compliance");
        return;
      }
      if (service.id === "application-maintenance") {
        window.location.assign("/application-maintenance");
        return;
      }
      if (service.id === "emerging-technologies") {
        window.location.assign("/emerging-technologies");
        return;
      }
      setSelectedService(service);
    }}
  />
        <ExpertiseSection />
        <PlatformAndProcessSection />
        <SolutionsSection
    onRequestSolutionQuote={(solutionName) => handleOpenQuote(`Architecture inquiry: ${solutionName}`)}
  />
        <TestimonialsSection />
        <ConsultationCta />
      </main>

      <Footer />

      <QuoteModal
    isOpen={quoteModalOpen}
    defaultServiceInterest={serviceInterest}
    onClose={() => setQuoteModalOpen(false)}
  />

      <ServiceDetailModal
    service={selectedService}
    onClose={() => setSelectedService(null)}
    onRequestQuote={handleRequestServiceQuote}
  />
    </div>;
}
export {
  App as default
};
