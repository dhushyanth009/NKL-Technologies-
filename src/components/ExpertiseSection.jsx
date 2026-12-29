import {
  CreditCard,
  Factory,
  GraduationCap,
  HeartPulse,
  House,
  Landmark,
  SprayCan,
  Wifi
} from "lucide-react";
import { RevealSection } from "./RevealSection";
import { TiltCard } from "./TiltCard";
const expertiseAreas = [
  {
    title: "Real Estate & Construction",
    description: "Property CRMs, sales platforms, and construction management for builders, developers, and agencies.",
    tags: ["Property CRM", "Construction", "Sales"],
    icon: House,
    tone: "red"
  },
  {
    title: "Fumigation, Pest Control & Field Services",
    description: "Job scheduling, gas testing, certificates, and field team management for service businesses.",
    tags: ["Field jobs", "Gas testing", "Certificates"],
    icon: SprayCan,
    tone: "green"
  },
  {
    title: "Banking, Financial Services & Insurance",
    description: "Mobile-ready e-banking, payments, policy, and claims platforms that are secure and easy to audit.",
    tags: ["E-banking", "Payments", "Claims"],
    icon: Landmark,
    tone: "blue"
  },
  {
    title: "Technology & Communications",
    description: "SaaS platforms, integrations, and customer portals for technology and telecom businesses.",
    tags: ["SaaS", "Integrations", "Portals"],
    icon: Wifi,
    tone: "blue"
  },
  {
    title: "Retail & E-commerce",
    description: "Online stores, ordering, payments, and inventory for retailers and distributors.",
    tags: ["Online stores", "Ordering", "Inventory"],
    icon: CreditCard,
    tone: "orange"
  },
  {
    title: "Education",
    description: "Learning portals, student management, and reporting for schools, tutoring, and training providers.",
    tags: ["Student portals", "Enrolments", "Reports"],
    icon: GraduationCap,
    tone: "purple"
  },
  {
    title: "Healthcare",
    description: "Patient-facing apps, scheduling, and reporting built with privacy and reliability in mind.",
    tags: ["Patient apps", "Scheduling", "Reporting"],
    icon: HeartPulse,
    tone: "pink"
  },
  {
    title: "Manufacturing",
    description: "Production, inventory, and quality tracking with real-time dashboards.",
    tags: ["Production", "Quality", "Dashboards"],
    icon: Factory,
    tone: "teal"
  }
];
const iconToneClasses = {
  red: "bg-[#F43F55]",
  green: "bg-[#16C784]",
  blue: "bg-[#326AFF]",
  orange: "bg-[#FF681F]",
  purple: "bg-[#8B73FF]",
  pink: "bg-[#E93E7C]",
  teal: "bg-[#0C9290]"
};
function ExpertiseSection() {
  return <RevealSection
    id="expertise"
    className="bg-[#F4ECE0] py-20 text-[#16222B] sm:py-24 border-b border-[#E8DECE]"
  >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-3 font-mono text-xs font-semibold tracking-[0.2em] text-[#8D4A2C]">
            <span className="h-1 w-7 rounded-full bg-gradient-to-r from-[#FF6038] via-[#FFC83D] to-[#18C782]" />
            CORE KNOWLEDGE AREAS
          </p>
          <h2 className="mt-5 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-[#16222B] sm:text-5xl [text-wrap:balance]">
            Deep industry expertise
            <br className="hidden sm:block" /> where it{" "}
            <span className="bg-gradient-to-r from-[#D94B1D] to-[#EE8452] bg-clip-text text-transparent">
              matters most.
            </span>
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#5F6873] sm:text-lg">
            We build technology for property, field services, finance, retail, education,
            healthcare, manufacturing, and communications.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {expertiseAreas.map(({ title, description, tags, icon: Icon, tone }) => <TiltCard
    as="article"
    key={title}
    className="card-hover-highlight flex min-h-[330px] flex-col rounded-[26px] border border-[#E8D9C8] bg-white p-6 shadow-sm shadow-[#76543A]/5"
  >
              <span
    className={`card-hover-highlight-icon flex h-[70px] w-[70px] items-center justify-center rounded-[20px] text-white ${iconToneClasses[tone]}`}
  >
                <Icon className="h-7 w-7" strokeWidth={2} aria-hidden="true" />
              </span>
              <h3 className="card-hover-highlight-title mt-5 font-display text-lg font-bold leading-snug text-[#16222B]">
                {title}
              </h3>
              <p className="mt-4 text-base leading-[1.65] text-[#596570]">
                {description}
              </p>
              <div className="mt-auto flex flex-wrap gap-2 pt-6">
                {tags.map((tag) => <span
    key={tag}
    className="rounded-full bg-[#F4ECE2] px-3 py-2 font-mono text-xs font-medium text-[#53606D]"
  >
                    {tag}
                  </span>)}
              </div>
            </TiltCard>)}
        </div>
      </div>
    </RevealSection>;
}
export {
  ExpertiseSection
};
