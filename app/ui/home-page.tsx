"use client";

import Image from "next/image";
import SiteFooter from "./site-footer";
import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from "react";

export default function HomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);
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
            <a href="/about" onClick={handleNavLinkClick}>
              About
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

      <SiteFooter />
    </div>
  );
}
