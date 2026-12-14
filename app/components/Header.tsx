"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslation } from "react-i18next";
import { siteConfig } from "../config";
import LanguageSwitcher from "./LanguageSwitcher";
import { SocialIcon } from "./Icons";
import "./header.scss";

const homeLinks = [
  { href: "#about", key: "about" },
  { href: "#experience", key: "experience" },
  { href: "#projects", key: "projects" },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const pathname = usePathname();
  const { t } = useTranslation();
  const isHome = pathname === "/";
  const links = isHome ? homeLinks : siteConfig.navLinks;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return;

    const sections = homeLinks
      .map(({ href }) => document.querySelector(href))
      .filter((section): section is Element => section !== null);
    const observer = new IntersectionObserver((entries) => {
      const visibleSection = entries.find((entry) => entry.isIntersecting);
      if (visibleSection) setActiveSection(`#${visibleSection.target.id}`);
    }, { rootMargin: "-20% 0px -65% 0px" });

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [isHome]);

  return (
    <header id="header" className={scrolled ? "scrolled" : ""}>
      <a className="skip-link" href="#content">Skip to content</a>
      <nav className="nav container">
        <Link href="/" className="nav__logo" aria-label="Iliyaz Ahmed Shaik home">IA</Link>
        <div className="nav__profile">
          <h1>Iliyaz Ahmed Shaik</h1>
          <p className="nav__profile-role">{t("portfolio.role")}</p>
          <p className="nav__profile-summary">{t("portfolio.summary")}</p>
        </div>
        <div className="nav__actions">
          <LanguageSwitcher compact />
          <ThemeToggle />
          <button
            className={`nav__toggle ${menuOpen ? "active" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
          >
            <span></span><span></span><span></span>
          </button>
        </div>
        <ul className={`nav__menu ${menuOpen ? "open" : ""}`}>
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`nav__link ${(isHome ? activeSection === link.href : pathname === link.href) ? "active" : ""}`}
                onClick={() => {
                  setMenuOpen(false);
                  if (isHome) setActiveSection(link.href);
                }}
              >
                {t(`nav.${link.key}`)}
              </Link>
            </li>
          ))}
          <li className="nav__mobile-resume">
            <a href="/Iliyaz.pdf" className="nav__link" target="_blank" rel="noopener noreferrer">{t("portfolio.resume")} ↗</a>
          </li>
        </ul>
        <div className="nav__socials-row">
          <div className="nav__socials" aria-label="Social media">
            {siteConfig.socials.map((social) => (
              <a key={social.label} href={social.url} target="_blank" rel="noopener noreferrer" aria-label={social.label}>
                <SocialIcon icon={social.icon} size={19} />
              </a>
            ))}
          </div>
          <p className="nav__copyright">© 2026 Iliyaz Ahmed. All rights reserved.</p>
        </div>
        <div className="nav__bottom">
          <a href="/Iliyaz.pdf" className="nav__pdf-button" target="_blank" download rel="noopener noreferrer">{t("portfolio.resumeFull")} <span aria-hidden="true">↗</span></a>
          <div className="nav__preferences">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </div>
      </nav>
    </header>
  );
}

function ThemeToggle() {
  const [theme, setTheme] = useState<string>("dark");

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved) {
      setTheme(saved);
      document.documentElement.setAttribute("data-theme", saved);
    }
  }, []);

  const toggle = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  };

  return (
    <button className="theme-toggle" onClick={toggle} aria-label="Toggle theme">
      <svg className="icon-sun" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" /><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" /><line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" /><line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
      </svg>
      <svg className="icon-moon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      </svg>
    </button>
  );
}

export default Header;
