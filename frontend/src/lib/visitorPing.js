import emailjs from "@emailjs/browser";
import { emailConfig, isVisitorEmailConfigured } from "../config/email";

const STORAGE_KEY = "visitor_ping_last_sent_at";
const ONE_DAY_MS = 24 * 60 * 60 * 1000;

const getApproxLocation = async () => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 4500);

  try {
    const res = await fetch("https://ipapi.co/json/", { signal: controller.signal });
    const data = await res.json();
    return {
      ip: data.ip,
      city: data.city,
      region: data.region,
      country: data.country_name,
      postal: data.postal,
      latitude: data.latitude,
      longitude: data.longitude,
      timezone: data.timezone,
      org: data.org,
    };
  } catch {
    return {};
  } finally {
    clearTimeout(timeoutId);
  }
};

export const sendVisitorPing = async ({ pageUrl, referrer }) => {
  if (!isVisitorEmailConfigured) return { ok: false, reason: "not_configured" };

  const last = Number(localStorage.getItem(STORAGE_KEY) || "0");
  const now = Date.now();
  if (last && now - last < ONE_DAY_MS) return { ok: false, reason: "throttled" };

  const loc = await getApproxLocation();

  const payload = {
    page_url: pageUrl,
    referrer: referrer || "direct",
    user_agent: navigator.userAgent,
    language: navigator.language,
    platform: navigator.platform,
    timestamp: new Date().toISOString(),
    ip: loc.ip || "unknown",
    city: loc.city || "unknown",
    region: loc.region || "unknown",
    country: loc.country || "unknown",
    postal: loc.postal || "unknown",
    latitude: loc.latitude || "unknown",
    longitude: loc.longitude || "unknown",
    timezone: loc.timezone || "unknown",
    org: loc.org || "unknown",
    maps_link:
      loc.latitude && loc.longitude
        ? `https://www.google.com/maps?q=${loc.latitude},${loc.longitude}`
        : "unknown",
  };

  try {
    await emailjs.send(
      emailConfig.serviceId,
      emailConfig.visitorTemplateId,
      payload,
      emailConfig.publicKey
    );
    localStorage.setItem(STORAGE_KEY, String(now));
    return { ok: true };
  } catch (err) {
    return { ok: false, reason: "send_failed", error: err };
  }
};
