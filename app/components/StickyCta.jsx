"use client";
import { useEffect, useState } from "react";

// Bottom bar that keeps the booking link in view while the visitor reads.
// Shows after the hero CTA has scrolled away, hides near the footer so it
// never covers the mid-page and bottom booking cards' neighbours or the
// footer links. Clicks log as placement "sticky" via /go/dc.
export default function StickyCta({ href, text, button }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const nearEnd = window.innerHeight + y > document.documentElement.scrollHeight - 700;
      setShow(y > 700 && !nearEnd);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("has-cta-bar", show);
    return () => document.documentElement.classList.remove("has-cta-bar");
  }, [show]);
  return (
    <div className={`cta-bar${show ? " is-on" : ""}`} aria-hidden={!show}>
      <div className="cta-bar-in">
        <p className="cta-bar-text">{text}</p>
        <a href={href} className="btn accent cta-bar-btn" rel="sponsored nofollow" target="_blank" tabIndex={show ? 0 : -1}>
          {button} &rarr;
        </a>
      </div>
    </div>
  );
}
