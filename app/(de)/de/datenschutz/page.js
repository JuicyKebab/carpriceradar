import { SITE } from "@/lib/site";
import { PRIVACY_LANGUAGES } from "@/lib/langs";

// German version of /privacy. Same content; keep both in step.
export const metadata = {
  title: "Datenschutzerklärung",
  description: "Was CarPriceRadar erhebt und was nicht: keine Konten, kein Verkauf von Daten, Analyse nur mit Ihrer Einwilligung.",
  alternates: {
    canonical: "/de/datenschutz",
    languages: PRIVACY_LANGUAGES,
  },
};

export default function Datenschutz() {
  return (
    <main>
      <section className="hero" style={{ paddingBottom: 20 }}>
        <div className="wrap">
          <p className="eyebrow">Ihre Daten</p>
          <h1>Datenschutzerklärung</h1>
          <p className="lead">
            {SITE.name} sammelt so wenig wie möglich. Was das für Sie bedeutet, steht hier.{" "}
            <a href="/privacy" hrefLang="en" lang="en">Privacy policy in English</a>
          </p>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap" style={{ maxWidth: 680 }}>
          <h2>Keine Konten, keine persönlichen Daten</h2>
          <p className="muted">
            Sie melden sich bei {SITE.name} nicht an, und wir fragen weder nach Name, E-Mail-Adresse noch Zahlungsdaten. Ihre Buchung
            sehen wir nie; sie läuft vollständig auf der Website des Partners.
          </p>

          <h2>Buchungslinks und Cookies der Partner</h2>
          <p className="muted">
            Wenn Sie auf einen Buchungslink klicken, verlassen Sie {SITE.name} und gehen zu einem Partner wie Discover Cars. Dieser
            Partner kann ein Cookie setzen, damit er die Vermittlung uns zuordnen kann, falls Sie buchen. Für dieses Cookie und alles,
            was Sie auf der Website des Partners tun, gilt dessen Datenschutzerklärung, nicht unsere.
          </p>

          <h2>Analyse</h2>
          <p className="muted">
            Nur wenn Sie „Alle akzeptieren“ wählen oder die Analyse in den Cookie-Einstellungen einschalten, lädt die Website Google
            Analytics 4. Dann werden Cookies gesetzt, deren Namen mit _ga beginnen, und Google erhält Daten zu Ihrem Besuch: welche
            Seiten Sie ansehen, wie Sie zu uns gekommen sind, Gerät und Browsertyp sowie einen ungefähren Standort. Google Analytics 4
            protokolliert und speichert keine vollständigen IP-Adressen. Wir nutzen die Berichte nur, um zu sehen, welche Seiten
            hilfreich sind; Werbefunktionen sind ausgeschaltet. Rechtsgrundlage ist Ihre Einwilligung. Google Ireland Limited
            verarbeitet diese Daten für uns; eine Übermittlung in die USA ist auf Grundlage des EU-US Data Privacy Framework möglich.
            Sie können die Einwilligung jederzeit über die Schaltfläche „Cookies“ unten auf jeder Seite widerrufen; die _ga-Cookies
            werden dann entfernt. Wir verkaufen keine Besucherdaten und geben sie nicht weiter.
          </p>

          <h2>Änderungen und Kontakt</h2>
          <p className="muted">
            Ändert sich diese Erklärung, steht die neue Fassung hier. Fragen zum Datenschutz? Sie erreichen uns über unsere{" "}
            <a href="/about" hrefLang="en" lang="en">About-Seite</a> (Englisch).
          </p>
        </div>
      </section>
    </main>
  );
}
