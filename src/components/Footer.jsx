import { useState } from "react";
import { NAV_ITEMS, SERVICES } from "../data/nklContent";
function Footer({ isStandalonePage = false }) {
  const [logoFailed, setLogoFailed] = useState(false);
  const currentYear = (/* @__PURE__ */ new Date()).getFullYear();
  return <footer className="bg-[#F1E8DC] text-[#53606D] border-t border-[#E2D2BF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {
    /* Column 1: Brand summary & social links */
  }
          <div>
            <a
    href={isStandalonePage ? "/#home" : "#home"}
    className="inline-flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94B1D]"
  >
              <span className="w-16 h-16 bg-transparent shrink-0 inline-flex items-center justify-center">
                {!logoFailed ? <img
    src="/logo.png"
    alt="NKL Technologies"
    referrerPolicy="no-referrer"
    onError={() => setLogoFailed(true)}
    className="w-full h-full object-contain scale-110"
  /> : <span className="font-display font-bold text-sm text-[#D94B1D]">NKL</span>}
              </span>
              <span className="font-display text-base font-bold text-[#16222B]">
                NKL Technologies
              </span>
            </a>

            <p className="mt-4 text-sm text-[#65717A] leading-relaxed">
              NKL Technologies Pty Ltd engineers scalable web platforms, mobile apps, and
              cloud enterprise integrations for modern businesses.
            </p>

            <div className="mt-5 flex items-center gap-3">
              <a
    href="/contact"
    aria-label="Contact NKL Technologies on LinkedIn"
    className="w-9 h-9 rounded-lg border border-[#E3D5C5] bg-white text-[#65717A] hover:text-[#16222B] hover:border-[#CFAF91] flex items-center justify-center transition-colors"
  >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                  <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
                </svg>
              </a>
              <a
    href="/contact"
    aria-label="NKL Technologies GitHub Engineering"
    className="w-9 h-9 rounded-lg border border-[#E3D5C5] bg-white text-[#65717A] hover:text-[#16222B] hover:border-[#CFAF91] flex items-center justify-center transition-colors"
  >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                  <path d="M12 2C6.475 2 2 6.475 2 12a9.994 9.994 0 0 0 6.838 9.488c.5.087.687-.213.687-.476 0-.237-.013-1.024-.013-1.862-2.512.463-3.162-.612-3.362-1.175-.113-.287-.6-1.175-1.025-1.412-.35-.188-.85-.65-.013-.663.788-.012 1.35.725 1.538 1.025.9 1.512 2.338 1.087 2.912.825.088-.65.35-1.087.638-1.337-2.225-.25-4.55-1.113-4.55-4.938 0-1.088.387-1.987 1.025-2.687-.1-.25-.45-1.275.1-2.65 0 0 .837-.263 2.75 1.024a9.28 9.28 0 0 1 2.5-.337c.85 0 1.7.112 2.5.337 1.912-1.3 2.75-1.024 2.75-1.024.55 1.375.2 2.4.1 2.65.637.7 1.025 1.587 1.025 2.687 0 3.838-2.337 4.688-4.562 4.938.362.312.675.912.675 1.85 0 1.337-.013 2.412-.013 2.75 0 .262.188.574.688.474A10.016 10.016 0 0 0 22 12c0-5.525-4.475-10-10-10Z" />
                </svg>
              </a>
            </div>
          </div>

          {
    /* Column 2: Quick Links */
  }
          <div>
            <h3 className="font-display text-sm font-bold text-[#16222B]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => <li key={item.href}>
                  <a
    href={isStandalonePage && item.href.startsWith("#") ? `/${item.href}` : item.href}
    className="text-[#65717A] hover:text-[#16222B] transition-colors"
  >
                    {item.label}
                  </a>
                </li>)}
            </ul>
          </div>

          {
    /* Column 3: Services */
  }
          <div>
            <h3 className="font-display text-sm font-bold text-[#16222B]">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((service) => <li key={service.id}>
                  <a
    href={isStandalonePage ? "/#services" : "#services"}
    className="text-[#65717A] hover:text-[#16222B] transition-colors"
  >
                    {service.title}
                  </a>
                </li>)}
            </ul>
          </div>

          {
    /* Column 4: Contact Details */
  }
          <div>
            <h3 className="font-display text-sm font-bold text-[#16222B]">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#65717A]">
              <li>
                <span className="block text-xs text-[#7A7168]">Email</span>
                <a
    href="mailto:enquiries@nkltechnologies.com"
    className="text-[#16222B] hover:text-[#A94825] transition-colors"
  >
                  enquiries@nkltechnologies.com
                </a>
              </li>
              <li>
                <span className="block text-xs text-[#7A7168]">Consultation</span>
                <a
    href="/contact"
    className="text-[#16222B] hover:text-[#A94825] transition-colors"
  >
                  Request a technical brief
                </a>
              </li>
              <li>
                <span className="block text-xs text-[#7A7168]">Availability</span>
                <span>24/7 SLA Support Operations</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#E2D2BF] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#65717A]">
          <p>&copy; {currentYear} NKL Technologies. All rights reserved.</p>
          <p>NKL Technologies Pty Ltd · Custom Software &amp; Digital Engineering</p>
        </div>
      </div>
    </footer>;
}
export {
  Footer
};
