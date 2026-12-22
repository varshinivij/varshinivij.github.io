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
    desc: "Built PantheonClaw, a research platform across 7+ messaging channels. Scaled to 1000+ specialized research agents.",
    tags: "Python · LangChain · Multi-threading · Daemon Processes",
  },
  {
    role: "Software Engineering Intern",
    company: "OpenTechBio",
    url: "https://github.com/OpenTechBio",
    date: "Jun — Sep 2025",
    desc: "Developed CLI platform with AI agents for bioinformatics workflows. 20% accuracy increase with RAG.",
    tags: "Python · Docker · Singularity · BeautifulSoup · RAG",
  },
  {
    role: "Software Development Intern",
    company: "Altios Inc.",
    url: "https://www.altios.com/",
    date: "Nov 2024 — Dec 2025",
    desc: "Built internal search engine indexing 15K+ docs with 22ms query latency. Designed REST APIs serving 10+ clients.",
    tags: "JavaScript · REST APIs · Webhooks · Inverted Index",
  },
  {
    role: "Co-President",
    company: "Zotbotics",
    url: "https://zotbotics-uci.github.io/",
    date: "Sep 2023 —",
    desc: "Scaled club from 20 to 200+ members. Enabling autonomous navigation of spider droids with LiDAR and RL.",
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
