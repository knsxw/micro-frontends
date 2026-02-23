import React, { useState, useEffect } from "react";
import "./Header.css";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#" },
    { label: "Products", href: "#products" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className={`mf-header${scrolled ? " mf-header--scrolled" : ""}`}>
      <div className="mf-header__inner">
        {/* Logo */}
        <a href="#" className="mf-header__logo">
          <span className="mf-header__logo-icon">◆</span>
          <span className="mf-header__logo-text">
            Micro<span className="mf-header__logo-accent">Store</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="mf-header__nav">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} className="mf-header__link">
              {link.label}
              <span className="mf-header__link-bar" />
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="mf-header__actions">
          <button className="mf-header__cart" aria-label="Cart">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            <span className="mf-header__cart-badge">3</span>
          </button>

          <span className="mf-header__team-badge">Team A</span>
        </div>

        {/* Mobile Hamburger */}
        <button
          className={`mf-header__hamburger${mobileOpen ? " open" : ""}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile Nav */}
      <nav className={`mf-header__mobile-nav${mobileOpen ? " mf-header__mobile-nav--open" : ""}`}>
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="mf-header__mobile-link"
            onClick={() => setMobileOpen(false)}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
};

export default Header;
