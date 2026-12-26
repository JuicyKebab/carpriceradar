"use client";

import { useEffect, useRef } from "react";

// Live preview that resizes to the widget's own reported height, the same way the
// copy-paste snippet does on partner sites, so the preview is never cut off.
export default function EmbedPreview({ slug, title, height }) {
  const ref = useRef(null);
  useEffect(() => {
    const onMessage = (e) => {
      const frame = ref.current;
      if (!frame || e.source !== frame.contentWindow) return;
      if (e.data && e.data.carpriceradarWidget === slug && Number(e.data.height) > 0) {
        frame.style.height = `${Number(e.data.height)}px`;
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [slug]);
  return (
    <iframe
      ref={ref}
      src={`/embed/${slug}.html`}
      title={title}
      loading="lazy"
      style={{ width: "100%", maxWidth: 640, height, border: 0, borderRadius: 14 }}
    />
  );
}
