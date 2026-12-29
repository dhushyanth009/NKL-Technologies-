const DEFAULT_API_URL = "/api/enquiries";
function getEnquiryEndpoint() {
  const configured = import.meta.env.VITE_ENQUIRY_API_URL;
  if (typeof configured === "string" && configured.trim().length > 0) {
    return configured.trim();
  }
  return DEFAULT_API_URL;
}
async function submitEnquiry(payload) {
  const endpoint = getEnquiryEndpoint();
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json"
    },
    body: JSON.stringify(payload)
  });
  const data = await response.json().catch(() => null);
  if (!response.ok) {
    const serverMessage = data && typeof data === "object" && "error" in data && typeof data.error === "string" ? data.error : `Request failed with status ${response.status}. Please try again.`;
    throw new Error(serverMessage);
  }
  return data;
}
export {
  getEnquiryEndpoint,
  submitEnquiry
};
