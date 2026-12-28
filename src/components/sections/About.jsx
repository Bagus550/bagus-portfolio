import { useRef } from "react";
import { motion as Motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

export default function About() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef(null);

  /* Lead paragraph drifts slightly right as section scrolls into view —
     draws the eye to the main copy before the body paragraphs appear */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center"],
  });
  const leadX = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [-16, 0]
  );
  const leadOpacity = useTransform(
    scrollYProgress,
    [0, 0.4],
    reduceMotion ? [1, 1] : [0, 1]
  );

  return (
    <section className="section container" id="about" ref={sectionRef}>
      <SectionHeading
        number="01"
        eyebrow="A LITTLE INTRODUCTION"
        title="Curious by nature. Driven by building."
      />
      <div className="about-grid">
        <Reveal className="about-label">
          <span className="mono">ABOUT / BAGUS SETIAWAN</span>
          <span className="about-index">01—04</span>
        </Reveal>

        <div className="about-copy">
          {/* Lead: slides in from left on scroll — anchors reading flow */}
          <Motion.p
            className="about-lead"
            style={reduceMotion ? {} : { x: leadX, opacity: leadOpacity }}
          >
            I'm a software developer who likes understanding how things work
            and turning ideas into practical digital experiences.
          </Motion.p>

          <Reveal delay={0.1}>
            <p>
              My interests span web development, backend systems, and mobile
              applications. I enjoy the process behind a product — from breaking
              down a problem and exploring possible solutions to building,
              testing, and refining the result.
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <p>
              I'm still learning, experimenting, and looking for opportunities
              to grow through meaningful projects and collaboration.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
