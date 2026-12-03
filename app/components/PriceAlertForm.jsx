"use client";

import { useState } from "react";

// Price-drop capture. Posts to /api/alert, which stores the request in Supabase.
// A daily job (not built yet) will diff scraped rates and email matches.
export default function PriceAlertForm({ iata, city, slug }) {
  const [email, setEmail] = useState("");
  const [date, setDate] = useState("");
  const [state, setState] = useState("idle"); // idle | sending | done | error

  async function onSubmit(e) {
    e.preventDefault();
    if (state === "sending") return;
    setState("sending");
    try {
      const res = await fetch("/api/alert", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, email, pickup_date: date || null }),
      });
      setState(res.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  }

  return (
    <div className="card">
      <div role="status" aria-live="polite">
        {state === "done" && (
          <div>
            <h3 className="big" style={{ fontSize: "1.3rem", margin: 0 }}>You&apos;re set.</h3>
            <p className="muted" style={{ marginTop: 8, marginBottom: 0 }}>
              We&apos;ll email {email} if {iata} rental prices drop
              {date ? ` before ${date}` : ""}. One email, no spam.
            </p>
          </div>
        )}
        {state === "error" && <p className="faint" style={{ margin: "0 0 8px" }}>Something went wrong, please try again.</p>}
      </div>
      {state !== "done" && (
        <>
          <div className="faint">Not booking yet?</div>
          <h3 className="big" style={{ fontSize: "1.3rem", marginTop: 4, marginBottom: 0 }}>
            Get an email when {city} ({iata}) rental prices drop
          </h3>
          <p className="muted" style={{ marginTop: 8, maxWidth: 560 }}>
            Tell us your pickup date and we&apos;ll let you know if the price falls
            before you travel.
          </p>
          <form onSubmit={onSubmit} style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 12 }}>
            <div style={{ flex: "1 1 220px", display: "flex", flexDirection: "column" }}>
            <label htmlFor="alert-email" className="faint" style={{ marginBottom: 4 }}>Email address</label>
            <input
              id="alert-email"
              name="email"
              autoComplete="email"
              type="email"
              required
              placeholder="you@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ padding: "10px 12px", fontSize: 16, borderRadius: 8, border: "1px solid var(--control-border)" }}
            />
            </div>
            <div style={{ flex: "0 1 170px", display: "flex", flexDirection: "column" }}>
            <label htmlFor="alert-date" className="faint" style={{ marginBottom: 4 }}>Pickup date (optional)</label>
            <input
              id="alert-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              style={{ padding: "10px 12px", fontSize: 16, borderRadius: 8, border: "1px solid var(--control-border)" }}
            />
            </div>
            <button type="submit" className="btn accent" style={{ alignSelf: "flex-end" }} disabled={state === "sending"}>
              {state === "sending" ? "Setting up..." : "Alert me"}
            </button>
          </form>
          <p className="faint" style={{ marginTop: 8, marginBottom: 0 }}>
            We keep your email only for this alert. To have it deleted, write to hello@carpriceradar.com.
          </p>
        </>
      )}
    </div>
  );
}
