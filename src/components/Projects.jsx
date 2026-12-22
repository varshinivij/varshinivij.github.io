const PROJECTS = [
  {
    title: "PCOSitive AI Assistant",
    href: "https://pcos-positive-app.vercel.app/",
    desc: "$15K+ in funding. AI-powered health assistant using SVD++ recommendation and fine-tuned BERT sentiment analysis.",
    tags: "React · Flask · PyTorch · BERT · SVD++",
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
