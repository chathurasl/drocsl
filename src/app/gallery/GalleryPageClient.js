"use client";

import { useEffect, useState } from "react";

const initialGalleryItems = [
  { src: "/images/cars_optimized/Lasadh-Colombo-1.jpg", alt: "Daihatsu Rocky - Lasadh", loc: "COLOMBO", tag: "LASADH" },
  { src: "/images/cars_optimized/Aravinda-Colombo-1.jpg", alt: "Daihatsu Rocky - Aravinda", loc: "COLOMBO", tag: "ARAVINDA" },
  { src: "/images/cars_optimized/Aravinda-Colombo-2.jpg", alt: "Daihatsu Rocky off-road - Aravinda", loc: "COLOMBO", tag: "ARAVINDA" },
  { src: "/images/cars_optimized/Tharindu-Colombo-1.jpg", alt: "Daihatsu Rocky - Tharindu", loc: "COLOMBO", tag: "THARINDU" },
  { src: "/images/cars_optimized/Sandun-Colombo-1.jpg", alt: "Daihatsu Rocky beach ride - Sandun", loc: "COLOMBO", tag: "SANDUN" },
  { src: "/images/cars_optimized/Leo-Kandy-1.jpg", alt: "Daihatsu Rocky - Leo", loc: "KANDY", tag: "LEO" },
  { src: "/images/cars_optimized/Chathura-Ella-1.jpg", alt: "Daihatsu Rocky rig - Chathura", loc: "ELLA", tag: "CHATHURA" },
  { src: "/images/cars_optimized/Chathura-Ella-2.jpg", alt: "Daihatsu Rocky trail - Chathura", loc: "ELLA", tag: "CHATHURA" },
  { src: "/images/cars_optimized/Aruna-Jaffna-1.jpg", alt: "Daihatsu Rocky - Aruna", loc: "JAFFNA", tag: "ARUNA" },
  { src: "/images/cars_optimized/Aruna-Jaffna-2.jpg", alt: "Daihatsu Rocky - Aruna", loc: "JAFFNA", tag: "ARUNA" },
  { src: "/images/cars_optimized/Chathura-Kataragama.jpg", alt: "Daihatsu Rocky - Chathura", loc: "KATARAGAMA", tag: "CHATHURA" },
  { src: "/images/cars_optimized/Prasad-Colombo-1.jpg", alt: "Daihatsu Rocky - Prasad", loc: "COLOMBO", tag: "PRASAD" },
];

export default function GalleryPage() {
  const [galleryItems, setGalleryItems] = useState([]);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  // 1. Shuffle images on mount to prevent SSR hydration mismatch
  useEffect(() => {
    const shuffleArray = (array) => {
      const arr = [...array];
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      return arr;
    };
    setGalleryItems(shuffleArray(initialGalleryItems));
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

  // 4. Scroll Reveal animations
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
      {/* Hero Header for Gallery */}
      <section id="gallery-hero" style={{ padding: "160px 0 60px 0", borderBottom: "1px solid var(--color-charcoal-light)" }}>
        <div className="container" style={{ textAlign: "center" }}>
          <div className="section-tag">// SPOTTED IN SRI LANKA</div>
          <h1 className="hero-title" style={{ fontSize: "60px", marginBottom: "16px" }}>OWNERS' RIDES</h1>
          <p className="hero-subtitle" style={{ maxWidth: "600px", margin: "0 auto", color: "var(--color-steel)" }}>
            Snapshots and community highlights from our recent meetups, offroad trails, and custom compact SUV rigs.
          </p>
        </div>
      </section>

      {/* Full Gallery Grid Section */}
      <section id="gallery" style={{ minHeight: "60vh" }}>
        <div className="container">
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
