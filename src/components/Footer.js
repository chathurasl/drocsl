"use client";

import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();

  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="/" className="logo-lockup">
              <img src="/images/logo_new.jpg" alt="Daihatsu Rocky Owners Club Sri Lanka" className="footer-logo" />
            </a>
            <p className="disclaimer">
              Independent owners' community — not affiliated with Daihatsu Motor Co. or local agents.
            </p>
          </div>

          <div className="footer-links-group">
            <div className="footer-label">COMMUNITY LINKS</div>
            <ul className="footer-links">
              <li><a href="https://my.drocsl.online/register" target="_blank" rel="noopener noreferrer">Register Form</a></li>
              <li><a href={pathname === "/" ? "#about" : "/#about"}>About the Club</a></li>
              <li className={pathname === "/gallery" ? "active" : ""}><a href="/gallery">Spotted Gallery</a></li>
              <li className={pathname === "/guides" ? "active" : ""}><a href="/guides">Guides & DIY</a></li>
              <li className={pathname === "/manuals" ? "active" : ""}><a href="/manuals">Manuals & Docs</a></li>
              <li className={pathname === "/projects" ? "active" : ""}><a href="/projects">Group Buys & Projects</a></li>
              <li className={pathname === "/meetup" ? "active" : ""}><a href="/meetup">Inaugural Meetup</a></li>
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
          <p className="copyright">&copy; 2026 ROCKY OWNERS CLUB SRI LANKA. ALL RIGHTS RESERVED.</p>
          <p className="mono-meta">LOC: LKA // STATUS: ACTIVE</p>
        </div>
      </div>
    </footer>
  );
}
