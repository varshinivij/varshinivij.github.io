import { useEffect } from 'react';
import Header from './components/Header.jsx';
import About from './components/About.jsx';
import Experience from './components/Experience.jsx';
import Projects from './components/Projects.jsx';
import Publications from './components/Publications.jsx';
import Footer from './components/Footer.jsx';

function Education() {
  return (
    <section className="education-section reveal">
      <h2 className="section-title">Education</h2>
      <div className="edu-item">
        <span className="edu-school">University of California, Irvine</span>
        <span className="edu-degree">BS Computer Science</span>
        <span className="edu-date">2023 — 2027</span>
      </div>
    </section>
  );
}

export default function App() {
  // Scroll-triggered reveal animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Header />
      <main>
        <About />
        <Experience />
        <Projects />
        <Publications />
        <Education />
      </main>
      <Footer />
    </>
  );
}
