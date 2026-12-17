// Helper unic pentru trimiterea evenimentelor către Google Analytics 4 (gtag).
// gtag e încărcat global în app/layout.tsx; funcția eșuează silențios dacă
// scriptul nu s-a încărcat încă sau dacă rulează pe server (SSR).
export function trackEvent(name: string, params?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  try {
    const w = window as unknown as { gtag?: (...args: unknown[]) => void };
    w.gtag?.("event", name, params);
  } catch {
    // Analytics nu trebuie să blocheze niciodată o acțiune a utilizatorului.
  }
}

// Conversii Google Ads (contul ARTDENT SLOBOZIA, tag AW-18129266457).
// Formularul de programare e măsurat prin regula de page load pe /multumim
// (conversia „Book appointment”), deci aici sunt doar click-urile de contact.
const ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || "AW-18129266457";
export const ADS_CONVERSIONS = {
  whatsapp: `${ADS_ID}/pHDACKWTuM4dEJnO2sRD`, // Click WhatsApp site
  phone: `${ADS_ID}/AwHUCKiTuM4dEJnO2sRD`, // Click telefon site
} as const;

export function trackAdsConversion(sendTo: string) {
  trackEvent("conversion", { send_to: sendTo, value: 1.0, currency: "RON" });
}
