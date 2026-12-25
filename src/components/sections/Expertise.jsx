import { expertise } from "../../data/skills";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

export default function Expertise() {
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
          <Reveal className="expertise-card" delay={index * 0.06} key={group.title}>
            <span className="mono expertise-card__number">0{index + 1}</span>
            <h3>{group.title}</h3>
            <p>{group.description}</p>
            <div className="tag-list">
              {group.items.map((item) => <span className="tag" key={item}>{item}</span>)}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}