import { useEffect, useState } from "react";
import { submitEnquiry } from "../utils/enquiryApi";
import {
  formatUtcTimestamp,
  validateEnquiryForm
} from "../utils/validation";
import { ArrowRightIcon, CheckIcon } from "./ServiceIcons";
function EnquiryForm({
  defaultServiceInterest = "",
  idPrefix = "contact",
  submitLabel = "Submit Project Enquiry",
  onSuccess,
  interestTypes = [],
  serviceOptions = [],
  showSelectedInterest = true,
  variant = "default"
}) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [serviceInterest, setServiceInterest] = useState(defaultServiceInterest);
  const [selectedInterestType, setSelectedInterestType] = useState("");
  const [selectedService, setSelectedService] = useState("");
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [receipt, setReceipt] = useState(null);
  const isContactVariant = variant === "contact";
  const focusClasses = isContactVariant ? "focus:ring-[#20A89D]/20 focus:border-[#168C85]" : "focus:ring-[#E45119]/20 focus:border-[#E45119]";
  const submitClasses = isContactVariant ? "bg-[#147B78] hover:bg-[#0D6664] disabled:bg-[#9AB9B8]" : "bg-[#E45119] hover:bg-[#C84417] disabled:bg-[#D9A08A]";
  const chipSelectedClasses = isContactVariant ? "border-[#142A36] bg-[#142A36] text-white" : "border-[#16222B] bg-[#16222B] text-white";
  const chipIdleClasses = isContactVariant ? "border-[#DDE5EA] bg-[#F4F7F9] text-[#485567] hover:border-[#79BDB8]" : "border-[#E8D9C8] bg-[#FFFDF9] text-[#53606D] hover:border-[#D9B69D]";
  useEffect(() => {
    setServiceInterest(defaultServiceInterest);
    setSelectedInterestType("");
    setSelectedService("");
  }, [defaultServiceInterest]);
  const selectInterestType = (interest) => {
    const nextInterest = selectedInterestType === interest ? "" : interest;
    setSelectedInterestType(nextInterest);
    setServiceInterest(
      [nextInterest, selectedService].filter(Boolean).join(" \u2014 ") || defaultServiceInterest
    );
  };
  const selectService = (service) => {
    const nextService = selectedService === service ? "" : service;
    setSelectedService(nextService);
    setServiceInterest(
      [selectedInterestType, nextService].filter(Boolean).join(" \u2014 ") || defaultServiceInterest
    );
  };
  const clearFieldError = (field) => {
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };
  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitError(null);
    const validation = validateEnquiryForm({
      fullName,
      email,
      phone,
      company,
      message,
      serviceInterest
    });
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    setIsSubmitting(true);
    try {
      const response = await submitEnquiry(validation.sanitized);
      setReceipt(response);
      setFullName("");
      setEmail("");
      setPhone("");
      setCompany("");
      setMessage("");
      setSelectedInterestType("");
      setSelectedService("");
      setServiceInterest(defaultServiceInterest);
      onSuccess?.(response);
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : "Unable to submit enquiry right now. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };
  if (receipt) {
    return <div
      role="status"
      aria-live="polite"
      className="rounded-xl border border-[#C6D5BF] bg-[#F3F7F1] p-6 sm:p-7"
    >
        <div className="flex items-start gap-3.5">
          <span className="w-9 h-9 rounded-lg bg-[#4B6144] text-white flex items-center justify-center shrink-0">
            <CheckIcon className="w-5 h-5" />
          </span>
          <div>
            <h4 className="font-display text-lg font-bold text-[#16222B]">
              Enquiry Received
            </h4>
            <p className="mt-1.5 text-sm text-[#37434D] leading-relaxed">
              {receipt.message} An engineering lead will review your brief and follow up
              within one business day.
            </p>
            <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-[#C6D5BF] text-xs font-mono">
              <div>
                <dt className="text-[#596570]">Reference ID</dt>
                <dd className="mt-0.5 font-semibold text-[#16222B] tabular-nums">
                  {receipt.id}
                </dd>
              </div>
              <div>
                <dt className="text-[#596570]">Logged Timestamp</dt>
                <dd className="mt-0.5 font-semibold text-[#16222B] tabular-nums">
                  {formatUtcTimestamp(receipt.createdAtUtc)}
                </dd>
              </div>
            </dl>
            <button
      type="button"
      onClick={() => setReceipt(null)}
      className="mt-5 inline-flex items-center px-4 py-2 text-xs font-semibold text-[#16222B] bg-white border border-[#E8D9C8] hover:bg-[#FFF7EE] rounded-lg transition-colors cursor-pointer"
    >
              Send another enquiry
            </button>
          </div>
        </div>
      </div>;
  }
  return <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {serviceInterest && showSelectedInterest && <div
    className={`flex items-center justify-between gap-2 rounded-lg border px-3.5 py-2 text-xs ${isContactVariant ? "border-[#B8DEDA] bg-[#EFF9F7] text-[#1E605D]" : "border-[#E8C3AD] bg-[#FFF0E8] text-[#7F3B1A]"}`}
  >
          <span>
            Selected focus: <strong className="font-semibold">{serviceInterest}</strong>
          </span>
          <button
    type="button"
    onClick={() => setServiceInterest("")}
    className={`font-semibold cursor-pointer ${isContactVariant ? "text-[#147B78] hover:text-[#142A36]" : "text-[#A94825] hover:text-[#16222B]"}`}
  >
            Clear selection
          </button>
        </div>}

      {interestTypes.length > 0 && <fieldset>
          <legend className="mb-2 text-[10px] font-bold tracking-[0.16em] text-[#7E8794]">
            ENQUIRY TYPE
          </legend>
          <div className="flex flex-wrap gap-2">
            {interestTypes.map((interest) => <button
    key={interest}
    type="button"
    aria-pressed={selectedInterestType === interest}
    onClick={() => selectInterestType(interest)}
    className={`rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#168C85] ${selectedInterestType === interest ? chipSelectedClasses : chipIdleClasses}`}
  >
                {interest}
              </button>)}
          </div>
        </fieldset>}

      {serviceOptions.length > 0 && <fieldset>
          <legend className="mb-2 text-[10px] font-bold tracking-[0.16em] text-[#7E8794]">
            SERVICE AREA
          </legend>
          <div className="flex flex-wrap gap-2">
            {serviceOptions.map((service) => <button
    key={service}
    type="button"
    aria-pressed={selectedService === service}
    onClick={() => selectService(service)}
    className={`rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#168C85] ${selectedService === service ? chipSelectedClasses : chipIdleClasses}`}
  >
                {service}
              </button>)}
          </div>
        </fieldset>}

      {submitError && <div
    role="alert"
    className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
  >
          {submitError}
        </div>}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
    htmlFor={`${idPrefix}-fullName`}
    className="block text-xs font-semibold text-[#37434D] mb-1.5"
  >
            Full Name             <span className="text-[#D94B1D]">*</span>
          </label>
          <input
    id={`${idPrefix}-fullName`}
    name="fullName"
    type="text"
    required
    autoComplete="name"
    placeholder="Alex Morgan"
    value={fullName}
    onChange={(e) => {
      setFullName(e.target.value);
      clearFieldError("fullName");
    }}
    aria-invalid={Boolean(errors.fullName)}
    className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#16222B] placeholder:text-[#8B939A] bg-white focus:outline-none focus:ring-2 ${focusClasses} transition-colors ${errors.fullName ? "border-red-500" : "border-[#D8CFC2]"}`}
  />
          {errors.fullName && <p className="mt-1 text-xs text-red-700">{errors.fullName}</p>}
        </div>

        <div>
          <label
    htmlFor={`${idPrefix}-email`}
    className="block text-xs font-semibold text-[#37434D] mb-1.5"
  >
            Work Email             <span className="text-[#D94B1D]">*</span>
          </label>
          <input
    id={`${idPrefix}-email`}
    name="email"
    type="email"
    required
    autoComplete="email"
    placeholder="alex@company.com"
    value={email}
    onChange={(e) => {
      setEmail(e.target.value);
      clearFieldError("email");
    }}
    aria-invalid={Boolean(errors.email)}
    className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#16222B] placeholder:text-[#8B939A] bg-white focus:outline-none focus:ring-2 ${focusClasses} transition-colors ${errors.email ? "border-red-500" : "border-[#D8CFC2]"}`}
  />
          {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
    htmlFor={`${idPrefix}-phone`}
    className="block text-xs font-semibold text-[#37434D] mb-1.5"
  >
            Phone Number             <span className="text-[#D94B1D]">*</span>
          </label>
          <input
    id={`${idPrefix}-phone`}
    name="phone"
    type="tel"
    required
    autoComplete="tel"
    placeholder="+61 400 123 456"
    value={phone}
    onChange={(e) => {
      setPhone(e.target.value);
      clearFieldError("phone");
    }}
    aria-invalid={Boolean(errors.phone)}
    className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#16222B] placeholder:text-[#8B939A] bg-white focus:outline-none focus:ring-2 ${focusClasses} transition-colors ${errors.phone ? "border-red-500" : "border-[#D8CFC2]"}`}
  />
          {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone}</p>}
        </div>

        <div>
          <label
    htmlFor={`${idPrefix}-company`}
    className="block text-xs font-semibold text-[#37434D] mb-1.5"
  >
            Company Name
          </label>
          <input
    id={`${idPrefix}-company`}
    name="company"
    type="text"
    autoComplete="organization"
    placeholder="Company Pty Ltd"
    value={company}
    onChange={(e) => {
      setCompany(e.target.value);
      clearFieldError("company");
    }}
    aria-invalid={Boolean(errors.company)}
    className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#16222B] placeholder:text-[#8B939A] bg-white focus:outline-none focus:ring-2 ${focusClasses} transition-colors ${errors.company ? "border-red-500" : "border-[#D8CFC2]"}`}
  />
          {errors.company && <p className="mt-1 text-xs text-red-700">{errors.company}</p>}
        </div>
      </div>

      <div>
        <label
    htmlFor={`${idPrefix}-message`}
    className="block text-xs font-semibold text-[#37434D] mb-1.5"
  >
          Project Scope &amp; Goals           <span className="text-[#D94B1D]">*</span>
        </label>
        <textarea
    id={`${idPrefix}-message`}
    name="message"
    rows={4}
    required
    placeholder="Describe your product goals, target platforms (Web, iOS/Android, APIs), and ideal timeline..."
    value={message}
    onChange={(e) => {
      setMessage(e.target.value);
      clearFieldError("message");
    }}
    aria-invalid={Boolean(errors.message)}
    className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#16222B] placeholder:text-[#8B939A] bg-white focus:outline-none focus:ring-2 ${focusClasses} transition-colors resize-y ${errors.message ? "border-red-500" : "border-[#D8CFC2]"}`}
  />
        {errors.message && <p className="mt-1 text-xs text-red-700">{errors.message}</p>}
      </div>

      <button
    type="submit"
    disabled={isSubmitting}
    className={`w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white ${submitClasses} rounded-xl transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#168C85]`}
  >
        <span>{isSubmitting ? "Submitting Enquiry..." : submitLabel}</span>
        {!isSubmitting && <ArrowRightIcon className="w-4 h-4" />}
      </button>
    </form>;
}
export {
  EnquiryForm
};
