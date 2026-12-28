import { useRef } from "react";
import { motion as Motion, useScroll, useSpring, useReducedMotion } from "motion/react";
import { journey } from "../../data/skills";
import SectionHeading from "../ui/SectionHeading";

export default function Journey() {
  const reduceMotion = useReducedMotion();
  const listRef = useRef(null);

  /* Progress line grows downward as the user reads through the timeline —
     gives a sense of location within the history */
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 80%", "end 20%"],
  });
  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 22,
    restDelta: 0.001,
  });

  return (
    <section className="section section--bordered container" id="journey">
      <SectionHeading
        number="04"
        eyebrow="THE JOURNEY"
        title="Always learning. Always moving."
        description="A work in progress, shaped by curiosity, practice, and the things I build along the way."
      />

      <div className="journey-list" ref={listRef}>
        {/* Animated progress line — visual timeline anchor */}
        <div className="journey-track" aria-hidden="true">
          <Motion.div
            className="journey-track__fill"
            style={reduceMotion ? { scaleY: 1 } : { scaleY: lineScaleY }}
          />
        </div>

        {journey.map((item, index) => (
          <Motion.div
            className="journey-item"
            key={item.title}
            /* Each row slides in from left, staggered —
               reinforces the chronological reading direction */
            initial={reduceMotion ? false : { opacity: 0, x: -20 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.55,
              delay: index * 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <span className="mono journey-period">{item.period}</span>
            <div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </Motion.div>
        ))}
      </div>
    </section>
  );
}
