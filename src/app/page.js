"use client";

import { useEffect, useState } from "react";

const allGalleryItems = [
  { src: "/images/cars_optimized/Lasadh-Colombo-1.jpg", alt: "Daihatsu Rocky - Lasadh", loc: "COLOMBO", tag: "LASADH" },
  { src: "/images/cars_optimized/Aravinda-Colombo-1.jpg", alt: "Daihatsu Rocky - Aravinda", loc: "COLOMBO", tag: "ARAVINDA" },
  { src: "/images/cars_optimized/Tharindu-Colombo-1.jpg", alt: "Daihatsu Rocky - Tharindu", loc: "COLOMBO", tag: "THARINDU" },
  { src: "/images/cars_optimized/Sandun-Colombo-1.jpg", alt: "Daihatsu Rocky beach ride - Sandun", loc: "COLOMBO", tag: "SANDUN" },
  { src: "/images/cars_optimized/Leo-Kandy-1.jpg", alt: "Daihatsu Rocky - Leo", loc: "KANDY", tag: "LEO" },
  { src: "/images/cars_optimized/Chathura-Ella-1.jpg", alt: "Daihatsu Rocky rig - Chathura", loc: "ELLA", tag: "CHATHURA" },
  { src: "/images/cars_optimized/Chathura-Ella-2.jpg", alt: "Daihatsu Rocky trail - Chathura", loc: "ELLA", tag: "CHATHURA" },
  { src: "/images/cars_optimized/Aruna-Jaffna-1.jpg", alt: "Daihatsu Rocky - Aruna", loc: "JAFFNA", tag: "ARUNA" },
  { src: "/images/cars_optimized/Aruna-Jaffna-2.jpg", alt: "Daihatsu Rocky - Aruna", loc: "JAFFNA", tag: "ARUNA" },
  { src: "/images/cars_optimized/Chathura-Kataragama.jpg", alt: "Daihatsu Rocky - Chathura", loc: "KATARAGAMA", tag: "CHATHURA" },
  { src: "/images/cars_optimized/Aravinda-Sigiriya-1.jpg", alt: "Daihatsu Rocky - Aravinda", loc: "SIGIRIYA", tag: "ARAVINDA" },
  { src: "/images/cars_optimized/Ramith-Colombo-1.jpg", alt: "Daihatsu Rocky - Ramith", loc: "COLOMBO", tag: "RAMITH" },
];

const EVENT_TARGET_MS = new Date("2027-01-30T09:00:00+05:30").getTime();

function getTimeRemaining() {
  const diff = Math.max(0, EVENT_TARGET_MS - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function Home() {
  const [galleryItems, setGalleryItems] = useState([]);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [countdown, setCountdown] = useState(null);

  useEffect(() => {
    setCountdown(getTimeRemaining());
    const timer = setInterval(() => {
      setCountdown(getTimeRemaining());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // 1. Load 3 random preview items on mount (ensuring at least one is Chathura's ride)
  useEffect(() => {
    const shuffleArray = (array) => {
      const arr = [...array];
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      return arr;
    };
    
    const chathuraItems = allGalleryItems.filter(item => item.tag === "CHATHURA");
    const otherItems = allGalleryItems.filter(item => item.tag !== "CHATHURA");
    
    const shuffledChathura = shuffleArray(chathuraItems);
    const shuffledOthers = shuffleArray(otherItems);
    
    const selected = [shuffledChathura[0], ...shuffledOthers.slice(0, 2)];
    setGalleryItems(shuffleArray(selected));
  }, []);

  // 2. Body scroll lock when lightbox is active
  useEffect(() => {
    if (lightboxIndex !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightboxIndex]);

  // 3. Lightbox keyboard controls
  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev + 1) % galleryItems.length);
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) => (prev - 1 + galleryItems.length) % galleryItems.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, galleryItems.length]);

  // 4. Smooth scrolling for internal anchor links
  useEffect(() => {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    const handleAnchorClick = (e) => {
      const targetId = e.currentTarget.getAttribute("href");
      if (targetId === "#") return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const headerElement = document.getElementById("main-header");
        const headerHeight = headerElement ? headerElement.offsetHeight : 80;
        const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth"
        });
      }
    };

    anchorLinks.forEach(link => {
      link.addEventListener("click", handleAnchorClick);
    });

    return () => {
      anchorLinks.forEach(link => {
        link.removeEventListener("click", handleAnchorClick);
      });
    };
  }, []);

  // 5. Scroll Reveal animations (triggers when galleryItems populate)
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
  }, [galleryItems]);

  return (
    <>
      {/* Hero Section */}
      <section id="hero" style={{ backgroundImage: "url('/images/rocky_hero.jpg')" }}>
        <div className="hero-bg-overlay"></div>
        <div className="hero-container">
          <div className="hero-warning-banner">
            <span className="banner-tag">EST. 2026</span>
            <span className="banner-text">THE ULTIMATE NETWORK FOR ALL ROCKY OWNERS IN SRI LANKA</span>
          </div>
          <div className="mono-badge">
            <span className="hazard-dot"></span>
            <span>SRI LANKA · COMMUNITY</span>
          </div>
          <h1 className="hero-title">DAIHATSU ROCKY<br />OWNERS CLUB SRI LANKA</h1>
          <p className="hero-subtitle">
            Join the premier independent community for all Daihatsu Rocky owners in Sri Lanka. Connecting Rocky drivers
            across the island for technical discussions, parts sourcing, and regular meetups.
          </p>
          <div className="hero-actions">
            <a href="https://forms.gle/qzbt2YLYWcgsU4Di6" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Register Info
            </a>
            <a href="https://chat.whatsapp.com/JleDzMSLyuv3xAzv1WfDGD" target="_blank" rel="noopener noreferrer"
              className="btn btn-secondary">
              WhatsApp Group
            </a>
            <a href="https://www.facebook.com/share/g/14etbxDtwHV/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer"
              className="btn btn-secondary">
              Facebook Group
            </a>
          </div>
        </div>
        <div className="hero-scroll-accent">
          <span className="mono-label">SCROLL TO DISCOVER</span>
          <div className="scroll-line"></div>
        </div>
      </section>

      {/* Inaugural Meetup Spotlight */}
      <section id="meetup-spotlight" className="meetup-spotlight-section">
        <div className="container">
          <div className="meetup-spotlight-card reveal">
            <div className="meetup-spotlight-content">
              <div className="section-tag">// UPCOMING EVENT · FIRST GATHERING</div>
              <h2 className="section-title" style={{ marginBottom: "12px" }}>
                INAUGURAL MEMBERS MEET UP
              </h2>
              <p style={{ color: "var(--color-steel)", maxWidth: "560px" }}>
                Join us for the historic first gathering of Daihatsu Rocky enthusiasts in Sri Lanka.
              </p>
              <div className="meetup-spotlight-meta">
                <span>📅 30TH JANUARY 2027 (SAT) · 9:00 AM ONWARDS</span>
                <span>📍 NATURE LOVERS RESORT, WAGAWATTA, HORANA</span>
              </div>
              <div className="meetup-spotlight-note">
                R.S.V.P. · MEMBERS ONLY · ADMISSION BY INVITATION
              </div>
              <div className="meetup-spotlight-countdown" aria-label="Countdown to meetup">
                {[
                  { label: "DAYS", value: countdown ? String(countdown.days).padStart(2, "0") : "--" },
                  { label: "HRS", value: countdown ? String(countdown.hours).padStart(2, "0") : "--" },
                  { label: "MIN", value: countdown ? String(countdown.minutes).padStart(2, "0") : "--" },
                  { label: "SEC", value: countdown ? String(countdown.seconds).padStart(2, "0") : "--" },
                ].map((unit) => (
                  <div key={unit.label} className="meetup-spotlight-cd-box">
                    <span className="meetup-spotlight-cd-num">{unit.value}</span>
                    <span className="meetup-spotlight-cd-label">{unit.label}</span>
                  </div>
                ))}
              </div>
              <div className="meetup-spotlight-actions">
                <a href="/meetup" className="btn btn-primary">
                  View Meetup Details
                </a>
                <a
                  href="https://chat.whatsapp.com/JleDzMSLyuv3xAzv1WfDGD"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  R.S.V.P. on WhatsApp
                </a>
              </div>
            </div>
            <a
              href="/meetup"
              className="meetup-spotlight-poster"
              aria-label="View Inaugural Members Meet Up details"
            >
              <div className="bracket top-left"></div>
              <div className="bracket top-right"></div>
              <div className="bracket bottom-left"></div>
              <div className="bracket bottom-right"></div>
              <img
                src="/images/events/inaugural-meetup-poster.jpeg"
                alt="Inaugural Members Meet Up Poster"
              />
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about">
        <div className="container">
          <div className="about-grid">
            <div className="about-content reveal">
              <div className="section-tag">// MISSION PROFILE</div>
              <h2 className="section-title">THE INDEPENDENT CREW</h2>
              <p className="lead-text">
                We are not a dealership. We are a tight-knit collective of SUV owners driving the Daihatsu Rocky in Sri
                Lanka.
              </p>
              <p>
                This community is dedicated to all generations of the Daihatsu Rocky. We connect to share knowledge,
                troubleshoot issues, source parts, coordinate meetups, and support each other in owning and maintaining our
                compact SUVs.
              </p>

              <div className="stats-grid">
                <div className="stat-card reveal reveal-delay-1">
                  <div className="stat-num">170+</div>
                  <div className="stat-label">ACTIVE MEMBERS</div>
                </div>
                <div className="stat-card reveal reveal-delay-2">
                  <div className="stat-num">MONTHLY</div>
                  <div className="stat-label">MEETUPS & TRAILS</div>
                </div>
                <div className="stat-card reveal reveal-delay-3">
                  <div className="stat-num">24/7</div>
                  <div className="stat-label">WHATSAPP SUPPORT</div>
                </div>
              </div>
            </div>

            <div className="about-graphic reveal reveal-delay-2">
              <div className="viewfinder-frame">
                <div className="bracket top-left"></div>
                <div className="bracket top-right"></div>
                <div className="bracket bottom-left"></div>
                <div className="bracket bottom-right"></div>
                <div className="blueprint-bg">
                  <svg className="rocky-blueprint" viewBox="0 0 400 250" fill="none" stroke="currentColor">
                    <path
                      d="M20,180 L80,180 A35,35 0 0,1 150,180 L250,180 A35,35 0 0,1 320,180 L380,180 L380,140 L350,80 L200,80 L180,60 L90,60 L20,130 Z"
                      strokeWidth="2" strokeDasharray="8 4" />
                    <circle cx="115" cy="180" r="30" strokeWidth="3" />
                    <circle cx="115" cy="180" r="12" strokeWidth="1.5" />
                    <circle cx="285" cy="180" r="30" strokeWidth="3" />
                    <circle cx="285" cy="180" r="12" strokeWidth="1.5" />
                    <path d="M100,75 L175,75 L190,95 L100,95 Z" strokeWidth="1.5" />
                    <path d="M205,95 L200,80 L335,80 L315,115 L205,115 Z" strokeWidth="1.5" />
                    <line x1="20" y1="130" x2="380" y2="130" strokeWidth="1" strokeDasharray="2 2" />
                    <rect x="345" y="125" width="30" height="25" strokeWidth="1.5" />
                    <path d="M180,60 L180,130" strokeWidth="1" />
                    <path d="M90,60 L90,130" strokeWidth="1" />
                    <text x="30" y="40" fill="currentColor" fontFamily="var(--font-mono)" fontSize="10"
                      letterSpacing="1">D-ROCKY // SPEC-SL: 4X4</text>
                    <text x="300" y="230" fill="currentColor" fontFamily="var(--font-mono)" fontSize="9"
                      letterSpacing="1">REF: V1.0</text>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery">
        <div className="container">
          <div className="section-tag">// SPOTTED IN SRI LANKA</div>
          <div className="gallery-header reveal">
            <h2 className="section-title">OWNERS' RIDES</h2>
            <p className="section-desc">Snapshots from our recent trail runs, meetups, and Rocky rigs across Sri Lanka.</p>
          </div>

          <div className="gallery-grid">
            {galleryItems.map((item, index) => {
              const delayClass = `reveal-delay-${(index % 3) + 1}`;
              return (
                <div
                  key={item.src}
                  className={`gallery-item reveal ${delayClass}`}
                  onClick={() => setLightboxIndex(index)}
                >
                  <div className="gallery-img-wrapper">
                    <div className="bracket top-left"></div>
                    <div className="bracket top-right"></div>
                    <div className="bracket bottom-left"></div>
                    <div className="bracket bottom-right"></div>
                    <img src={item.src} alt={item.alt} loading="lazy" />
                    <div className="gallery-info">
                      <span className="gallery-loc">{item.loc}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ display: "flex", justifyContent: "center", marginTop: "40px" }} className="reveal">
            <a href="/gallery" className="btn btn-secondary">
              <span className="btn-text">View All Rides (11)</span>
              <span className="btn-icon">&#8594;</span>
            </a>
          </div>
        </div>
      </section>

      {/* Projects & Group Buys Section */}
      <section id="projects">
        <div className="container">
          <div className="section-tag">// COMMUNITY LABS</div>
          <div className="projects-header reveal">
            <h2 className="section-title">COMMUNITY PROJECTS & GROUP BUYS</h2>
            <p className="section-desc">
              Coordinated group purchases, safety upgrades, and custom-designed gear tailored specifically for the Daihatsu Rocky. Upgrade your rig together.
            </p>
          </div>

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

          <div style={{ display: "flex", justifyContent: "center", marginTop: "48px" }} className="reveal">
            <a href="/projects" className="btn btn-secondary">
              <span className="btn-text">View All Projects</span>
              <span className="btn-icon">&#8594;</span>
            </a>
          </div>
        </div>
      </section>

      {/* Join CTA Section */}
      <section id="join-cta">
        <div className="container">
          <div className="join-banner reveal">
            <div className="join-content">
              <div className="section-tag">// SECURE YOUR SPOT</div>
              <h2 className="section-title">READY TO RUMBLE?</h2>
              <p>Three steps to join the ultimate Sri Lankan Rocky crew. It's completely free.</p>
            </div>
            <div className="join-actions">
              <a href="https://forms.gle/qzbt2YLYWcgsU4Di6" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                1. Register Info
              </a>
              <a href="https://chat.whatsapp.com/JleDzMSLyuv3xAzv1WfDGD" target="_blank" rel="noopener noreferrer"
                className="btn btn-secondary">
                2. WhatsApp Chat
              </a>
              <a href="https://www.facebook.com/share/g/14etbxDtwHV/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer"
                className="btn btn-secondary">
                3. Facebook Group
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Preview Overlay */}
      {lightboxIndex !== null && (
        <div
          className={`lightbox-overlay ${lightboxIndex !== null ? "active" : ""}`}
          onClick={() => setLightboxIndex(null)}
        >
          <button
            className="lightbox-btn lightbox-close"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex(null);
            }}
          >
            CLOSE [ESC]
          </button>

          <button
            className="lightbox-btn lightbox-prev"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((prev) => (prev - 1 + galleryItems.length) % galleryItems.length);
            }}
          >
            &#8592;
          </button>

          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-img-wrapper">
              <div className="bracket top-left"></div>
              <div className="bracket top-right"></div>
              <div className="bracket bottom-left"></div>
              <div className="bracket bottom-right"></div>
              <img
                src={galleryItems[lightboxIndex]?.src}
                alt={galleryItems[lightboxIndex]?.alt}
              />
            </div>
            <div className="lightbox-caption">
              {galleryItems[lightboxIndex]?.loc}
            </div>
          </div>

          <button
            className="lightbox-btn lightbox-next"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((prev) => (prev + 1) % galleryItems.length);
            }}
          >
            &#8594;
          </button>
        </div>
      )}
    </>
  );
}
