import { ArrowUpRight, ArrowUp } from "lucide-react";
import { motion as Motion, useReducedMotion } from "motion/react";
import { socialLinks } from "../../data/projects";

export default function Footer() {
  const reduceMotion = useReducedMotion();

  return (
    /* Footer fades in as it enters the viewport — closes the page cleanly */
    <Motion.footer
      className="footer"
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="container footer__inner">
        <a className="brand" href="#home">BAGUS SETIAWAN</a>
        <p>Designed with intention. Built with curiosity.</p>
        <div className="footer__links">
          {socialLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noreferrer"
            >
              {item.label} <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          ))}
          <a href="#home">Back to top <ArrowUp size={13} aria-hidden="true" /></a>
        </div>
        <div className="footer__bottom mono">
          <span>© {new Date().getFullYear()} BAGUS SETIAWAN</span>
          <span>INDONESIA · BUILT WITH REACT</span>
        </div>
      </div>
    </Motion.footer>
  );
}
