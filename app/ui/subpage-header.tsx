"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const BOOKING_URL = "https://calendar.app.google/BY7Ee6NkvKMk76Bd6";

// Same header as the home page, for pages other than "/": section links go back to the home page.
export default function SubpageHeader({ current }: { current?: "case-studies" | "about" }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setIsMenuOpen(false);

  return (
    <header className={`site-header${isScrolled ? " scrolled" : ""}`} id="top">
      <div className="container nav-wrap">
        <a className="brand" href="/">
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
          <a href="/#work" onClick={close}>
            The System
          </a>
          <a href="/#services" onClick={close}>
            How It Works
          </a>
          <a href="/#contact" onClick={close}>
            Contact
          </a>
          <a
            href="/case-studies"
            className={current === "case-studies" ? "active" : undefined}
            aria-current={current === "case-studies" ? "page" : undefined}
            onClick={close}
          >
            Case Studies
          </a>
          <a
            href="/about"
            className={current === "about" ? "active" : undefined}
            aria-current={current === "about" ? "page" : undefined}
            onClick={close}
          >
            About
          </a>
          <a href={BOOKING_URL} target="_blank" rel="noreferrer" onClick={close}>
            Book a Call
          </a>
        </nav>
      </div>
    </header>
  );
}
