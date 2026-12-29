import { useEffect } from "react";
import { ArrowRightIcon, CheckIcon, CloseIcon, ServiceIcon } from "./ServiceIcons";
function ServiceDetailModal({
  service,
  onClose,
  onRequestQuote
}) {
  useEffect(() => {
    if (!service) return;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [service, onClose]);
  if (!service) return null;
  return <div
    role="dialog"
    aria-modal="true"
    aria-labelledby="service-modal-title"
    className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#101A21]/65 backdrop-blur-xs"
    onClick={(e) => {
      if (e.target === e.currentTarget) onClose();
    }}
  >
      <div className="w-full max-w-lg rounded-2xl bg-[#FFFBF5] border border-[#E8D9C8] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        <div className="p-6 border-b border-[#E8D9C8] flex items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-[#FFF0E8] border border-[#E8D9C8] text-[#D94B1D] flex items-center justify-center shrink-0">
              <ServiceIcon name={service.icon} className="w-6 h-6" />
            </div>
            <div>
              <p className="font-mono text-xs font-semibold text-[#7A838A]">
                Service {service.index} · {service.timeline}
              </p>
              <h2 id="service-modal-title" className="mt-1 font-display text-xl font-bold text-[#16222B]">
                {service.title}
              </h2>
            </div>
          </div>

          <button
    type="button"
    onClick={onClose}
    aria-label="Close service details"
    className="w-9 h-9 rounded-lg border border-[#E8D9C8] text-[#596570] hover:text-[#16222B] hover:bg-[#F4ECE2] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
  >
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5 overflow-y-auto">
          <p className="text-sm text-[#46525C] leading-relaxed">
            {service.summary}
          </p>

          <div className="rounded-xl bg-[#F7F0E7] border border-[#E8D9C8] p-4">
            <p className="text-xs font-semibold text-[#16222B]">
              Key Deliverables
            </p>
            <ul className="mt-3 space-y-2.5">
              {service.deliverables.map((item) => <li key={item} className="flex items-start gap-2.5 text-sm text-[#37434D]">
                  <span className="mt-0.5 text-[#52664B] shrink-0">
                    <CheckIcon className="w-4 h-4" />
                  </span>
                  <span>{item}</span>
                </li>)}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold text-[#596570]">Core Stack</p>
            <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-[#37434D]">
              {service.stack.map((tech, idx) => <span key={tech} className="inline-flex items-center gap-2.5">
                  {idx > 0 && <span aria-hidden="true" className="text-[#C9BFAF]">·</span>}
                  <span>{tech}</span>
                </span>)}
            </div>
          </div>
        </div>

        <div className="px-6 py-4 bg-[#F7F0E7] border-t border-[#E8D9C8] flex items-center justify-end gap-3">
          <button
    type="button"
    onClick={onClose}
    className="px-4 py-2.5 text-sm font-semibold text-[#46525C] hover:text-[#16222B] rounded-lg cursor-pointer"
  >
            Close
          </button>
          <button
    type="button"
    onClick={() => onRequestQuote(service.title)}
    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#E45119] hover:bg-[#C84417] rounded-lg transition-colors cursor-pointer"
  >
            <span>Request Quote for This Service</span>
            <ArrowRightIcon className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>;
}
export {
  ServiceDetailModal
};
