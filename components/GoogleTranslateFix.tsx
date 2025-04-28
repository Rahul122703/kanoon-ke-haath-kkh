"use client";

import { useEffect } from "react";

export default function GoogleTranslateFix() {
  useEffect(() => {
    const styleTag = document.createElement("style");
    styleTag.id = "google-translate-style-fix";
    styleTag.innerHTML = `
      .goog-te-banner-frame.skiptranslate,
      .goog-te-gadget-icon,
      .goog-te-menu-value,
      .goog-te-balloon-frame,
      .goog-tooltip,
      .goog-tooltip:hover {
        display: none !important;
      }

      .goog-te-combo {
        margin: 0 !important;
      }

      .goog-text-highlight {
        background: none !important;
        box-shadow: none !important;
      }

      body {
        top: 0 !important;
      }
    `;
    document.head.appendChild(styleTag);

    return () => {
      const existing = document.getElementById("google-translate-style-fix");
      if (existing) existing.remove();
    };
  }, []);

  return null; // Pure logic component
}
