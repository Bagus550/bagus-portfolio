import { ArrowUpRight, Mail } from "lucide-react";
import Reveal from "../ui/Reveal";
import { socialLinks } from "../../data/projects";

export default function Contact() {
  const email = socialLinks.find((item) => item.label === "Email");

  return (
    <section className="contact-section container" id="contact">
      <Reveal>
        <div className="section-heading__meta">
          <span className="mono">05</span>
          <span className="eyebrow">GET IN TOUCH</span>
        </div>
        <p className="contact-kicker">HAVE A PROJECT OR AN IDEA?</p>
        <h2>Let's make<br /><span>it meaningful.</span></h2>
        <p className="contact-description">
          I'm always open to conversations, collaborations, and opportunities
          to build something useful.
        </p>
        <a className="button button--light contact-button" href={email.href}>
          <Mail size={16} /> Say hello <ArrowUpRight size={16} />
        </a>
      </Reveal>
    </section>
  );
}