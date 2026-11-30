"use client";
import { useEffect } from "react";

type JQueryWindow = Window & { jQuery?: { holdReady: (hold: boolean) => void } };

export type ScriptItem = { src?: string; code?: string };

// Runs the cloned page's original scripts in document order (jQuery, Swiper, theme JS).
export function PageScripts({ scripts, bodyClass, lang }: { scripts: ScriptItem[]; bodyClass: string; lang: string }) {
  useEffect(() => {
    document.body.className = bodyClass;
    document.documentElement.lang = lang;
    document.documentElement.classList.remove("no-js");
    let cancelled = false;
    (async () => {
      // Let React finish hydrating (incl. late Suspense boundaries) before theme JS mutates the DOM.
      await new Promise((r) => (document.readyState === "complete" ? r(null) : window.addEventListener("load", r, { once: true })));
      await new Promise((r) => setTimeout(r, 0));
      for (const s of scripts) {
        if (cancelled) return;
        await new Promise<void>((done) => {
          const el = document.createElement("script");
          if (s.src) {
            el.src = s.src;
            el.onload = el.onerror = () => {
              // Like a parsed WP page, jQuery(ready) must wait until every script (e.g. select2) is loaded.
              if (s.src?.includes("/jquery.min.js")) (window as JQueryWindow).jQuery?.holdReady(true);
              done();
            };
          } else el.text = s.code ?? "";
          document.body.appendChild(el);
          if (!s.src) done();
        });
      }
      (window as JQueryWindow).jQuery?.holdReady(false);
      // The theme binds to these events, which already fired before React mounted.
      document.dispatchEvent(new Event("DOMContentLoaded"));
      window.dispatchEvent(new Event("load"));
    })();
    return () => { cancelled = true; };
  }, [scripts, bodyClass, lang]);
  return null;
}
