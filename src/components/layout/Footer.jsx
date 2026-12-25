import { ArrowUpRight, ArrowUp } from "lucide-react";
import { socialLinks } from "../../data/projects";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <a className="brand" href="#home">BAGUS SETIAWAN</a>
        <p>Designed with intention. Built with curiosity.</p>
        <div className="footer__links">
          {socialLinks.map((item) => (
            <a key={item.label} href={item.href} target={item.href.startsWith("mailto:") ? undefined : "_blank"} rel="noreferrer">
              {item.label} <ArrowUpRight size={13} />
            </a>
          ))}
          <a href="#home">Back to top <ArrowUp size={13} /></a>
        </div>
        <div className="footer__bottom mono">
          <span>© {new Date().getFullYear()} BAGUS SETIAWAN</span>
          <span>INDONESIA · BUILT WITH REACT</span>
        </div>
      </div>
    </footer>
  );
}