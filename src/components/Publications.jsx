const PUBLICATIONS = [
  {
    title: "CARIBOU: Context-Aware Retrieval for Iterative Bioinformatics Optimization and Understanding",
    href: null,
    venue: "AI Research Publication",
    authors: "Varshini Vijay et al.",
  },
  {
    title: "PantheonOS: A Distributed Operating System for Autonomous Multi-Robot Coordination",
    href: null,
    venue: "AI/Robotics Research Publication",
    authors: "Varshini Vijay et al.",
  },
];

const PATENT = {
  title: "Communication System for Deaf Athletes",
  href: "https://patents.google.com/patent/US20240416212A1/en?oq=US+20240416212+A1",
  id: "US 20240416212 A1",
  authors: "Varshini Vijay",
};

export default function Publications() {
  return (
    <>
      <section id="publications" className="publications-section reveal">
        <h2 className="section-title">Publications</h2>
        <div className="pub-list">
          {PUBLICATIONS.map((pub, i) => (
            <div key={i} className="pub-item">
              <h3 className="pub-title">
                {pub.href ? (
                  <a href={pub.href} target="_blank" rel="noopener noreferrer">
                    {pub.title}<span className="arrow"> ↗</span>
                  </a>
                ) : (
                  pub.title
                )}
              </h3>
              <span className="pub-venue">{pub.venue}</span>
              <span className="pub-authors">{pub.authors}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="publications-section reveal">
        <h2 className="section-title">Patent</h2>
        <div className="pub-list">
          <div className="pub-item">
            <h3 className="pub-title">
              <a href={PATENT.href} target="_blank" rel="noopener noreferrer">
                {PATENT.title}<span className="arrow"> ↗</span>
              </a>
            </h3>
            <span className="pub-venue">{PATENT.id}</span>
            <span className="pub-authors">{PATENT.authors}</span>
          </div>
        </div>
      </section>
    </>
  );
}
