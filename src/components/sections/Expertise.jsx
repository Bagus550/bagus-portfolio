import { motion as Motion, useReducedMotion } from "motion/react";
import { expertise } from "../../data/skills";
import SectionHeading from "../ui/SectionHeading";

export default function Expertise() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="section section--bordered container" id="expertise">
      <SectionHeading
        number="03"
        eyebrow="TOOLS & EXPERTISE"
        title="Technologies I work with."
        description="A growing toolkit for designing, building, and improving digital products."
      />
      <div className="expertise-grid">
        {expertise.map((group, index) => (
          /* Cards stagger in on scroll — communicates the breadth of stack
             without dumping everything at once */
          <Motion.div
            className="expertise-card"
            key={group.title}
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.5,
              delay: index * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={reduceMotion ? undefined : { borderColor: "rgb(255 255 255 / 20%)" }}
          >
            {/* Number scales up on hover — micro-feedback confirming interactivity */}
            <Motion.span
              className="mono expertise-card__number"
              whileHover={reduceMotion ? undefined : { scale: 1.15, x: 2 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              0{index + 1}
            </Motion.span>
            <h3>{group.title}</h3>
            <p>{group.description}</p>
            <div className="tag-list">
              {group.items.map((item) => (
                <span className="tag" key={item}>{item}</span>
              ))}
            </div>
          </Motion.div>
        ))}
      </div>
    </section>
  );
}
