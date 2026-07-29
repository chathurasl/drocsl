"use client";

import { useEffect, useState } from "react";

const videoGuides = [
  {
    id: "guide-1",
    youtubeId: "CSJuxnBX2jE",
    thumbnail: "https://img.youtube.com/vi/CSJuxnBX2jE/hqdefault.jpg",
    category: "EMERGENCY / DIY",
    title: "How to Use Puncture Repair Kit",
    description: "Step-by-step walkthrough on using the OEM temporary sealant and compressor kit equipped in the trunk.",
    duration: "3:40"
  },
  {
    id: "guide-4",
    youtubeId: "ZpdHZlwc9Nk",
    thumbnail: "https://img.youtube.com/vi/ZpdHZlwc9Nk/hqdefault.jpg",
    category: "SAFETY / INFO",
    title: "Daihatsu Rocky SUV Crash Test",
    description: "Crash test and safety rating evaluation of the Daihatsu Rocky compact SUV under official safety test standards.",
    duration: "2:15"
  },
  {
    id: "guide-5",
    youtubeId: "tlSD-GfqfgQ",
    thumbnail: "https://img.youtube.com/vi/tlSD-GfqfgQ/hqdefault.jpg",
    category: "SYSTEM SETTINGS",
    title: "Player Time Permanently Fix",
    description: "A quick fix guide to permanently resolve timezone and clock synchronization issues on the Rocky/Raize multimedia display.",
    duration: "4:50"
  }
];

export default function GuidesPage() {
  const [activeVideoId, setActiveVideoId] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  // 1. Check URL parameters on mount to open specific video
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const videoParam = params.get("v");
    if (videoParam) {
      const isValidVideo = videoGuides.some(guide => guide.youtubeId === videoParam);
      if (isValidVideo) {
        setActiveVideoId(videoParam);
      }
    }
  }, []);

  // 2. Share Handler - copies deep link to clipboard
  const handleShare = (e, videoId) => {
    e.stopPropagation();
    const shareUrl = `${window.location.origin}/guides?v=${videoId}`;
    navigator.clipboard.writeText(shareUrl).then(() => {
      setCopiedId(videoId);
      setTimeout(() => setCopiedId(null), 2000);
    });
  };

  // 3. Body scroll lock when video player is active
  useEffect(() => {
    if (activeVideoId !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [activeVideoId]);

  // 4. Video player keyboard controls
  useEffect(() => {
    if (activeVideoId === null) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setActiveVideoId(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeVideoId]);

  // 5. Scroll Reveal animations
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
      {/* Hero Header for Guides */}
      <section id="guides-hero" style={{ padding: "160px 0 60px 0", borderBottom: "1px solid var(--color-charcoal-light)" }}>
        <div className="container" style={{ textAlign: "center" }}>
          <div className="section-tag">// KNOWLEDGE BASE</div>
          <h1 className="hero-title" style={{ fontSize: "60px", marginBottom: "16px" }}>DIY & TECHNICAL GUIDES</h1>
          <p className="hero-subtitle" style={{ maxWidth: "600px", margin: "0 auto", color: "var(--color-steel)" }}>
            A compilation of how-to guides, repair tutorials, and technical support shared by the Daihatsu Rocky community in Sri Lanka.
          </p>
        </div>
      </section>

      {/* Video Guides Section */}
      <section id="guides" style={{ minHeight: "60vh" }}>
        <div className="container">
          <div className="guides-grid">
            {videoGuides.map((guide, index) => {
              const delayClass = `reveal-delay-${(index % 3) + 1}`;
              return (
                <div key={guide.id} className={`guide-card reveal ${delayClass}`}>
                  <div className="guide-thumbnail-wrapper" onClick={() => setActiveVideoId(guide.youtubeId)}>
                    <img src={guide.thumbnail} alt={guide.title} />
                    <div className="play-overlay">
                      <svg viewBox="0 0 24 24" fill="currentColor" width="48" height="48">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                    <span className="duration-badge">{guide.duration}</span>
                  </div>
                  <div className="guide-content">
                    <span className="guide-category">{guide.category}</span>
                    <h3 className="guide-title">{guide.title}</h3>
                    <p className="guide-text">{guide.description}</p>
                    
                    <div style={{ display: "flex", gap: "10px", marginTop: "auto" }}>
                      <button
                        className="btn btn-secondary btn-sm guide-btn"
                        onClick={() => setActiveVideoId(guide.youtubeId)}
                        style={{ flexGrow: 1 }}
                      >
                        <span className="btn-text">Watch Guide</span>
                        <span className="btn-icon">&#9658;</span>
                      </button>
                      <button
                        className={`share-btn ${copiedId === guide.youtubeId ? "copied" : ""}`}
                        onClick={(e) => handleShare(e, guide.youtubeId)}
                      >
                        <span className="btn-text">
                          {copiedId === guide.youtubeId ? "Copied!" : "Share"}
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Video Player Modal */}
      {activeVideoId !== null && (
        <div
          className={`lightbox-overlay ${activeVideoId !== null ? "active" : ""}`}
          onClick={() => setActiveVideoId(null)}
        >
          <button
            className="lightbox-btn lightbox-close"
            onClick={(e) => {
              e.stopPropagation();
              setActiveVideoId(null);
            }}
          >
            CLOSE [ESC]
          </button>
          <div className="video-player-content" onClick={(e) => e.stopPropagation()}>
            <div className="video-iframe-wrapper">
              <iframe
                src={`https://www.youtube.com/embed/${activeVideoId}?autoplay=1`}
                title="YouTube Video Guide"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
            
            {/* Modal Detail Bar */}
            <div className="video-modal-bar" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "16px" }}>
              <div className="video-modal-title" style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "18px", color: "var(--color-off-white)", textTransform: "uppercase" }}>
                {videoGuides.find(g => g.youtubeId === activeVideoId)?.title}
              </div>
              <button
                className={`share-btn ${copiedId === activeVideoId ? "copied" : ""}`}
                onClick={(e) => handleShare(e, activeVideoId)}
                style={{ padding: "6px 12px" }}
              >
                <span className="btn-text">
                  {copiedId === activeVideoId ? "Copied!" : "Share Link"}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
