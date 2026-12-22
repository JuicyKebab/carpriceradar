"use client";

import { useEffect } from "react";
import * as CC from "vanilla-cookieconsent";

const GA_ID = ""; // GA4 meet-ID (G-...); leeg = GA laadt nooit

// GA4 loads only after the visitor accepts analytics: without consent no request goes to Google.
// Ads signals stay denied. Withdrawing consent denies analytics and autoClear removes the _ga cookies.
function loadGA() {
  if (!GA_ID || window.gtag) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "granted" });
  window.gtag("js", new Date());
  window.gtag("config", GA_ID);
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(s);
}

function applyConsent() {
  if (CC.acceptedCategory("analytics")) loadGA();
  else if (typeof window.gtag === "function") window.gtag("consent", "update", { analytics_storage: "denied" });
}

const TR = {
  en: {
    consentModal: {
      title: "We use cookies",
      description:
        "CarPriceRadar uses strictly necessary cookies to function. With your consent we also set analytics cookies to improve the site.",
      acceptAllBtn: "Accept all",
      acceptNecessaryBtn: "Necessary only",
      showPreferencesBtn: "Manage preferences",
      footer: '<a href="/privacy">Privacy policy</a>',
    },
    preferencesModal: {
      title: "Cookie preferences",
      acceptAllBtn: "Accept all",
      acceptNecessaryBtn: "Necessary only",
      savePreferencesBtn: "Save preferences",
      closeIconLabel: "Close",
      sections: [
        {
          title: "Cookie usage",
          description:
            "We use cookies to run the core site features and to improve your experience. Choose per category below.",
        },
        {
          title: "Strictly necessary",
          description:
            "Required for the site to work. Cannot be disabled.",
          linkedCategory: "necessary",
        },
        {
          title: "Analytics",
          description:
            "Helps us understand how the site is used so we can improve it.",
          linkedCategory: "analytics",
        },
        {
          title: "More information",
          description:
            'Questions about our cookies? Read the <a href="/privacy">privacy policy</a>.',
        },
      ],
    },
  },
};

export default function CookieConsent() {
  useEffect(() => {
    CC.run({
      guiOptions: {
        consentModal: { layout: "box", position: "bottom left" },
        preferencesModal: { layout: "box" },
      },
      categories: {
        necessary: { enabled: true, readOnly: true },
        analytics: { autoClear: { cookies: [{ name: /^_ga/ }] } },
      },
      language: { default: "en", translations: TR },
      onFirstConsent: applyConsent,
      onConsent: applyConsent,
      onChange: applyConsent,
    });
  }, []);

  return (
    <button
      type="button"
      className="cpr-cc-revisit"
      aria-label="Cookie preferences"
      onClick={() => CC.showPreferences()}
    >
      Cookies
    </button>
  );
}
