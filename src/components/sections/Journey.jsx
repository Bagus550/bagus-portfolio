import { journey } from "../../data/skills";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

export default function Journey() {
  return (
    <section className="section section--bordered container" id="journey">
      <SectionHeading
        number="04"
        eyebrow="THE JOURNEY"
        title="Always learning. Always moving."
        description="A work in progress, shaped by curiosity, practice, and the things I build along the way."
      />
      <div className="journey-list">
        {journey.map((item, index) => (
          <Reveal className="journey-item" delay={index * 0.07} key={item.title}>
            <span className="mono journey-period">{item.period}</span>
            <div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}