"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  // 1. Header scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 2. Lock body scroll on mobile when menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // 3. Close menu on pathname change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header id="main-header" className={`${scrolled ? "scrolled" : ""} ${menuOpen ? "menu-active" : ""}`}>
      <div className="header-container">
        <a href="/" className="logo-lockup">
          <img src="/images/logo_new.jpg" alt="Daihatsu Rocky Owners Club Sri Lanka" className="header-logo" />
        </a>
        <nav className="header-actions">
          {/* Persistent Side Drawer Navigation Links with Active States */}
          <div className={`header-nav-links ${menuOpen ? "open" : ""}`}>
            <a href="/" className={`nav-link-item ${pathname === "/" ? "active" : ""}`}>
              Home
            </a>
            <a href="/gallery" className={`nav-link-item ${pathname === "/gallery" ? "active" : ""}`}>
              Gallery
            </a>
            <a href="/guides" className={`nav-link-item ${pathname === "/guides" ? "active" : ""}`}>
              Guides
            </a>
            <a href="/manuals" className={`nav-link-item ${pathname === "/manuals" ? "active" : ""}`}>
              Manuals
            </a>
            <a href="/projects" className={`nav-link-item ${pathname === "/projects" ? "active" : ""}`}>
              Projects
            </a>
            <a href="/meetup" className={`nav-link-item ${pathname === "/meetup" ? "active" : ""}`}>
              Meetup
            </a>
          </div>

          {/* Persistent WhatsApp CTA on Mobile */}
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

          {/* Hamburger Trigger button */}
          <button 
            className={`hamburger-btn ${menuOpen ? "active" : ""}`} 
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle Navigation Menu"
          >
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
          </button>
        </nav>
      </div>
    </header>
  );
}
