"use client";
import { useEffect, useRef, useState } from "react";
import { useLocale } from "@/components/providers";
import { site } from "@/config/site";

const MIN_MS = 1800;
const MAX_MS = 4000;
const KEY = "rm-loaded";

/**
 * First-visit splash: a little truck drives along while boxes drop into it,
 * then it zooms off and reveals the site. Pure SVG + CSS so it shows from the
 * very first paint; shown once per browser session.
 */
export default function Loader() {
  const { t, locale } = useLocale();
  const ref = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (document.documentElement.classList.contains("no-loader")) { setGone(true); return; }
    const start = performance.now();
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      const wait = Math.max(0, MIN_MS - (performance.now() - start));
      setTimeout(() => {
        el.classList.add("loader-out");
        try { sessionStorage.setItem(KEY, "1"); } catch {}
        setTimeout(() => setGone(true), 1100);
      }, wait);
    };
    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });
    const cap = setTimeout(finish, MAX_MS);
    return () => { window.removeEventListener("load", finish); clearTimeout(cap); };
  }, []);

  if (gone) return null;
  return (
    <div id="site-loader" ref={ref} role="status" aria-live="polite" aria-label={t.loader[0]}>
      <div className="loader-stage">
        <svg viewBox="0 0 260 140" className="loader-svg" aria-hidden>
          <defs>
            {/* boxes are only visible above the cargo top, so they "fall into" the truck */}
            <clipPath id="ld-drop"><rect x="0" y="-120" width="260" height="162" /></clipPath>
            <linearGradient id="ld-beam" x1="0" x2="1">
              <stop offset="0" stopColor="#ffd89a" stopOpacity=".55" />
              <stop offset="1" stopColor="#ffd89a" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* road */}
          <rect x="0" y="121" width="260" height="1.5" rx=".75" fill="#2c4a7c" />
          <g className="ld-dashes">
            {Array.from({ length: 12 }).map((_, i) => (
              <rect key={i} x={i * 30} y="128" width="14" height="2.5" rx="1.25" fill="#f2a93b" />
            ))}
          </g>

          {/* exhaust puffs */}
          <g className="ld-puffs" fill="#8fa6c2">
            <circle className="ld-puff" cx="34" cy="104" r="4" />
            <circle className="ld-puff" cx="34" cy="104" r="4" style={{ animationDelay: ".3s" }} />
            <circle className="ld-puff" cx="34" cy="104" r="4" style={{ animationDelay: ".6s" }} />
          </g>

          <g className="ld-truck">
            <g className="ld-body">
              {/* headlight beam */}
              <polygon points="206,90 252,80 252,108 206,96" fill="url(#ld-beam)" />
              {/* falling boxes */}
              <g clipPath="url(#ld-drop)">
                {[{ x: 52, d: "0s" }, { x: 82, d: ".45s" }, { x: 112, d: ".9s" }].map((b) => (
                  <g key={b.x} className="ld-box" style={{ animationDelay: b.d }}>
                    <rect x={b.x} y="0" width="24" height="20" rx="2" fill="#c8955b" />
                    <rect x={b.x + 9.5} y="0" width="5" height="20" fill="#e8c88f" />
                  </g>
                ))}
              </g>
              {/* cargo */}
              <rect x="40" y="40" width="112" height="62" rx="6" fill="#f3f1ec" />
              <rect x="44" y="40" width="104" height="4" rx="2" fill="#d6d0c3" />
              <rect x="52" y="58" width="88" height="24" rx="3" fill="#0b1a33" />
              <rect x="58" y="63.5" width="13" height="13" rx="2" fill="#f2a93b" />
              <rect x="77" y="65" width="54" height="4.5" rx="2" fill="#fff" />
              <rect x="77" y="73" width="36" height="3.5" rx="1.75" fill="#f2a93b" />
              <rect x="40" y="95" width="112" height="4" fill="#f2a93b" />
              {/* chassis */}
              <rect x="36" y="100" width="172" height="8" rx="3" fill="#141a26" />
              {/* cab */}
              <rect x="152" y="56" width="52" height="48" rx="11" fill="#f2a93b" />
              <rect x="152" y="51" width="34" height="9" rx="4.5" fill="#0b1a33" />
              <rect x="177" y="64" width="22" height="17" rx="3.5" fill="#1d3157" />
              <rect x="180" y="66.5" width="6" height="12" rx="2" fill="#2f4c80" />
              <rect x="161" y="66" width="11" height="14" rx="2.5" fill="#1d3157" />
              <circle cx="202" cy="93" r="3.2" fill="#fff6e0" />
              <rect x="200" y="98" width="9" height="6" rx="2" fill="#141a26" />
            </g>
            {/* wheels */}
            {[66, 94, 182].map((cx) => (
              <g key={cx} className="ld-wheel" style={{ transformOrigin: `${cx}px 110px` }}>
                <circle cx={cx} cy="110" r="11" fill="#141a26" />
                <circle cx={cx} cy="110" r="5.5" fill="#c7ccd4" />
                <rect x={cx - 1} y="99.5" width="2" height="6" rx="1" fill="#c7ccd4" />
                <rect x={cx - 1} y="114.5" width="2" height="6" rx="1" fill="#c7ccd4" />
              </g>
            ))}
          </g>
        </svg>

        <p className="loader-brand font-display">{site.name[locale]}</p>
        <div className="loader-steps" aria-hidden>
          {t.loader.map((s) => <span key={s}>{s}</span>)}
        </div>
        <div className="loader-bar"><span /></div>
      </div>
    </div>
  );
}
