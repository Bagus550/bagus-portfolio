import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

export default function About() {
  return (
    <section className="section container" id="about">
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
        <Reveal className="about-copy" delay={0.08}>
          <p className="about-lead">
            I'm a software developer who likes understanding how things work
            and turning ideas into practical digital experiences.
          </p>
          <p>
            My interests span web development, backend systems, and mobile
            applications. I enjoy the process behind a product - from breaking
            down a problem and exploring possible solutions to building,
            testing, and refining the result.
          </p>
          <p>
            I'm still learning, experimenting, and looking for opportunities
            to grow through meaningful projects and collaboration.
          </p>
        </Reveal>
      </div>
    </section>
  );
}