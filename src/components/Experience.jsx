import NeuralNetIcon from "./NeuralNetIcon.jsx";

const EXPERIENCES = [
  {
    role: "Software Development Intern",
    company: "Amazon Web Services (AWS)",
    url: "https://aws.amazon.com/",
    date: "Sep — Dec 2026",
    desc: "Architected an automated AI security scanner for SDK dependencies using Lambda, SQS, Fargate, and Bedrock.",
    tags: "AWS · Lambda · SQS · Fargate · Bedrock · S3 · Athena",
  },
  {
    role: "AI & Machine Learning Intern",
    company: "AVEVA",
    url: "https://www.aveva.com/",
    date: "Jun — Sep 2026",
    desc: "Designed a multi-agent service to convert customer requirements into production-ready widgets.",
    tags: "C# · .NET · Angular · Playwright · LangChain",
  },
  {
    role: "Research Assistant",
    company: "Qiu Labs at Stanford Medicine",
    url: "https://med.stanford.edu/",
    date: "Mar 2026 —",
    desc: "Contributed to PantheonClaw, a multi-platform message interface to research agents with async communication.",
    tags: "Python · Threading · Event Loops · Async",
  },
  {
    role: "Software Engineering Intern",
    company: "OpenTechBio",
    url: "https://github.com/OpenTechBio",
    date: "Jun — Sep 2025",
    desc: "Developed a domain-specialized Python library for self-improving code generation for bioinformatics.",
    tags: "Python · Docker · Singularity · RAG",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="experience-section reveal">
      <h2 className="section-title"><NeuralNetIcon /> Experience</h2>
      <div className="exp-list">
        {EXPERIENCES.map((exp, i) => (
          <div key={i} className="exp-item">
            <span className="exp-date">{exp.date}</span>
            <div className="exp-body">
              <span className="exp-role">{exp.role}</span>
              <span className="exp-company">
                <a href={exp.url} target="_blank" rel="noopener noreferrer">{exp.company}</a>
              </span>
              {exp.desc && <p className="exp-desc">{exp.desc}</p>}
              {exp.tags && <span className="exp-tags">{exp.tags}</span>}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
