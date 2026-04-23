import React, { useRef } from 'react';
import Translator from './Translator';
import { useNavigate } from 'react-router-dom';

const LandingPage = ({ setView, lang, setLang, t, languages }) => { // added languages here
  const toolsRef = useRef(null);
  const navigate = useNavigate();

  // Smooth scroll function
  const scrollToTools = () => {
    toolsRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const toolCards = [
  {
    title: "AI Translator",
    desc: "Convert complex engineering lectures into your mother tongue.",
    icon: "🤖",
    target: 'translator', // Changed 'path' to 'target' to match the state names
    route: "/translator" // This is the default route we set in App.js
  },
  {
    title: "Smart Glossary",
    desc: "Instant technical definitions with local language support.",
    icon: "📖",
    target: 'glossary',
    route: "/glossary"
  },
  {
    title: "Quiz Forum",
    desc: "Test your knowledge and discuss with fellow students.",
    icon: "📝",
    target: 'quiz',
    route: "/quiz"
  },
  {
    title: "Interactive Simulation",
    desc: "Visualize algorithms and data structures in action.",
    icon: "🚀",
    target: 'simulation',
    route: "/simulation"
  }
];

  return (
    <div className="bg-light min-vh-100">
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm sticky-top p-3">
        <div className="container">
          <a className="navbar-brand fw-bold fs-3 italic" href="#">BhashaSetu</a>
          <div className="d-flex align-items-center gap-3">
            {/* <select 
              className="form-select form-select-sm" 
              value={lang} 
              onChange={(e) => setLang(e.target.value)}
              style={{ width: 'auto' }}
            >
              <option value="en">English</option>
              <option value="kn">ಕನ್ನಡ</option>
              <option value="hi">हिन्दी</option>
            </select> */}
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
                  onClick={() => {
                    setView(tool.target); // 1. Updates the state to 'dashboard' mode
                    navigate(tool.route); // 2. Specifically points the router to the right component
                  }}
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
      {/* Redesigned Learning Roadmap Section */}
      <section className="py-5 bg-white">
        <div className="container py-5">
          <div className="text-center mb-5">
            <h2 className="display-5 fw-bold text-dark">Master Concepts in 4 Steps</h2>
            <p className="text-secondary">From "I don't get it" to "I can explain this" in your mother tongue.</p>
            <div className="mx-auto bg-primary rounded-pill" style={{ width: '60px', height: '4px' }}></div>
          </div>

          <div className="row g-0 justify-content-center position-relative">
            {/* The Connecting Line (Desktop Only) */}
            <div className="position-absolute top-50 start-0 end-0 translate-middle-y d-none d-lg-block" 
                 style={{ height: '2px', borderTop: '2px dashed #dee2e6', zIndex: 0 }}>
            </div>

            {[
              { 
                step: "01", 
                icon: "🌍", 
                color: "bg-primary",
                title: "Choose Your Language",
                desc: "Switch between Kannada, Hindi, or English instantly to match your comfort level."
              },
              { 
                step: "02", 
                icon: "📚", 
                color: "bg-success",
                title: "Translate Lectures",
                desc: "Paste complex English technical text and get a simplified explanation in your native tongue."
              },
              { 
                step: "03", 
                icon: "💡", 
                color: "bg-warning",
                title: "Visualize Logic",
                desc: "Watch how algorithms move with our interactive simulators. No more blind memorization."
              },
              { 
                step: "04", 
                icon: "🏆", 
                color: "bg-info",
                title: "Test & Discuss",
                desc: "Challenge yourself with quizzes and clear your doubts with peers in the discussion forum."
              }
            ].map((item, idx) => (
              <div key={idx} className="col-md-3 position-relative" style={{ zIndex: 1 }}>
                <div className="p-4 text-center">
                  {/* Step Circle with Hover Effect */}
                  <div className={`mx-auto ${item.color} text-white rounded-circle d-flex align-items-center justify-content-center shadow-lg mb-4`}
                       style={{ width: '85px', height: '85px', fontSize: '2.2rem', transition: 'all 0.3s ease' }}>
                    {item.icon}
                  </div>
                  
                  {/* Content */}
                  <div className="px-2">
                    <div className="badge bg-light text-primary border border-primary mb-2">Step {item.step}</div>
                    <h5 className="fw-bold mb-2">{item.title}</h5>
                    <p className="text-muted small leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;