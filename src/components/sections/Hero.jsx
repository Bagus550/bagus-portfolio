import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import { useRef } from "react";
import { motion as Motion, useScroll, useTransform, useReducedMotion } from "motion/react";

const VARIANTS = {
  hidden: { opacity: 0, y: 18 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef(null);

  /* Aside drifts upward as user scrolls past hero — creates depth layering */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const asideY = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [0, -48]
  );

  return (
    <section className="hero container" id="home" ref={sectionRef}>
      <Motion.div
        className="hero__content"
        initial={reduceMotion ? false : "hidden"}
        animate={reduceMotion ? undefined : "visible"}
        variants={{ hidden: {}, visible: {} }}
      >
        {/* Availability badge */}
        <Motion.div
          className="availability"
          variants={VARIANTS}
          custom={0}
          initial={reduceMotion ? false : "hidden"}
          animate={reduceMotion ? undefined : "visible"}
        >
          <span className="availability__dot" />
          <span className="mono">SOFTWARE DEVELOPER · INDONESIA</span>
        </Motion.div>

        {/* Intro line */}
        <Motion.p
          className="hero__intro"
          variants={VARIANTS}
          custom={0.1}
          initial={reduceMotion ? false : "hidden"}
          animate={reduceMotion ? undefined : "visible"}
        >
          Hello, I'm Bagus.
        </Motion.p>

        {/* H1 — two lines staggered */}
        <Motion.h1
          variants={VARIANTS}
          custom={0.18}
          initial={reduceMotion ? false : "hidden"}
          animate={reduceMotion ? undefined : "visible"}
        >
          Turning ideas into <span>digital products.</span>
        </Motion.h1>

        {/* Description */}
        <Motion.p
          className="hero__description"
          variants={VARIANTS}
          custom={0.28}
          initial={reduceMotion ? false : "hidden"}
          animate={reduceMotion ? undefined : "visible"}
        >
          I enjoy building thoughtful digital experiences, exploring technology,
          and turning ideas into useful products.
        </Motion.p>

        {/* CTA row */}
        <Motion.div
          className="hero__actions"
          variants={VARIANTS}
          custom={0.36}
          initial={reduceMotion ? false : "hidden"}
          animate={reduceMotion ? undefined : "visible"}
        >
          <a className="button button--light" href="#work">
            Explore my work <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <a className="button button--outline" href="/cv/Bagus-CV.pdf" download>
            Download CV <Download size={15} aria-hidden="true" />
          </a>
        </Motion.div>

        {/* Scroll cue */}
        <Motion.a
          className="hero__scroll mono"
          href="#about"
          variants={VARIANTS}
          custom={0.48}
          initial={reduceMotion ? false : "hidden"}
          animate={reduceMotion ? undefined : "visible"}
        >
          <ArrowDown size={14} aria-hidden="true" /> SCROLL TO EXPLORE
        </Motion.a>
      </Motion.div>

      {/* Aside drifts on scroll — visual depth cue, aria-hidden */}
      <Motion.div
        className="hero__aside"
        aria-hidden="true"
        style={reduceMotion ? {} : { y: asideY }}
      >
        <div className="hero-mark">
          <span>B</span>
          <span className="hero-mark__line" />
          <span className="mono">01 — 26</span>
        </div>
        <p className="mono">CREATIVE DEVELOPMENT<br />WITH A PRACTICAL MINDSET.</p>
      </Motion.div>
    </section>
  );
}
