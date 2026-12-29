const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_DIGIT_REGEX = /\d/g;
const PHONE_ALLOWED_REGEX = /^[+\d\s().-]+$/;
function validateEnquiryForm(input) {
  const sanitized = {
    fullName: (input.fullName ?? "").trim(),
    email: (input.email ?? "").trim(),
    phone: (input.phone ?? "").trim(),
    company: (input.company ?? "").trim(),
    message: (input.message ?? "").trim(),
    ...input.serviceInterest ? { serviceInterest: input.serviceInterest.trim() } : {}
  };
  const errors = {};
  if (sanitized.fullName.length < 2) {
    errors.fullName = "Please enter your full name (at least 2 characters).";
  } else if (sanitized.fullName.length > 120) {
    errors.fullName = "Full name must be 120 characters or fewer.";
  }
  if (!sanitized.email) {
    errors.email = "Please enter your business or personal email address.";
  } else if (!EMAIL_REGEX.test(sanitized.email)) {
    errors.email = "Please enter a valid email address (e.g. name@company.com).";
  }
  if (!sanitized.phone) {
    errors.phone = "Please enter a contact phone number.";
  } else {
    const digits = sanitized.phone.match(PHONE_DIGIT_REGEX) ?? [];
    if (!PHONE_ALLOWED_REGEX.test(sanitized.phone) || digits.length < 7 || digits.length > 15) {
      errors.phone = "Please enter a valid phone number (7 to 15 digits).";
    }
  }
  if (sanitized.company.length > 120) {
    errors.company = "Company name must be 120 characters or fewer.";
  }
  if (sanitized.message.length < 15) {
    errors.message = "Please share a brief overview of your project (at least 15 characters).";
  } else if (sanitized.message.length > 2e3) {
    errors.message = "Project overview must be 2,000 characters or fewer.";
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized
  };
}
function calculateCardTilt(relativeX, relativeY, maxDegrees = 5) {
  const clampedX = Math.max(-1, Math.min(1, relativeX));
  const clampedY = Math.max(-1, Math.min(1, relativeY));
  const rotateX = Number((-clampedY * maxDegrees).toFixed(2));
  const rotateY = Number((clampedX * maxDegrees).toFixed(2));
  return {
    rotateX: Object.is(rotateX, -0) ? 0 : rotateX,
    rotateY: Object.is(rotateY, -0) ? 0 : rotateY
  };
}
function formatUtcTimestamp(isoString) {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) {
    return "UTC timestamp unavailable";
  }
  const yyyy = date.getUTCFullYear();
  const mm = String(date.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(date.getUTCDate()).padStart(2, "0");
  const hh = String(date.getUTCHours()).padStart(2, "0");
  const min = String(date.getUTCMinutes()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd} ${hh}:${min} UTC`;
}
export {
  calculateCardTilt,
  formatUtcTimestamp,
  validateEnquiryForm
};
