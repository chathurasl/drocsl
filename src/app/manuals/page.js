"use client";

import { useEffect, useState } from "react";

const manuals = [
  {
    id: "owner-manual-en",
    title: "Daihatsu Rocky Owner's Manual (English)",
    description: "Official English owner's manual covering vehicle features, dashboard operations, safety warnings, maintenance intervals, and basic troubleshooting.",
    category: "OWNER MANUAL",
    fileSize: "21.0 MB",
    format: "PDF",
    language: "English",
    fileUrl: "/docs/Dihatsu-Rocky-English-User-Manual.pdf",
    isAvailable: true,
  },
  {
    id: "owner-manual-jp",
    title: "Daihatsu Rocky Owner's Manual (Japanese)",
    description: "Official Japanese manufacturer owner's manual covering full vehicle specifications, options, dashboard displays, and maintenance operations.",
    category: "OWNER MANUAL",
    fileSize: "19.5 MB",
    format: "PDF",
    language: "Japanese",
    fileUrl: "/docs/Dihatsu-Rocky-JP-User-Manual.pdf",
    isAvailable: true,
  },
  {
    id: "display-audio-manual",
    title: "9-inch / 6.8-inch Display Audio User Manual",
    description: "Official manual for the factory equipped Daihatsu Rocky 9-inch and 6.8-inch Display Audio (DA) multimedia receivers, detailing Bluetooth connection, settings, and Apple/Android integration.",
    category: "REFERENCE",
    fileSize: "2.8 MB",
    format: "PDF",
    language: "Japanese",
    fileUrl: "/docs/9inch_6.8inch_DA_2506.pdf",
    isAvailable: true,
  }
];

const categories = ["ALL", "OWNER MANUAL", "REFERENCE"];

export default function ManualsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [activePdfUrl, setActivePdfUrl] = useState(null);
  const [activePdfTitle, setActivePdfTitle] = useState(null);
  const [activePdfId, setActivePdfId] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  // Check URL parameters on mount to open specific manual
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const manualParam = params.get("m");
    if (manualParam) {
      const selectedManual = manuals.find(m => m.id === manualParam);
      if (selectedManual && selectedManual.isAvailable) {
        setActivePdfUrl(selectedManual.fileUrl);
        setActivePdfTitle(selectedManual.title);
        setActivePdfId(selectedManual.id);
      }
    }
  }, []);

  // Share Handler - copies deep link to clipboard
  const handleShare = (e, manualId) => {
    e.stopPropagation();
    const shareUrl = `${window.location.origin}/manuals?m=${manualId}`;
    navigator.clipboard.writeText(shareUrl).then(() => {
      setCopiedId(manualId);
      setTimeout(() => setCopiedId(null), 2000);
    });
  };

  // Filter manuals based on category and search query
  const filteredManuals = manuals.filter(manual => {
    const matchesCategory = selectedCategory === "ALL" || manual.category === selectedCategory;
    const matchesSearch = manual.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      manual.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      manual.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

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
      threshold: 0.1,
      rootMargin: "0px 0px -40px 0px"
    });

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });

    return () => {
      revealObserver.disconnect();
    };
  }, [searchQuery, selectedCategory]);

  // Body scroll lock when modal is active
  useEffect(() => {
    if (activePdfUrl !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [activePdfUrl]);

  // Keyboard control (ESC key closes modal)
  useEffect(() => {
    if (activePdfUrl === null) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setActivePdfUrl(null);
        setActivePdfTitle(null);
        setActivePdfId(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activePdfUrl]);

  return (
    <>
      {/* Hero Header for Manuals */}
      <section id="manuals-hero" style={{ padding: "160px 0 60px 0", borderBottom: "1px solid var(--color-charcoal-light)" }}>
        <div className="container" style={{ textAlign: "center" }}>
          <div className="section-tag">// TECHNICAL ARCHIVE</div>
          <h1 className="hero-title" style={{ fontSize: "60px", marginBottom: "16px" }}>MANUALS & DOCUMENTATION</h1>
          <p className="hero-subtitle" style={{ maxWidth: "600px", margin: "0 auto", color: "var(--color-steel)" }}>
            Access official manufacturer handbooks, specifications sheets, and diagnostic wiring schematics for the Daihatsu Rocky.
          </p>
        </div>
      </section>

      {/* Manuals Filter, Search & Grid Section */}
      <section id="manuals" style={{ minHeight: "60vh" }}>
        <div className="container">
          
          {/* Controls Bar */}
          <div className="manuals-controls-bar reveal">
            {/* Categories */}
            <div className="manuals-filter-group">
              {categories.map(cat => (
                <button
                  key={cat}
                  className={`manuals-filter-btn ${selectedCategory === cat ? "active" : ""}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat.replace("_", " ")}
                </button>
              ))}
            </div>

            {/* Search Bar */}
            <div className="manuals-search-wrapper">
              <span className="manuals-search-icon">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
              </span>
              <input
                type="text"
                className="manuals-search-input"
                placeholder="Search documents..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {/* Document Cards Grid */}
          {filteredManuals.length > 0 ? (
            <div className="manuals-grid">
              {filteredManuals.map((manual, index) => {
                const delayClass = `reveal-delay-${(index % 3) + 1}`;
                return (
                  <div key={manual.id} className={`manual-card reveal ${delayClass}`}>
                    <span className="manual-badge">{manual.category}</span>
                    
                    {/* Visual Cover / Preview fallback */}
                    <div
                      className="manual-preview-wrapper"
                      onClick={() => {
                        if (manual.isAvailable) {
                          setActivePdfUrl(manual.fileUrl);
                          setActivePdfTitle(manual.title);
                          setActivePdfId(manual.id);
                        } else {
                          window.open("https://chat.whatsapp.com/JleDzMSLyuv3xAzv1WfDGD", "_blank");
                        }
                      }}
                    >
                      <div className="manual-preview-fallback">
                        <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                        </svg>
                        <span>{manual.format} FILE</span>
                      </div>
                    </div>

                    <div className="project-content">
                      <h3 className="project-title">{manual.title}</h3>
                      <p className="project-text">{manual.description}</p>

                      <table className="manual-spec-table">
                        <tbody>
                          <tr>
                            <td className="label">Language</td>
                            <td className="value">{manual.language}</td>
                          </tr>
                          <tr>
                            <td className="label">File Size</td>
                            <td className="value">{manual.fileSize}</td>
                          </tr>
                          <tr>
                            <td className="label">Status</td>
                            <td className="value" style={{ color: manual.isAvailable ? "var(--color-warning-yellow)" : "var(--color-steel)" }}>
                              {manual.isAvailable ? "Available" : "Request in Chat"}
                            </td>
                          </tr>
                        </tbody>
                      </table>

                      <div style={{ display: "flex", gap: "10px", marginTop: "auto" }}>
                        {manual.isAvailable ? (
                          <>
                            <button
                              className="btn btn-secondary btn-sm"
                              style={{ flexGrow: 1 }}
                              onClick={() => {
                                setActivePdfUrl(manual.fileUrl);
                                setActivePdfTitle(manual.title);
                                setActivePdfId(manual.id);
                              }}
                            >
                              Read Online
                            </button>
                            <a
                              href={manual.fileUrl}
                              download
                              className="btn btn-primary btn-sm"
                              style={{ display: "inline-flex", textDecoration: "none" }}
                            >
                              Download
                            </a>
                            <button
                              className={`share-btn ${copiedId === manual.id ? "copied" : ""}`}
                              onClick={(e) => handleShare(e, manual.id)}
                            >
                              <span className="btn-text">
                                {copiedId === manual.id ? "Copied!" : "Share"}
                              </span>
                            </button>
                          </>
                        ) : (
                          <a
                            href="https://chat.whatsapp.com/JleDzMSLyuv3xAzv1WfDGD"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-secondary btn-sm"
                            style={{ width: "100%", textAlign: "center" }}
                          >
                            Request Info
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="reveal" style={{ textAlign: "center", padding: "80px 0", color: "var(--color-steel)" }}>
              <p style={{ fontFamily: "var(--font-mono)", fontSize: "16px", marginBottom: "8px" }}>NO DOCUMENTS MATCH YOUR SEARCH</p>
              <p style={{ fontSize: "14px" }}>Try clearing search keywords or choosing another category.</p>
            </div>
          )}
        </div>
      </section>

      {/* PDF Modal Reader Overlay */}
      {activePdfUrl !== null && (
        <div
          className={`lightbox-overlay ${activePdfUrl !== null ? "active" : ""}`}
          onClick={() => {
            setActivePdfUrl(null);
            setActivePdfTitle(null);
            setActivePdfId(null);
          }}
        >
          <button
            className="lightbox-btn lightbox-close"
            onClick={(e) => {
              e.stopPropagation();
              setActivePdfUrl(null);
              setActivePdfTitle(null);
              setActivePdfId(null);
            }}
          >
            CLOSE [ESC]
          </button>
          <div className="pdf-modal-container" onClick={(e) => e.stopPropagation()}>
            <div className="pdf-iframe-wrapper">
              <iframe
                src={`${activePdfUrl}#toolbar=0&navpanes=0`}
                title={activePdfTitle}
              ></iframe>
            </div>

            {/* Modal Bottom Detail Bar */}
            <div className="video-modal-bar" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "16px" }}>
              <div className="video-modal-title" style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "18px", color: "var(--color-off-white)", textTransform: "uppercase" }}>
                {activePdfTitle}
              </div>
              <div style={{ display: "flex", gap: "10px" }}>
                <a
                  href={activePdfUrl}
                  download
                  className="btn btn-secondary btn-sm"
                  style={{ padding: "6px 12px", display: "inline-flex" }}
                >
                  <span className="btn-text">Download PDF</span>
                </a>
                <button
                  className={`share-btn ${copiedId === activePdfId ? "copied" : ""}`}
                  onClick={(e) => handleShare(e, activePdfId)}
                  style={{ padding: "6px 12px" }}
                >
                  <span className="btn-text">
                    {copiedId === activePdfId ? "Copied!" : "Share Link"}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
