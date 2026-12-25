import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import { motion as Motion, useReducedMotion } from "motion/react";

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="hero container" id="home">
      <Motion.div
        className="hero__content"
        initial={reduceMotion ? false : { opacity: 0, y: 18 }}
        animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="availability">
          <span className="availability__dot" />
          <span className="mono">SOFTWARE DEVELOPER · INDONESIA</span>
        </div>

        <p className="hero__intro">Hello, I'm Bagus.</p>
        <h1>Turning ideas into <span>digital products.</span></h1>
        <p className="hero__description">
          I enjoy building thoughtful digital experiences, exploring technology,
          and turning ideas into useful products.
        </p>

        <div className="hero__actions">
          <a className="button button--light" href="#work">
            Explore my work <ArrowUpRight size={16} />
          </a>
          <a className="button button--outline" href="/cv/Bagus-CV.pdf" download>
            Download CV <Download size={15} />
          </a>
        </div>

        <a className="hero__scroll mono" href="#about">
          <ArrowDown size={14} /> SCROLL TO EXPLORE
        </a>
      </Motion.div>

      <div className="hero__aside" aria-hidden="true">
        <div className="hero-mark">
          <span>B</span>
          <span className="hero-mark__line" />
          <span className="mono">01 — 26</span>
        </div>
        <p className="mono">CREATIVE DEVELOPMENT<br />WITH A PRACTICAL MINDSET.</p>
      </div>
    </section>
  );
}