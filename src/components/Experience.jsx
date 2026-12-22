const EXPERIENCES = [
  {
    role: "Software Development Intern",
    company: "Amazon",
    url: "https://www.amazon.com/",
    date: "Sep — Dec 2025",
    desc: "",
    tags: "",
  },
  {
    role: "Research Assistant",
    company: "Qiu Labs @ Stanford Medicine",
    url: "https://med.stanford.edu/",
    date: "Jan 2026 —",
    desc: "Building a multi-channel research platform with specialized AI agents for biomedical workflows.",
    tags: "Python · LangChain · Multi-threading · Daemon Processes",
  },
  {
    role: "Software Engineering Intern",
    company: "OpenTechBio",
    url: "https://github.com/OpenTechBio",
    date: "Jun — Sep 2025",
    desc: "Developed a CLI platform with AI agents that generate and iterate on bioinformatics code in sandboxed containers.",
    tags: "Python · Docker · Singularity · BeautifulSoup · RAG",
  },
  {
    role: "Software Development Intern",
    company: "Altios Inc.",
    url: "https://www.altios.com/",
    date: "Nov 2024 — Dec 2025",
    desc: "Built REST APIs, real-time data dashboards via webhooks, and an internal search engine over company documents.",
    tags: "JavaScript · REST APIs · Webhooks · Inverted Index",
  },
  {
    role: "Co-President",
    company: "Zotbotics",
    url: "https://zotbotics-uci.github.io/",
    date: "Sep 2023 —",
    desc: "Leading autonomous navigation of spider droids using LiDAR and reinforcement learning on NVIDIA Jetson Nano.",
    tags: "NVIDIA Jetson · LiDAR · PPO · DQN · C++",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="experience-section reveal">
      <h2 className="section-title">Experience</h2>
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
