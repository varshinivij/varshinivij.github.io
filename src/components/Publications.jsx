import NeuralNetIcon from "./NeuralNetIcon.jsx";

export default function Publications() {
  return (
    <>
      <section id="publications" className="publications-section reveal">
        <h2 className="section-title"><NeuralNetIcon /> Publications</h2>
        <div className="proj-list">
          <div className="proj-item">
            <h3 className="proj-title">CARIBOU: Context-Aware Retrieval for Iterative Bioinformatics Optimization and Understanding</h3>
            <p className="proj-desc">bioRxiv 2026.02.26.707870</p>
          </div>
          <div className="proj-item">
            <h3 className="proj-title">PantheonOS: A Distributed Operating System for Autonomous Multi-Robot Coordination</h3>
            <p className="proj-desc">AI/Robotics Research</p>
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
