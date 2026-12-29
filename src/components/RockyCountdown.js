"use client";

import { useEffect, useState } from "react";

const EVENT_START_MS = new Date("2026-12-29T00:00:00+05:30").getTime();
const EVENT_TARGET_MS = new Date("2027-01-30T09:00:00+05:30").getTime();

function getCountdownState() {
  const now = Date.now();
  const diff = Math.max(0, EVENT_TARGET_MS - now);
  const totalSpan = Math.max(1, EVENT_TARGET_MS - EVENT_START_MS);
  const elapsed = Math.min(totalSpan, Math.max(0, now - EVENT_START_MS));
  const rawPct = (elapsed / totalSpan) * 100;

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    progressPct: Math.min(96, Math.max(10, rawPct)),
    arrived: diff === 0,
  };
}

function RockyHevSvg() {
  return (
    <svg
      viewBox="0 0 120 52"
      className="rocky-hev-svg"
      aria-hidden="true"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Headlight beam */}
      <path d="M108 26 L120 22 L120 34 L108 31 Z" fill="url(#headlightBeam)" />
      {/* Body */}
      <path
        d="M14 35 L14 23 L22 14 C25 11 29 10 35 10 L66 10 C72 10 77 13 82 18 L101 21 C106 22 109 25 109 30 L109 36 L98 36 C98 30 92 26 86 26 C80 26 75 30 75 36 L44 36 C44 30 39 26 33 26 C27 26 22 30 22 36 L14 35 Z"
        fill="#F2F1ED"
        stroke="#0D0D0F"
        strokeWidth="1.5"
      />
      {/* Black roof & floating C-pillar */}
      <path
        d="M25 15 C27 12 30 11 35 11 L65 11 C70 11 74 13 79 18 L24 18 Z"
        fill="#1A1A1D"
      />
      {/* Windows */}
      <path d="M29 13 L45 13 L45 18 L26 18 Z" fill="#2A2F38" />
      <path d="M48 13 L64 13 L73 18 L48 18 Z" fill="#2A2F38" />
      {/* e-SMART HEV blue accent */}
      <rect x="74" y="22" width="7" height="2.5" rx="1" fill="#00C2FF" />
      {/* LED Headlight */}
      <path d="M103 24 L108 25 L108 29 L103 29 Z" fill="#F2B705" />
      {/* Taillight */}
      <rect x="14" y="22" width="4" height="5" fill="#D4241C" />
      {/* Lower cladding */}
      <path d="M45 34 L74 34 L74 37 L45 37 Z" fill="#1A1A1D" />
      {/* Wheels */}
      <circle cx="33" cy="37" r="8.5" fill="#0D0D0F" stroke="#8A8D91" strokeWidth="1.5" />
      <circle cx="33" cy="37" r="4" fill="#8A8D91" />
      <circle cx="86" cy="37" r="8.5" fill="#0D0D0F" stroke="#8A8D91" strokeWidth="1.5" />
      <circle cx="86" cy="37" r="4" fill="#8A8D91" />
      <defs>
        <linearGradient id="headlightBeam" x1="108" y1="28" x2="120" y2="28" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F2B705" stopOpacity="0.65" />
          <stop offset="1" stopColor="#F2B705" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function RockyCountdown({ variant = "full" }) {
  const [state, setState] = useState(null);

  useEffect(() => {
    setState(getCountdownState());
    const timer = setInterval(() => {
      setState(getCountdownState());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const units = [
    { label: "DAYS", value: state ? String(state.days).padStart(2, "0") : "--" },
    { label: "HOURS", value: state ? String(state.hours).padStart(2, "0") : "--" },
    { label: "MINS", value: state ? String(state.minutes).padStart(2, "0") : "--" },
    { label: "SECS", value: state ? String(state.seconds).padStart(2, "0") : "--" },
  ];

  const progress = state ? state.progressPct : 12;

  return (
    <div
      className={`rocky-cluster ${variant === "compact" ? "rocky-cluster--compact" : ""}`}
      aria-label="Rocky HEV meetup countdown"
    >
      {/* Top Telemetry Bar */}
      <div className="rocky-cluster-header">
        <div className="rocky-ready-pill">
          <span className="rocky-ready-dot"></span>
          <span>READY · e-SMART HYBRID</span>
        </div>
        <div className="rocky-trip-meta">
          {state?.arrived ? "ARRIVED AT HORANA" : "DEST: HORANA · 30 JAN 2027"}
        </div>
      </div>

      {/* Road-to-Meetup Progress Track */}
      <div className="rocky-road-track">
        <div className="rocky-road-labels">
          <span>CONVOY START</span>
          <span>NATURE LOVERS RESORT</span>
        </div>
        <div className="rocky-road-lane">
          <div className="rocky-road-fill" style={{ width: `${progress}%` }}></div>
          <div className="rocky-road-dashes"></div>
          <div className="rocky-vehicle-pos" style={{ left: `calc(${progress}% - 44px)` }}>
            <RockyHevSvg />
          </div>
          <div className="rocky-finish-flag" title="Nature Lovers Resort, Horana">
            🏁
          </div>
        </div>
      </div>

      {/* Digital Cluster Dials */}
      <div className="rocky-dials-grid">
        {units.map((unit) => (
          <div key={unit.label} className="rocky-dial-box">
            <span className="rocky-dial-num">{unit.value}</span>
            <span className="rocky-dial-label">{unit.label}</span>
          </div>
        ))}
      </div>

      {/* Hybrid Energy Bar */}
      <div className="rocky-hev-bar">
        <span className="rocky-hev-tag">CHG</span>
        <div className="rocky-hev-meter">
          <span className="seg seg-chg"></span>
          <span className="seg seg-eco"></span>
          <span className="seg seg-pwr"></span>
        </div>
        <span className="rocky-hev-tag">PWR</span>
      </div>
    </div>
  );
}
