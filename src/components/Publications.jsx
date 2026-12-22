import NeuralNetIcon from "./NeuralNetIcon.jsx";

export default function Publications() {
  return (
    <>
      <section id="publications" className="publications-section reveal">
        <h2 className="section-title"><NeuralNetIcon /> Publications</h2>
        <div className="proj-list">
          <div className="proj-item">
            <h3 className="proj-title">
              <a href="https://www.biorxiv.org/content/10.64898/2026.05.25.727730v1" target="_blank" rel="noopener noreferrer">
                CARIBOU: Computational AI Research Interface for Bioinformatics, Omics, and Unifying Agents<span className="arrow"> ↗</span>
              </a>
            </h3>
            <p className="proj-desc">bioRxiv</p>
          </div>
          <div className="proj-item">
            <h3 className="proj-title">
              <a href="https://www.biorxiv.org/content/10.64898/2026.02.26.707870v1" target="_blank" rel="noopener noreferrer">
                PantheonOS: An Evolvable Multi-Agent Framework for Automatic Genomics Discovery<span className="arrow"> ↗</span>
              </a>
            </h3>
            <p className="proj-desc">bioRxiv 2026.02.26.707870</p>
          </div>
        </div>
      </section>

      <section className="publications-section reveal">
        <h2 className="section-title"><NeuralNetIcon /> Patent</h2>
        <div className="proj-list">
          <div className="proj-item">
            <h3 className="proj-title">
              <a href="https://patents.google.com/patent/US20240416212A1/en?oq=US+20240416212+A1" target="_blank" rel="noopener noreferrer">
                Communication System for Deaf Athletes<span className="arrow"> ↗</span>
              </a>
            </h3>
            <p className="proj-desc">US 20240416212 A1</p>
          </div>
        </div>
      </section>
    </>
  );
}
