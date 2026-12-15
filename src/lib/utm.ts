import { sanitizeText } from "./validation";

export interface UtmParams {
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  utmTerm: string;
  utmContent: string;
}

const EMPTY_UTM: UtmParams = {
  utmSource: "",
  utmMedium: "",
  utmCampaign: "",
  utmTerm: "",
  utmContent: "",
};

const STORAGE_KEY = "ezhil-utm-attribution";

function cleanUtmValue(raw: string | null): string {
  if (!raw) return "";
  return sanitizeText(raw).replace(/[^\w.\-:@/+ ]/g, "").slice(0, 80);
}

/**
 * Safely captures standard UTM query parameters into sessionStorage when present.
 */
export function captureUtmFromUrl(): UtmParams {
  if (typeof window === "undefined") return EMPTY_UTM;
  try {
    const params = new URLSearchParams(window.location.search);
    const utmSource = cleanUtmValue(params.get("utm_source"));
    const utmMedium = cleanUtmValue(params.get("utm_medium"));
    const utmCampaign = cleanUtmValue(params.get("utm_campaign"));
    const utmTerm = cleanUtmValue(params.get("utm_term"));
    const utmContent = cleanUtmValue(params.get("utm_content"));

    if (utmSource || utmMedium || utmCampaign || utmTerm || utmContent) {
      const captured: UtmParams = { utmSource, utmMedium, utmCampaign, utmTerm, utmContent };
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(captured));
      return captured;
    }
    return getStoredUtm();
  } catch {
    return EMPTY_UTM;
  }
}

/**
 * Reads previously captured UTM parameters from sessionStorage without throwing.
 */
export function getStoredUtm(): UtmParams {
  if (typeof window === "undefined") return EMPTY_UTM;
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_UTM;
    const parsed = JSON.parse(raw) as Partial<UtmParams>;
    return {
      utmSource: cleanUtmValue(parsed.utmSource ?? ""),
      utmMedium: cleanUtmValue(parsed.utmMedium ?? ""),
      utmCampaign: cleanUtmValue(parsed.utmCampaign ?? ""),
      utmTerm: cleanUtmValue(parsed.utmTerm ?? ""),
      utmContent: cleanUtmValue(parsed.utmContent ?? ""),
    };
  } catch {
    return EMPTY_UTM;
  }
}
