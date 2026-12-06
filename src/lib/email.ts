// EmailJS config — same provider/payload as the previous CRA site.
// Env names migrated from REACT_APP_* → NEXT_PUBLIC_* for Next.js.

export const emailConfig = {
  serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "",
  templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "",
  publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "",
};

export const isContactEmailConfigured = !!(
  emailConfig.serviceId &&
  emailConfig.templateId &&
  emailConfig.publicKey
);
