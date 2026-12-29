import { useEffect } from "react";
import { EnquiryForm } from "./EnquiryForm";
import { CloseIcon } from "./ServiceIcons";
function QuoteModal({
  isOpen,
  defaultServiceInterest,
  onClose
}) {
  useEffect(() => {
    if (!isOpen) return;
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
  }, [isOpen, onClose]);
  if (!isOpen) return null;
  return <div
    role="dialog"
    aria-modal="true"
    aria-labelledby="quote-modal-title"
    className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#101A21]/65 backdrop-blur-xs"
    onClick={(e) => {
      if (e.target === e.currentTarget) onClose();
    }}
  >
      <div className="w-full max-w-xl rounded-2xl bg-[#FFFBF5] border border-[#E8D9C8] shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        <div className="px-6 py-5 bg-[#F3E4D2] text-[#16222B] flex items-center justify-between gap-4 shrink-0">
          <div>
            <p className="text-xs font-medium text-[#A94825]">
              NKL Technologies Pty Ltd
            </p>
            <h2 id="quote-modal-title" className="font-display text-xl font-bold text-[#16222B]">
              Start Your Project &amp; Request a Quote
            </h2>
          </div>
          <button
    type="button"
    onClick={onClose}
    aria-label="Close quote modal"
    className="w-9 h-9 rounded-lg border border-[#DECAB4] text-[#53606D] hover:text-[#16222B] hover:bg-white flex items-center justify-center transition-colors cursor-pointer"
  >
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto">
          <EnquiryForm
    idPrefix="modal-quote"
    defaultServiceInterest={defaultServiceInterest}
    submitLabel="Send Quote Request"
  />
        </div>
      </div>
    </div>;
}
export {
  QuoteModal
};
