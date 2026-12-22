const PROJECTS = [
  {
    title: "SOVA — Caltech HackTech 26 Winner",
    href: null,
    desc: "24/7 vitals monitoring system with multi-agent LangChain AI orchestration and anomaly detection.",
    tags: "Python · PyTorch · LangChain · scikit-learn · Twilio",
  },
  {
    title: "PCOSitive AI Assistant",
    href: "https://pcos-positive-app.vercel.app/",
    desc: "$15K+ in funding. AI-powered health assistant using SVD++ recommendation and fine-tuned BERT sentiment analysis.",
    tags: "React · Flask · PyTorch · BERT · SVD++",
  },
  {
    title: "VarLinux (icssh)",
    href: null,
    desc: "Linux-based interactive shell with process execution, signal handling, piping, and I/O redirection.",
    tags: "C · Linux · fork · exec · pipes",
  },
  {
    title: "Emergency Communication HUD System",
    href: null,
    desc: "Two-way communication heads-up display for firefighters, validated by 50+ firefighters. GPS + thermal imaging.",
    tags: "C/C++ · Python · OpenCV · GPS · Google Maps API",
  },
  {
    title: "Communication System for Deaf Athletes",
    href: "https://patents.google.com/patent/US20240416212A1/en?oq=US+20240416212+A1",
    desc: "Won $10K Lemelson MIT grant for a real-time communication system for deaf basketball athletes.",
    tags: "IoT · Embedded Systems",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="projects-section reveal">
      <h2 className="section-title">Projects</h2>
      <div className="proj-list">
        {PROJECTS.map((proj, i) => (
          <div key={i} className="proj-item">
            <h3 className="proj-title">
              {proj.href ? (
                <a href={proj.href} target="_blank" rel="noopener noreferrer">
                  {proj.title}<span className="arrow"> ↗</span>
                </a>
              ) : (
                proj.title
              )}
            </h3>
            <p className="proj-desc">{proj.desc}</p>
            <span className="proj-tags">{proj.tags}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
