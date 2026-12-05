"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from "react";

// TODO: confirm the Instagram handle matches the real profile.
const INSTAGRAM_URL = "https://www.instagram.com/borelcreativeservices/";
const LINKEDIN_URL = "https://www.linkedin.com/company/borel-creative-service";

export default function HomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);
  const year = new Date().getFullYear();
  const releaseNavScroll = useRef<(() => void) | null>(null);

  useEffect(() => {
    const markActiveLink = () => {
      const sections = document.querySelectorAll<HTMLElement>("main section[id]");
      const checkpoint = window.scrollY + 120;
      let currentId = "";

      sections.forEach((section) => {
        if (checkpoint >= section.offsetTop) {
          currentId = section.id;
        }
      });

      setActiveId(currentId);
    };

    const updateHeaderState = () => {
      setIsScrolled(window.scrollY > 12);
    };

    const onScroll = () => {
      markActiveLink();
      updateHeaderState();
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const handleNavLinkClick = (event: MouseEvent<HTMLAnchorElement>) => {
    setIsMenuOpen(false);

    const href = event.currentTarget.getAttribute("href");
    if (!href?.startsWith("#")) return;

    const target = document.querySelector<HTMLElement>(href);
    if (!target) return;

    event.preventDefault();
    releaseNavScroll.current?.();

    const sections = Array.from(document.querySelectorAll<HTMLElement>("main .curtain-section"));
    const index = sections.indexOf(target);
    const later = index >= 0 ? sections.slice(index + 1) : [];
    later.forEach((section) => {
      section.style.position = "relative";
    });

    const previousPosition = target.style.position;
    target.style.position = "relative";
    const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY);
    target.style.position = previousPosition;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let settled = false;
    let timeoutId = 0;

    const restore = () => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timeoutId);
      window.removeEventListener("scroll", restoreWhenSettled);
      window.removeEventListener("scrollend", restore);
      later.forEach((section) => {
        section.style.position = "";
      });
      if (releaseNavScroll.current === restore) {
        releaseNavScroll.current = null;
      }
    };

    const restoreWhenSettled = () => {
      if (Math.abs(window.scrollY - top) < 4) restore();
    };

    releaseNavScroll.current = restore;
    window.scrollTo({ top, behavior: reduceMotion ? "auto" : "smooth" });

    if (reduceMotion || Math.abs(window.scrollY - top) < 2) {
      restore();
      return;
    }

    window.addEventListener("scroll", restoreWhenSettled, { passive: true });
    window.addEventListener("scrollend", restore);
    timeoutId = window.setTimeout(restore, 4000);
  };

  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const business = String(data.get("business") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const trade = String(data.get("trade") || "").trim();
    const subject = `Lead pricing request from ${business || name || "a contractor"}`;
    const body = [
      `Name: ${name}`,
      `Business: ${business}`,
      `Phone: ${phone}`,
      `Trade & service area: ${trade}`,
    ].join("\n");

    window.location.href = `mailto:joshuanguyen@borelcreativeservice.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="home-page">
      <header className={`site-header${isScrolled ? " scrolled" : ""}`} id="top">
        <div className="container nav-wrap">
          <a className="brand" href="#top">
            <span className="brand-logo" aria-hidden="true">
              <Image src="/assets/IMG_8404.jpg" alt="" width={30} height={30} />
            </span>
            <span className="brand-text">Borel Creative Services</span>
          </a>
          <button
            className="menu-toggle"
            aria-expanded={isMenuOpen}
            aria-controls="site-nav"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            Menu
          </button>
          <nav
            id="site-nav"
            className={`site-nav${isMenuOpen ? " open" : ""}`}
            aria-label="Main navigation"
          >
            <a
              href="#work"
              className={activeId === "work" ? "active" : undefined}
              onClick={handleNavLinkClick}
            >
              The System
            </a>
            <a
              href="#services"
              className={activeId === "services" ? "active" : undefined}
              onClick={handleNavLinkClick}
            >
              How It Works
            </a>
            <a
              href="#contact"
              className={activeId === "contact" ? "active" : undefined}
              onClick={handleNavLinkClick}
            >
              Contact
            </a>
            <a href="/case-studies" onClick={handleNavLinkClick}>
              Case Studies
            </a>
            <a
              href="https://calendar.app.google/BY7Ee6NkvKMk76Bd6"
              target="_blank"
              rel="noreferrer"
              onClick={handleNavLinkClick}
            >
              Book a Call
            </a>
          </nav>
        </div>
      </header>

      <main className="curtain-stack">
        <section className="hero curtain-section">
          <div className="hero-bg-video" aria-hidden="true">
            <video autoPlay loop muted playsInline preload="metadata">
              <source src="/assets/vid1.mp4" type="video/mp4" />
            </video>
          </div>
          <div className="hero-bg-video-overlay" aria-hidden="true" />

          <div className="container">
            <div className="hero-grid">
              <div className="hero-content">
                <h1 className="hero-title">
                  Exclusive homeowner leads for Houston remodeling contractors.
                </h1>
                <p className="hero-meeting-note">
                  No monthly retainers. No shared Angi leads. You only pay for qualified
                  leads ready for an estimate.
                </p>
                <div className="hero-actions">
                  <a
                    className="hero-meeting"
                    href="https://calendar.app.google/BY7Ee6NkvKMk76Bd6"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Book a 20-Min Intro Call
                  </a>
                  <a className="hero-meeting" href="#work" onClick={handleNavLinkClick}>
                    See case studies
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="work" className="section curtain-section">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">The System</p>
            </div>
            <article className="work-job">
              {/* TODO: replace with a real Houston remodeling ad screenshot */}
              <div className="work-job-media work-job-placeholder">
                Ad screenshot coming soon
              </div>
              <div>
                <h2 className="services-headline">Pay-per-lead for remodelers</h2>
                <p className="work-job-place">Houston</p>
                <dl className="work-case">
                  <div>
                    <dt>Problem</dt>
                    <dd>
                      Shared leads from Angi and similar sites go to several contractors at
                      once, and homeowners go cold while you are on a job.
                    </dd>
                  </div>
                  <div>
                    <dt>What we built</dt>
                    <dd>
                      Local Meta ads for flooring, bathroom, and kitchen work in your zip
                      codes, plus a text to every homeowner within 60 seconds to confirm
                      the project.
                    </dd>
                  </div>
                  <div>
                    <dt>Result</dt>
                    <dd>
                      Verified homeowner inquiries go straight to your phone, never
                      shared with another contractor.
                    </dd>
                  </div>
                </dl>
                <a className="work-job-link" href="#contact" onClick={handleNavLinkClick}>
                  See if your area is open
                </a>
              </div>
            </article>
          </div>
        </section>

        <section id="services" className="section section-alt curtain-section">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">How It Works</p>
            </div>
            <div className="services-layout">
              <div className="services-copy">
                <h2 className="services-headline">
                  Exclusive homeowner leads. You only pay for qualified ones.
                </h2>
                <p className="services-intro">
                  We work with Houston home remodeling contractors: flooring, bathrooms,
                  kitchens, and full remodels. No monthly retainers, no long-term
                  contracts, and no leads shared with competing contractors.
                </p>
                <div className="services-note">
                  <p className="services-note-highlight">
                    No monthly retainers. 100% exclusive leads. Under 60-second follow-up.
                  </p>
                </div>
              </div>
              <div className="services-process">
                <p className="services-process-title">Lead standards</p>
                <ol className="process-list">
                  <li>
                    <details className="process-item">
                      <summary className="process-step-name">Qualified lead</summary>
                      <div className="process-step-detail">
                        <p className="service-summary">
                          You only pay for a lead that meets every line below.
                        </p>
                        <ul className="service-feature-list">
                          <li>Verified homeowner (renters are filtered out)</li>
                          <li>Inside your exact service area and zip codes</li>
                          <li>Valid, reachable phone number</li>
                          <li>
                            A real remodel or flooring project, not small handyman repairs
                          </li>
                          <li>100% exclusive to your business</li>
                        </ul>
                      </div>
                    </details>
                  </li>
                  <li>
                    <details className="process-item">
                      <summary className="process-step-name">Pricing</summary>
                      <div className="process-step-detail">
                        <p className="service-summary">
                          Simple prepaid lead packs. No long-term contracts or monthly
                          management retainers.
                        </p>
                        <ul className="service-feature-list">
                          <li>Flooring</li>
                          <li>Bathrooms</li>
                          <li>Kitchens</li>
                          <li>Full remodels</li>
                        </ul>
                        <p className="service-price">
                          Starting at $75 per qualified lead. Pricing varies by trade.
                        </p>
                      </div>
                    </details>
                  </li>
                  <li>
                    <details className="process-item">
                      <summary className="process-step-name">Websites</summary>
                      <div className="process-step-detail">
                        <p className="service-summary">
                          Need a clean landing page or website for your remodeling
                          business? We build those too.
                        </p>
                        <p className="service-price">Ask on your call</p>
                      </div>
                    </details>
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </section>

        <section id="steps" className="section curtain-section">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">Three Steps</p>
            </div>
            <div className="card-grid">
              <article className="card">
                <h3 className="services-headline">Job-specific local ads</h3>
                <p>
                  We run Meta ads for your highest-margin work, only inside the
                  Houston-area zip codes you want.
                </p>
              </article>
              <article className="card">
                <h3 className="services-headline">60-second follow-up</h3>
                <p>
                  The second a homeowner asks for a quote, our system texts them to
                  confirm the project and keeps them warm while you are on a job.
                </p>
              </article>
              <article className="card">
                <h3 className="services-headline">You quote and close</h3>
                <p>
                  Verified inquiries go straight to your phone. Never resold or shared.
                </p>
              </article>
            </div>
            <div className="cta-box">
              <p className="eyebrow">Start here</p>
              <h3 className="cta-box-title">Book a 20-minute intro call</h3>
              <p className="cta-box-text">
                We will check if your trade and service area are open, walk through how
                the leads are screened, and give you lead pricing for your area.
              </p>
              <div className="cta-box-actions">
                <a
                  className="cta-box-button"
                  href="https://calendar.app.google/BY7Ee6NkvKMk76Bd6"
                  target="_blank"
                  rel="noreferrer"
                >
                  Book a scoping call
                </a>
                <a className="contact-link" href="#contact" onClick={handleNavLinkClick}>
                  Or send your details first
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="section section-alt curtain-section">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">Contact</p>
            </div>
            <div className="contact-wrap">
              <div className="contact-copy">
                <h2 className="services-headline">See if your service area is open.</h2>
                <p className="services-intro">
                  We only work with a limited number of contractors per trade in each
                  Houston area, so we are not competing against our own clients.
                </p>
                <p className="services-intro">
                  Share your trade and service area and we will follow up with lead
                  pricing for your area.
                </p>
                <p className="contact-line">
                  Prefer email?{" "}
                  <a
                    className="contact-link"
                    href="mailto:joshuanguyen@borelcreativeservice.com"
                  >
                    joshuanguyen@borelcreativeservice.com
                  </a>
                </p>
              </div>
              <form className="lead-form" onSubmit={handleContactSubmit}>
                <label>
                  Name
                  <input type="text" name="name" autoComplete="name" required />
                </label>
                <label>
                  Business name
                  <input type="text" name="business" autoComplete="organization" required />
                </label>
                <label>
                  Phone number
                  <input type="tel" name="phone" autoComplete="tel" required />
                </label>
                <label>
                  Main trade &amp; service area
                  <input
                    type="text"
                    name="trade"
                    autoComplete="off"
                    placeholder="Flooring & bathrooms, Sugar Land / Katy"
                    required
                  />
                </label>
                <button className="btn" type="submit">
                  Request lead pricing
                </button>
              </form>
            </div>
          </div>
        </section>

      </main>

      <footer className="site-footer">
        <div className="container footer-wrap">
          <p>&copy; {year} Borel Creative Services</p>
          <div className="footer-links">
            <a
              className="footer-email-link"
              href="mailto:joshuanguyen@borelcreativeservice.com"
            >
              joshuanguyen@borelcreativeservice.com
            </a>
            <div className="footer-social">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Borel Creative Services on Instagram"
              >
                <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="currentColor">
                  <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.72 3.72 0 0 1-1.38-.9 3.72 3.72 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63c-.79.3-1.46.72-2.13 1.38A5.88 5.88 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.3.79.72 1.46 1.38 2.13a5.88 5.88 0 0 0 2.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.88 5.88 0 0 0 2.13-1.38 5.88 5.88 0 0 0 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.88 5.88 0 0 0-1.38-2.13A5.88 5.88 0 0 0 19.86.63C19.1.33 18.22.13 16.95.07 15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z" />
                </svg>
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Borel Creative Services on LinkedIn"
              >
                <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="currentColor">
                  <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
