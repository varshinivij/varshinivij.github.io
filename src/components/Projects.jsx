import NeuralNetIcon from "./NeuralNetIcon.jsx";

const PROJECTS = [
  {
    title: "SOVA — Caltech HackTech 26 Winner",
    href: null,
    desc: "Real-time vitals monitoring system with multi-agent AI orchestration and anomaly detection.",
    tags: "Python · PyTorch · LangChain · scikit-learn · Twilio",
  },
  {
    title: "PCOSitive AI Assistant",
    href: "https://pcos-positive-app.vercel.app/",
    desc: "AI-powered health assistant with collaborative filtering recommendations and sentiment analysis.",
    tags: "React · Flask · PyTorch · BERT · SVD++",
  },
  {
    title: "Emergency Communication HUD System",
    href: null,
    desc: "Two-way communication heads-up display for firefighters with GPS coordination and thermal imaging.",
    tags: "C/C++ · Python · OpenCV · GPS · Google Maps API",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="projects-section reveal">
      <h2 className="section-title"><NeuralNetIcon /> Projects</h2>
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
