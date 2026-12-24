"use client";

// The only interactive part of the site: the header with the mobile menu.
// Everything else is rendered on the server (SitePage.tsx) and ships no JS.
// The brand, desktop navigation and call link arrive as server-rendered children.

import { useEffect, useRef, useState, type ReactNode } from "react";

export type MenuLink = {
  href: string;
  label: string;
  current?: boolean;
  lang?: string;
  className?: string;
};

type Props = {
  children: ReactNode;
  skipLabel: string;
  menuLabel: string;
  closeLabel: string;
  navLabel: string;
  links: MenuLink[];
  languageLink: MenuLink;
  phone: { href: string; display: string };
  address: string;
};

export default function MobileMenu({
  children,
  skipLabel,
  menuLabel,
  closeLabel,
  navLabel,
  links,
  languageLink,
  phone,
  address,
}: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }
    // Tapping anywhere outside the header closes the menu.
    function handlePointerDown(event: PointerEvent) {
      if (!headerRef.current?.contains(event.target as Node)) setMenuOpen(false);
    }
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [menuOpen]);

  const close = () => setMenuOpen(false);

  return (
    <header className="site-header" ref={headerRef}>
      <a className="skip-link" href="#content">
        {skipLabel}
      </a>
      <div className="header-inner">
        {children}
        <button
          ref={menuButtonRef}
          className="menu-button"
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? closeLabel : menuLabel}
        </button>
      </div>
      <nav id="mobile-navigation" className="mobile-menu" data-open={menuOpen} aria-label={navLabel}>
        {links.map((link) => (
          <a key={link.href} href={link.href} aria-current={link.current ? "page" : undefined} onClick={close}>
            {link.label}
          </a>
        ))}
        <a className="language-mobile" href={languageLink.href} lang={languageLink.lang}>
          {languageLink.label}
        </a>
        <a className="mobile-menu-call" href={phone.href} onClick={close}>
          {phone.display}
        </a>
        <p className="mobile-menu-address">{address}</p>
      </nav>
      {/* Dims the page while the menu is open. It sits inside the header, so the
          pointerdown handler above ignores it; its own click closes the menu and the
          tap goes no further, so it cannot open a link underneath. Touch and mouse only: keyboard
          users close with Escape or the menu button, screen readers never meet it. */}
      <div className="menu-scrim" data-open={menuOpen} aria-hidden="true" onClick={close} />
    </header>
  );
}
