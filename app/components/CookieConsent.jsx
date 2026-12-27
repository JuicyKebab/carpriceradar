"use client";

import { useEffect } from "react";
import * as CC from "vanilla-cookieconsent";

const GA_ID = "G-WPE5WW22WD"; // GA4 meet-ID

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
  de: {
    consentModal: {
      title: "Wir verwenden Cookies",
      description:
        "CarPriceRadar setzt technisch notwendige Cookies. Mit Ihrer Einwilligung setzen wir zusätzlich Analyse-Cookies, um die Website zu verbessern.",
      acceptAllBtn: "Alle akzeptieren",
      acceptNecessaryBtn: "Nur notwendige",
      showPreferencesBtn: "Einstellungen",
      footer: '<a href="/de/datenschutz">Datenschutzerklärung</a>',
    },
    preferencesModal: {
      title: "Cookie-Einstellungen",
      acceptAllBtn: "Alle akzeptieren",
      acceptNecessaryBtn: "Nur notwendige",
      savePreferencesBtn: "Auswahl speichern",
      closeIconLabel: "Schließen",
      sections: [
        {
          title: "Verwendung von Cookies",
          description:
            "Cookies halten die Grundfunktionen der Website am Laufen und helfen uns, sie zu verbessern. Sie entscheiden pro Kategorie.",
        },
        {
          title: "Technisch notwendig",
          description: "Für den Betrieb der Website erforderlich. Lässt sich nicht abschalten.",
          linkedCategory: "necessary",
        },
        {
          title: "Analyse",
          description: "Zeigt uns, wie die Website genutzt wird, damit wir sie verbessern können.",
          linkedCategory: "analytics",
        },
        {
          title: "Mehr Informationen",
          description:
            'Fragen zu unseren Cookies? Lesen Sie die <a href="/de/datenschutz">Datenschutzerklärung</a>.',
        },
      ],
    },
  },
  es: {
    consentModal: {
      title: "Usamos cookies",
      description:
        "CarPriceRadar usa cookies técnicas necesarias. Con su consentimiento también usamos cookies de análisis para mejorar el sitio.",
      acceptAllBtn: "Aceptar todas",
      acceptNecessaryBtn: "Solo necesarias",
      showPreferencesBtn: "Configurar",
      footer: '<a href="/es/privacidad">Política de privacidad</a>',
    },
    preferencesModal: {
      title: "Preferencias de cookies",
      acceptAllBtn: "Aceptar todas",
      acceptNecessaryBtn: "Solo necesarias",
      savePreferencesBtn: "Guardar preferencias",
      closeIconLabel: "Cerrar",
      sections: [
        {
          title: "Uso de cookies",
          description:
            "Las cookies hacen funcionar el sitio y nos ayudan a mejorarlo. Usted decide por categoría.",
        },
        {
          title: "Técnicas necesarias",
          description: "Imprescindibles para que el sitio funcione. No se pueden desactivar.",
          linkedCategory: "necessary",
        },
        {
          title: "Análisis",
          description: "Nos muestra cómo se usa el sitio para poder mejorarlo.",
          linkedCategory: "analytics",
        },
        {
          title: "Más información",
          description:
            '¿Preguntas sobre nuestras cookies? Lea la <a href="/es/privacidad">política de privacidad</a>.',
        },
      ],
    },
  },
};

// lang: "en", "de" or "es", passed by the root layout of each language.
export default function CookieConsent({ lang = "en" }) {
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
      language: { default: lang, translations: TR },
      onFirstConsent: applyConsent,
      onConsent: applyConsent,
      onChange: applyConsent,
    });
  }, [lang]);

  return (
    <button
      type="button"
      className="cpr-cc-revisit"
      aria-label={{ de: "Cookie-Einstellungen", es: "Preferencias de cookies" }[lang] || "Cookie preferences"}
      onClick={() => CC.showPreferences()}
    >
      Cookies
    </button>
  );
}
