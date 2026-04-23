import React, { useRef } from 'react';
import Translator from './Translator';

const LandingPage = ({ setView, lang, setLang, t, languages }) => { // added languages here
  const toolsRef = useRef(null);

  // Smooth scroll function
  const scrollToTools = () => {
    toolsRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const toolCards = [
  {
    title: "AI Translator",
    desc: "Convert complex engineering lectures into your mother tongue.",
    icon: "🤖",
    path: "/", // This is the default route we set in App.js
  },
  {
    title: "Smart Glossary",
    desc: "Instant technical definitions with local language support.",
    icon: "📖",
    path: "/glossary",
  },
  {
    title: "Quiz Forum",
    desc: "Test your knowledge and discuss with fellow students.",
    icon: "📝",
    path: "/quiz",
  },
  {
    title: "Interactive Simulation",
    desc: "Visualize algorithms and data structures in action.",
    icon: "🚀",
    path: "/simulation",
  }
];

  return (
    <div className="bg-light min-vh-100">
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm sticky-top p-3">
        <div className="container">
          <a className="navbar-brand fw-bold fs-3 italic" href="#">BhashaSetu</a>
          <div className="d-flex align-items-center gap-3">
            <select 
              className="form-select form-select-sm" 
              value={lang} 
              onChange={(e) => setLang(e.target.value)}
              style={{ width: 'auto' }}
            >
              <option value="en">English</option>
              <option value="kn">ಕನ್ನಡ</option>
              <option value="hi">हिन्दी</option>
            </select>
            <button onClick={scrollToTools} className="btn btn-light fw-bold px-4 rounded-pill">
              Explore Tools
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="py-5 bg-white border-bottom">
        <div className="container py-5 text-center">
          <span className="badge rounded-pill bg-primary-subtle text-primary mb-3 px-3 py-2">
            🇮🇳 Made for Indian Students
          </span>
          <h1 className="display-3 fw-bold text-dark mb-4">
            Learn Any Concept,<br/>In Your Language
          </h1>
          <p className="lead text-secondary mx-auto mb-5" style={{maxWidth: '700px'}}>
            Bridging the gap between English technical terms and regional languages for Bharat's future engineers.
          </p>
          <button onClick={scrollToTools} className="btn btn-primary btn-lg px-5 py-3 fw-bold rounded-4 shadow">
            Start Learning Free ↓
          </button>
        </div>
      </header>

      {/* Tools Section (Clickable Cards) */}
      <section ref={toolsRef} className="py-5 bg-light">
        <div className="container py-5">
          <h2 className="text-center fw-bold mb-5 fs-1">Our Learning Tools</h2>
          <div className="row g-4 justify-content-center">
            {toolCards.map((tool, index) => (
              <div key={index} className="col-md-4">
                <div 
                  className="card border-0 shadow-sm h-100 rounded-4 p-4 text-center hover-card"
                  style={{ cursor: 'pointer', transition: 'transform 0.3s' }}
                  onClick={() => setView(tool.target)}
                >
                  <div className="fs-1 mb-3">{tool.icon}</div>
                  <h3 className="fw-bold h4 mb-3">{tool.title}</h3>
                  <p className="text-muted mb-4">{tool.desc}</p>
                  <button className="btn btn-outline-primary rounded-pill w-100">Open Tool</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-5">
        <div className="container">
          <h2 className="text-center fw-bold mb-5">{t('section_how')}</h2>
          <div className="row g-4 text-center">
            <div className="col-md-3">
              <div className="p-4 bg-white rounded-4 shadow-sm h-100">
                <div className="fs-1 mb-3">🌍</div>
                <h5 className="fw-bold">{t('step1_title')}</h5>
                <p className="text-muted small">{t('step1_desc')}</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="p-4 bg-white rounded-4 shadow-sm h-100">
                <div className="fs-1 mb-3">📚</div>
                <h5 className="fw-bold">{t('step2_title')}</h5>
                <p className="text-muted small">{t('step2_desc')}</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="p-4 bg-white rounded-4 shadow-sm h-100">
                <div className="fs-1 mb-3">💡</div>
                <h5 className="fw-bold">{t('step3_title')}</h5>
                <p className="text-muted small">{t('step3_desc')}</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="p-4 bg-white rounded-4 shadow-sm h-100">
                <div className="fs-1 mb-3">🏆</div>
                <h5 className="fw-bold">{t('step4_title')}</h5>
                <p className="text-muted small">{t('step4_desc')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;