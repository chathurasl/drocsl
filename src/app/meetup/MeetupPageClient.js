"use client";

import { useEffect, useState } from "react";

const WHATSAPP_GROUP_URL = "https://chat.whatsapp.com/JleDzMSLyuv3xAzv1WfDGD";
const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=Nature+Lovers+Resort+Wagawatta+Horana";
const EVENT_TARGET_MS = new Date("2027-01-30T09:00:00+05:30").getTime();

function getTimeRemaining() {
  const diff = Math.max(0, EVENT_TARGET_MS - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    started: diff === 0,
  };
}

export default function MeetupPageClient() {
  const [countdown, setCountdown] = useState(null);
  const [posterOpen, setPosterOpen] = useState(false);

  useEffect(() => {
    setCountdown(getTimeRemaining());
    const timer = setInterval(() => {
      setCountdown(getTimeRemaining());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    document.body.style.overflow = posterOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [posterOpen]);

  useEffect(() => {
    if (!posterOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setPosterOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [posterOpen]);

  useEffect(() => {
    const revealElements = document.querySelectorAll(".reveal");
    if (revealElements.length === 0) return;

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
    return () => revealObserver.disconnect();
  }, []);

  return (
    <>
      {/* Meetup Hero */}
      <section id="meetup-hero" className="meetup-hero">
        <div className="container">
          <div className="meetup-hero-inner">
            <div className="mono-badge" style={{ marginBottom: "20px" }}>
              <span className="hazard-dot"></span>
              <span>EVENT 01 · HISTORIC FIRST GATHERING</span>
            </div>
            <h1 className="hero-title meetup-hero-title">
              INAUGURAL MEMBERS MEET UP
            </h1>
            <p className="hero-subtitle meetup-hero-subtitle">
              Join us for the historic first gathering of Daihatsu Rocky enthusiasts in Sri Lanka.
            </p>

            {/* Live Countdown */}
            <div className="meetup-countdown-grid" aria-label="Countdown to meetup">
              {[
                { label: "DAYS", value: countdown ? String(countdown.days).padStart(2, "0") : "--" },
                { label: "HOURS", value: countdown ? String(countdown.hours).padStart(2, "0") : "--" },
                { label: "MINS", value: countdown ? String(countdown.minutes).padStart(2, "0") : "--" },
                { label: "SECS", value: countdown ? String(countdown.seconds).padStart(2, "0") : "--" },
              ].map((unit) => (
                <div key={unit.label} className="meetup-countdown-box">
                  <div className="meetup-countdown-num">{unit.value}</div>
                  <div className="meetup-countdown-label">{unit.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Poster & Dossier */}
      <section id="meetup-details" className="meetup-details-section">
        <div className="container">
          <div className="meetup-layout-grid">
            {/* Poster Frame */}
            <div className="meetup-poster-col reveal">
              <button
                type="button"
                className="meetup-poster-frame"
                onClick={() => setPosterOpen(true)}
                aria-label="Enlarge official meetup poster"
              >
                <div className="bracket top-left"></div>
                <div className="bracket top-right"></div>
                <div className="bracket bottom-left"></div>
                <div className="bracket bottom-right"></div>
                <img
                  src="/images/events/inaugural-meetup-poster.jpeg"
                  alt="Daihatsu Rocky Club Sri Lanka Inaugural Members Meet Up Poster"
                  className="meetup-poster-img"
                />
                <span className="meetup-poster-zoom">CLICK TO ENLARGE POSTER</span>
              </button>
            </div>

            {/* Event Dossier */}
            <div className="meetup-info-col reveal reveal-delay-1">
              <div className="section-tag">// OFFICIAL INVITATION</div>
              <h2 className="section-title">DAIHATSU ROCKY CLUB SRI LANKA</h2>
              <p className="meetup-lead">
                You are cordially invited to the club&apos;s inaugural island-wide members meetup. Bring your Rocky,
                connect with fellow owners face-to-face, and be part of our first official chapter milestone.
              </p>

              <div className="meetup-notice-pill">
                R.S.V.P. · MEMBERS ONLY · ADMISSION BY INVITATION
              </div>

              <table className="project-spec-table meetup-spec-table">
                <tbody>
                  <tr>
                    <td className="label">Date</td>
                    <td className="value">30th January 2027 (Saturday)</td>
                  </tr>
                  <tr>
                    <td className="label">Time</td>
                    <td className="value">9:00 AM Onwards</td>
                  </tr>
                  <tr>
                    <td className="label">Venue</td>
                    <td className="value">Nature Lovers Resort</td>
                  </tr>
                  <tr>
                    <td className="label">Location</td>
                    <td className="value">Wagawatta, Horana</td>
                  </tr>
                  <tr>
                    <td className="label">Admission</td>
                    <td className="value" style={{ color: "var(--color-warning-yellow)" }}>
                      Members Only · By Invitation
                    </td>
                  </tr>
                </tbody>
              </table>

              <div className="meetup-cta-row">
                <a
                  href={WHATSAPP_GROUP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  R.S.V.P. via WhatsApp Group
                </a>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  Directions (Google Maps)
                </a>
              </div>

              <div className="meetup-highlights">
                <div className="meetup-highlight-item">
                  <span className="meetup-highlight-num">01 //</span>
                  <div>
                    <strong>Rocky Lineup &amp; Showcase</strong>
                    <p>Park together, inspect builds, and capture the first full club lineup.</p>
                  </div>
                </div>
                <div className="meetup-highlight-item">
                  <span className="meetup-highlight-num">02 //</span>
                  <div>
                    <strong>Owner &amp; Tech Exchange</strong>
                    <p>Swap maintenance knowledge, parts contacts, and upgrade ideas in person.</p>
                  </div>
                </div>
                <div className="meetup-highlight-item">
                  <span className="meetup-highlight-num">03 //</span>
                  <div>
                    <strong>Member Fellowship</strong>
                    <p>Meet the crew behind the WhatsApp group in a relaxed resort setting.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Poster Lightbox */}
      {posterOpen && (
        <div
          className="lightbox-overlay active"
          role="dialog"
          aria-modal="true"
          aria-label="Inaugural Members Meet Up Poster"
          onClick={() => setPosterOpen(false)}
        >
          <button
            type="button"
            className="lightbox-btn lightbox-close"
            onClick={() => setPosterOpen(false)}
            aria-label="Close poster preview"
          >
            CLOSE [ESC]
          </button>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-img-wrapper">
              <div className="bracket top-left"></div>
              <div className="bracket top-right"></div>
              <div className="bracket bottom-left"></div>
              <div className="bracket bottom-right"></div>
              <img
                src="/images/events/inaugural-meetup-poster.jpeg"
                alt="Daihatsu Rocky Club Sri Lanka Inaugural Members Meet Up Poster"
                style={{ maxHeight: "82vh", width: "auto" }}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
