import { useEffect, useState } from "react";
import { motion as Motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Expertise", href: "#expertise" },
  { label: "Journey", href: "#journey" },
];

/* Nav link with animated underline — signals interactivity without glow or color shift */
function NavLink({ href, children }) {
  const reduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  return (
    <a
      href={href}
      className="nav-link"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {children}
      <Motion.span
        className="nav-link__line"
        animate={reduceMotion ? {} : { scaleX: hovered ? 1 : 0 }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      />
    </a>
  );
}

export default function Navbar() {
  const reduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    return () => document.body.classList.remove("menu-open");
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`site-header${scrolled ? " site-header--scrolled" : ""}`}>
      <nav className="nav-shell container" aria-label="Main navigation">
        {/* Brand fades in on mount — anchors the page identity */}
        <Motion.a
          className="brand"
          href="#home"
          onClick={closeMenu}
          aria-label="Bagus home"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={reduceMotion ? undefined : { opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          BAGUS<span>.</span>DEV
        </Motion.a>

        <div className="desktop-nav">
          {links.map((link) => (
            <NavLink key={link.href} href={link.href}>
              {link.label}
            </NavLink>
          ))}
          <a className="nav-contact" href="#contact">
            Let's talk <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>

        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>

      <div
        className={`mobile-nav${menuOpen ? " mobile-nav--open" : ""}`}
        aria-hidden={!menuOpen}
      >
        {links.map((link, index) => (
          <a key={link.href} href={link.href} onClick={closeMenu}>
            <span className="mono">0{index + 1}</span>{link.label}
          </a>
        ))}
        <a href="#contact" onClick={closeMenu}>
          <span className="mono">05</span>Let's talk <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}
