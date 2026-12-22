import InnovationDiagram from "./InnovationDiagram.jsx";

export default function About() {
  return (
    <section className="hero-section" id="about">
      <div className="hero-bg" aria-hidden="true">
        <InnovationDiagram />
      </div>
      <div className="hero-content">
        <h1 className="hero-greeting fade-in">
          Hi, I'm <em>Varshini.</em>
        </h1>
        <p className="hero-intro fade-in fade-in-d1">
          CS @ UC Irvine — building at the intersection of AI, systems, and biomedical research.
        </p>
        <ul className="hero-highlights fade-in fade-in-d2">
          <li>
            <strong>$60K+</strong>
            <span>Technical competition wins</span>
          </li>
          <li>
            <strong>300+</strong>
            <span>Members led as President, UCI Robotics</span>
          </li>
          <li>
            <strong><img src="/assets/aws-logo.svg" alt="AWS" className="highlight-logo" /></strong>
            <span>Prev. Software Engineer Intern</span>
          </li>
          <li>
            <strong>US Patent</strong>
            <span>US 20240416212 A1</span>
          </li>
        </ul>
        <div className="hero-links fade-in fade-in-d3">
          <a href="https://github.com/varshinivij" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          <a href="https://www.linkedin.com/in/varshinivij" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
        </div>
      </div>
    </section>
  );
}
