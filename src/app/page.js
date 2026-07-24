"use client";

import { useEffect, useState, useRef } from "react";

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    // 1. Sticky Header scroll behavior
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    // 2. Smooth scrolling for internal anchors
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    const handleAnchorClick = (e) => {
      const targetId = e.currentTarget.getAttribute("href");
      if (targetId === "#") return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const headerHeight = headerRef.current ? headerRef.current.offsetHeight : 80;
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

    // 3. Scroll Reveal animations
    const revealElements = document.querySelectorAll(".reveal");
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
      window.removeEventListener("scroll", handleScroll);
      anchorLinks.forEach(link => {
        link.removeEventListener("click", handleAnchorClick);
      });
      revealObserver.disconnect();
    };
  }, []);

  return (
    <>
      {/* Sticky Header */}
      <header id="main-header" ref={headerRef} className={scrolled ? "scrolled" : ""}>
        <div className="header-container">
          <a href="#" className="logo-lockup">
            <img src="/images/logo_new.png" alt="Daihatsu Rocky Owners Sri Lanka" className="header-logo" />
          </a>
          <nav className="header-actions">
            <a href="https://chat.whatsapp.com/JleDzMSLyuv3xAzv1WfDGD" target="_blank" rel="noopener noreferrer"
              className="btn btn-secondary btn-sm header-cta">
              <span className="btn-text">Join WhatsApp</span>
              <span className="btn-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                  strokeLinejoin="round" width="16" height="16">
                  <path
                    d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
              </span>
            </a>
          </nav>
        </div>
      </header>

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
                  <div className="stat-num">70+</div>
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
                {/* Technical outline graphic of Rocky */}
                <div className="blueprint-bg">
                  <svg className="rocky-blueprint" viewBox="0 0 400 250" fill="none" stroke="currentColor">
                    {/* Outer outline */}
                    <path
                      d="M20,180 L80,180 A35,35 0 0,1 150,180 L250,180 A35,35 0 0,1 320,180 L380,180 L380,140 L350,80 L200,80 L180,60 L90,60 L20,130 Z"
                      strokeWidth="2" strokeDasharray="8 4" />
                    {/* Wheels */}
                    <circle cx="115" cy="180" r="30" strokeWidth="3" />
                    <circle cx="115" cy="180" r="12" strokeWidth="1.5" />
                    <circle cx="285" cy="180" r="30" strokeWidth="3" />
                    <circle cx="285" cy="180" r="12" strokeWidth="1.5" />
                    {/* Windows/Cabin */}
                    <path d="M100,75 L175,75 L190,95 L100,95 Z" strokeWidth="1.5" />
                    <path d="M205,95 L200,80 L335,80 L315,115 L205,115 Z" strokeWidth="1.5" />
                    {/* Details */}
                    <line x1="20" y1="130" x2="380" y2="130" strokeWidth="1" strokeDasharray="2 2" />
                    <rect x="345" y="125" width="30" height="25" strokeWidth="1.5" />
                    <path d="M180,60 L180,130" strokeWidth="1" />
                    <path d="M90,60 L90,130" strokeWidth="1" />
                    {/* Text elements */}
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
            {/* Gallery Item 1 */}
            <div className="gallery-item reveal reveal-delay-1">
              <div className="gallery-img-wrapper">
                <div className="bracket top-left"></div>
                <div className="bracket top-right"></div>
                <div className="bracket bottom-left"></div>
                <div className="bracket bottom-right"></div>
                <img src="/images/cars_optimized/Lasadh-Colombo-1.jpg" alt="Daihatsu Rocky - Lasadh" loading="lazy" />
                <div className="gallery-info">
                  <span className="gallery-loc">COLOMBO</span>
                  <span className="gallery-tag">LASADH</span>
                </div>
              </div>
            </div>

            {/* Gallery Item 2 */}
            <div className="gallery-item reveal reveal-delay-2">
              <div className="gallery-img-wrapper">
                <div className="bracket top-left"></div>
                <div className="bracket top-right"></div>
                <div className="bracket bottom-left"></div>
                <div className="bracket bottom-right"></div>
                <img src="/images/cars_optimized/Lasadh-Colombo-2.jpg" alt="Daihatsu Rocky - Lasadh" loading="lazy" />
                <div className="gallery-info">
                  <span className="gallery-loc">COLOMBO</span>
                  <span className="gallery-tag">LASADH</span>
                </div>
              </div>
            </div>

            {/* Gallery Item 3 */}
            <div className="gallery-item reveal reveal-delay-3">
              <div className="gallery-img-wrapper">
                <div className="bracket top-left"></div>
                <div className="bracket top-right"></div>
                <div className="bracket bottom-left"></div>
                <div className="bracket bottom-right"></div>
                <img src="/images/cars_optimized/Aravinda-Colombo-1.jpg" alt="Daihatsu Rocky - Aravinda" loading="lazy" />
                <div className="gallery-info">
                  <span className="gallery-loc">COLOMBO</span>
                  <span className="gallery-tag">ARAVINDA</span>
                </div>
              </div>
            </div>

            {/* Gallery Item 4 */}
            <div className="gallery-item reveal reveal-delay-1">
              <div className="gallery-img-wrapper">
                <div className="bracket top-left"></div>
                <div className="bracket top-right"></div>
                <div className="bracket bottom-left"></div>
                <div className="bracket bottom-right"></div>
                <img src="/images/cars_optimized/Aravinda-Colombo-2.jpg" alt="Daihatsu Rocky off-road - Aravinda" loading="lazy" />
                <div className="gallery-info">
                  <span className="gallery-loc">COLOMBO</span>
                  <span className="gallery-tag">ARAVINDA</span>
                </div>
              </div>
            </div>

            {/* Gallery Item 5 */}
            <div className="gallery-item reveal reveal-delay-2">
              <div className="gallery-img-wrapper">
                <div className="bracket top-left"></div>
                <div className="bracket top-right"></div>
                <div className="bracket bottom-left"></div>
                <div className="bracket bottom-right"></div>
                <img src="/images/cars_optimized/Tharindu-Colombo-1.jpg" alt="Daihatsu Rocky - Tharindu" loading="lazy" />
                <div className="gallery-info">
                  <span className="gallery-loc">COLOMBO</span>
                  <span className="gallery-tag">THARINDU</span>
                </div>
              </div>
            </div>

            {/* Gallery Item 6 */}
            <div className="gallery-item reveal reveal-delay-3">
              <div className="gallery-img-wrapper">
                <div className="bracket top-left"></div>
                <div className="bracket top-right"></div>
                <div className="bracket bottom-left"></div>
                <div className="bracket bottom-right"></div>
                <img src="/images/cars_optimized/Sandun-Colombo-1.jpg" alt="Daihatsu Rocky beach ride - Sandun" loading="lazy" />
                <div className="gallery-info">
                  <span className="gallery-loc">COLOMBO</span>
                  <span className="gallery-tag">SANDUN</span>
                </div>
              </div>
            </div>

            {/* Gallery Item 7 */}
            <div className="gallery-item reveal reveal-delay-1">
              <div className="gallery-img-wrapper">
                <div className="bracket top-left"></div>
                <div className="bracket top-right"></div>
                <div className="bracket bottom-left"></div>
                <div className="bracket bottom-right"></div>
                <img src="/images/cars_optimized/Leo-Kandy-1.jpg" alt="Daihatsu Rocky - Leo" loading="lazy" />
                <div className="gallery-info">
                  <span className="gallery-loc">KANDY</span>
                  <span className="gallery-tag">LEO</span>
                </div>
              </div>
            </div>

            {/* Gallery Item 8 */}
            <div className="gallery-item reveal reveal-delay-2">
              <div className="gallery-img-wrapper">
                <div className="bracket top-left"></div>
                <div className="bracket top-right"></div>
                <div className="bracket bottom-left"></div>
                <div className="bracket bottom-right"></div>
                <img src="/images/cars_optimized/Chathura-Ella-1.jpg" alt="Daihatsu Rocky rig - Chathura" loading="lazy" />
                <div className="gallery-info">
                  <span className="gallery-loc">ELLA</span>
                  <span className="gallery-tag">CHATHURA</span>
                </div>
              </div>
            </div>

            {/* Gallery Item 9 */}
            <div className="gallery-item reveal reveal-delay-3">
              <div className="gallery-img-wrapper">
                <div className="bracket top-left"></div>
                <div className="bracket top-right"></div>
                <div className="bracket bottom-left"></div>
                <div className="bracket bottom-right"></div>
                <img src="/images/cars_optimized/Chathura-Ella-2.jpg" alt="Daihatsu Rocky trail - Chathura" loading="lazy" />
                <div className="gallery-info">
                  <span className="gallery-loc">ELLA</span>
                  <span className="gallery-tag">CHATHURA</span>
                </div>
              </div>
            </div>

            {/* Gallery Item 10 */}
            <div className="gallery-item reveal reveal-delay-1">
              <div className="gallery-img-wrapper">
                <div className="bracket top-left"></div>
                <div className="bracket top-right"></div>
                <div className="bracket bottom-left"></div>
                <div className="bracket bottom-right"></div>
                <img src="/images/cars_optimized/Aruna-Jaffna-1.jpg" alt="Daihatsu Rocky - Aruna" loading="lazy" />
                <div className="gallery-info">
                  <span className="gallery-loc">JAFFNA</span>
                  <span className="gallery-tag">ARUNA</span>
                </div>
              </div>
            </div>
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

      {/* Footer Section */}
      <footer>
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <a href="#" className="logo-lockup">
                <img src="/images/logo_new.png" alt="Daihatsu Rocky Owners Sri Lanka" className="footer-logo" />
              </a>
              <p className="disclaimer">
                Independent owners' community — not affiliated with Daihatsu Motor Co. or local agents.
              </p>
            </div>

            <div className="footer-links-group">
              <div className="footer-label">COMMUNITY LINKS</div>
              <ul className="footer-links">
                <li><a href="https://forms.gle/qzbt2YLYWcgsU4Di6" target="_blank" rel="noopener noreferrer">Register Form</a></li>
                <li><a href="#about">About the Club</a></li>
                <li><a href="#gallery">Spotted Gallery</a></li>
              </ul>
            </div>

            <div className="footer-links-group">
              <div className="footer-label">SOCIALS</div>
              <ul className="footer-links">
                <li><a href="https://www.facebook.com/share/g/14etbxDtwHV/?mibextid=wwXIfr" target="_blank"
                  rel="noopener noreferrer">Facebook Group</a></li>
                <li><a href="https://chat.whatsapp.com/JleDzMSLyuv3xAzv1WfDGD" target="_blank" rel="noopener noreferrer">WhatsApp
                  Group</a></li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p className="copyright">&copy; 2026 ROCKY OWNERS SRI LANKA. ALL RIGHTS RESERVED.</p>
            <p className="mono-meta">LOC: LKA // STATUS: ACTIVE</p>
          </div>
        </div>
      </footer>
    </>
  );
}
