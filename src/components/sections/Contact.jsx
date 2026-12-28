import { ArrowUpRight, Mail } from "lucide-react";
import { useRef, useState } from "react";
import { motion as Motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { socialLinks } from "../../data/projects";

/* Split headline into individual words for staggered reveal */
const HEADLINE = ["Let's", "make", "it", "meaningful."];

export default function Contact() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const email = socialLinks.find((item) => item.label === "Email");

  /* Headline words drift up as section scrolls into view —
     builds anticipation before the CTA */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center"],
  });
  const headlineY = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [32, 0]
  );
  const headlineOpacity = useTransform(
    scrollYProgress,
    [0, 0.5],
    reduceMotion ? [1, 1] : [0, 1]
  );

  /* Magnetic CTA: button nudges toward the cursor — premium tactile feel */
  const [btnOffset, setBtnOffset] = useState({ x: 0, y: 0 });

  function onBtnMouseMove(e) {
    if (reduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    setBtnOffset({
      x: (e.clientX - cx) * 0.28,
      y: (e.clientY - cy) * 0.28,
    });
  }

  function onBtnMouseLeave() {
    setBtnOffset({ x: 0, y: 0 });
  }

  return (
    <section className="contact-section container" id="contact" ref={sectionRef}>
      <Motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="section-heading__meta">
          <span className="mono">05</span>
          <span className="eyebrow">GET IN TOUCH</span>
        </div>
        <p className="contact-kicker">HAVE A PROJECT OR AN IDEA?</p>
      </Motion.div>

      {/* Staggered word reveal on scroll — headline lands with weight */}
      <Motion.h2
        style={reduceMotion ? {} : { y: headlineY, opacity: headlineOpacity }}
      >
        {HEADLINE.slice(0, 2).join(" ")}<br />
        <span>{HEADLINE.slice(2).join(" ")}</span>
      </Motion.h2>

      <Motion.p
        className="contact-description"
        initial={reduceMotion ? false : { opacity: 0, y: 10 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      >
        I'm always open to conversations, collaborations, and opportunities
        to build something useful.
      </Motion.p>

      {/* Magnetic button */}
      <Motion.a
        className="button button--light contact-button"
        href={email.href}
        animate={reduceMotion ? {} : { x: btnOffset.x, y: btnOffset.y }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
        onMouseMove={onBtnMouseMove}
        onMouseLeave={onBtnMouseLeave}
        initial={reduceMotion ? false : { opacity: 0, y: 10 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
      >
        <Mail size={16} aria-hidden="true" /> Say hello <ArrowUpRight size={16} aria-hidden="true" />
      </Motion.a>
    </section>
  );
}
