"use client";

import { useEffect } from "react";

export default function ProjectsPage() {
  // Scroll Reveal animations
  useEffect(() => {
    const revealElements = document.querySelectorAll(".reveal");
    if (revealElements.length === 0) return;

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal-visible");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });

    return () => {
      revealObserver.disconnect();
    };
  }, []);

  return (
    <>
      {/* Hero Header for Projects */}
      <section id="projects-hero" style={{ padding: "160px 0 60px 0", borderBottom: "1px solid var(--color-charcoal-light)" }}>
        <div className="container" style={{ textAlign: "center" }}>
          <div className="section-tag">// COMMUNITY LABS</div>
          <h1 className="hero-title" style={{ fontSize: "60px", marginBottom: "16px" }}>COMMUNITY PROJECTS</h1>
          <p className="hero-subtitle" style={{ maxWidth: "600px", margin: "0 auto", color: "var(--color-steel)" }}>
            Coordinated group purchases, custom-designed accessories, and safety gear upgrades developed specifically for the Daihatsu Rocky.
          </p>
        </div>
      </section>

      {/* Projects List Section */}
      <section id="projects" style={{ minHeight: "60vh" }}>
        <div className="container">
          {/* Active Status Announcement Banner */}
          <div className="projects-alert-banner reveal" style={{ borderColor: "var(--color-red)" }}>
            <div className="alert-icon" style={{ color: "var(--color-red)" }}>📢</div>
            <div className="alert-content">
              <div className="alert-title" style={{ color: "var(--color-red)" }}>STATUS: ACTIVE RUN — SAFETY FIRE EXTINGUISHER (ROUND 2)</div>
              <p className="alert-text">
                Round 2 is now officially open! Secure your dry powder fire extinguisher and custom cargo mount. Order window runs from <strong>July 29 to August 05, 2026</strong>. Register your order in our <a href="https://chat.whatsapp.com/JleDzMSLyuv3xAzv1WfDGD" target="_blank" rel="noopener noreferrer" className="alert-link">WhatsApp Group</a>.
              </p>
            </div>
          </div>

          <div className="past-projects-divider reveal">
            <span className="past-projects-label">// PAST RUNS & COMPLETED PROJECTS</span>
            <span className="past-projects-accent"></span>
          </div>

          <div className="projects-grid">
            {/* Project 1 */}
            <div className="project-card reveal reveal-delay-1">
              <span className="project-status pending">DELIVERING</span>
              <div className="project-img-wrapper">
                <div className="bracket top-left"></div>
                <div className="bracket top-right"></div>
                <div className="bracket bottom-left"></div>
                <div className="bracket bottom-right"></div>
                <img src="/images/custom_phone_holder.png" alt="Custom 3D-Printed Phone Mount" />
              </div>
              <div className="project-content">
                <span className="project-tag">CABIN INTERIOR / UTILITY</span>
                <h3 className="project-title">Custom Phone Mount</h3>
                <p className="project-text">
                  A custom-engineered smartphone holder designed specifically for the Daihatsu Rocky dashboard air vent slots. High-strength ABS plastic, vibration-free, and sleek integration.
                </p>
                <table className="project-spec-table">
                  <tbody>
                    <tr>
                      <td className="label">Item</td>
                      <td className="value">Custom Phone Holder</td>
                    </tr>
                    <tr>
                      <td className="label">Order Window</td>
                      <td className="value">Jul 10 - Jul 20, 2026</td>
                    </tr>
                    <tr>
                      <td className="label">Total Orders</td>
                      <td className="value">8 Units</td>
                    </tr>
                    <tr>
                      <td className="label">Delivery</td>
                      <td className="value" style={{ color: "var(--color-warning-yellow)" }}>In Progress</td>
                    </tr>
                  </tbody>
                </table>
                <a href="https://chat.whatsapp.com/JleDzMSLyuv3xAzv1WfDGD" target="_blank" rel="noopener noreferrer" className="btn btn-secondary project-btn">
                  INQUIRE FOR NEXT RUN
                </a>
              </div>
            </div>

            {/* Project 2 */}
            <div className="project-card reveal reveal-delay-2" style={{ borderColor: "var(--color-red)" }}>
              <span className="project-status active">ACTIVE</span>
              <div className="project-img-wrapper">
                <div className="bracket top-left"></div>
                <div className="bracket top-right"></div>
                <div className="bracket bottom-left"></div>
                <div className="bracket bottom-right"></div>
                <img src="/images/fire_extinguisher_kit.png" alt="Safety Fire Extinguisher" />
              </div>
              <div className="project-content">
                <span className="project-tag">SAFETY GEAR / COMPLIANCE</span>
                <h3 className="project-title">Safety Fire Extinguisher</h3>
                <p className="project-text">
                  Heavy-duty dry powder automotive fire extinguisher. Bundled with a custom-fabricated quick-release bracket that installs directly onto the Rocky's factory cargo tie-down points.
                </p>
                <table className="project-spec-table">
                  <tbody>
                    <tr>
                      <td className="label">Item</td>
                      <td className="value">2kg Dry Powder Extinguisher</td>
                    </tr>
                    <tr>
                      <td className="label">Order Window</td>
                      <td className="value">Jul 29 - Aug 05, 2026</td>
                    </tr>
                    <tr>
                      <td className="label">Total Orders</td>
                      <td className="value">Round 2 Open</td>
                    </tr>
                    <tr>
                      <td className="label">Status</td>
                      <td className="value" style={{ color: "var(--color-red)" }}>Open for Orders</td>
                    </tr>
                  </tbody>
                </table>
                <a href="https://chat.whatsapp.com/JleDzMSLyuv3xAzv1WfDGD" target="_blank" rel="noopener noreferrer" className="btn btn-primary project-btn">
                  JOIN GROUP BUY
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
