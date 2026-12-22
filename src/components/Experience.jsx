const EXPERIENCES = [
  {
    role: "Computational Researcher",
    company: "Stanford University School of Medicine",
    url: "https://med.stanford.edu/",
    date: "Mar 2026 —",
    desc: "Developing computational models for biomedical data analysis and clinical research.",
    tags: "Python · PyTorch · Bioinformatics · HPC",
  },
  {
    role: "Software Engineer Intern",
    company: "Amazon Web Services",
    url: "https://aws.amazon.com/",
    date: "Sep — Dec 2026",
    desc: "Building scalable cloud infrastructure and internal tooling for AWS services.",
    tags: "Java · AWS · Distributed Systems · CI/CD",
  },
  {
    role: "AI/ML Intern",
    company: "AVEVA",
    url: "https://www.aveva.com/",
    date: "Jun — Sep 2026",
    desc: "Developed machine learning pipelines for industrial process optimization.",
    tags: "Python · TensorFlow · MLOps · Docker",
  },
  {
    role: "Co-President / VP",
    company: "Zotbotics Robotics Club at UCI",
    url: "https://zotbotics-uci.github.io/",
    date: "Jan 2024 — May 2026",
    desc: "Led 300+ member robotics org; organized workshops, competitions, and project teams.",
    tags: "Leadership · Robotics · C++ · ROS",
  },
  {
    role: "Undergraduate Research Assistant",
    company: "UC Irvine Bio Sciences",
    url: "https://bio.uci.edu/",
    date: "May 2024 — May 2026",
    desc: "Conducted computational biology research using ML for genomic and proteomic analysis.",
    tags: "Python · R · Bioinformatics · ChromaDB",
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
              <p className="exp-desc">{exp.desc}</p>
              <span className="exp-tags">{exp.tags}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
