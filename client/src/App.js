import React ,{ useState } from 'react';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// 1. IMPORTING COMPONENTS
import Translator from './components/Translator'; 
import Glossary from './components/Glossary';
import PeerDiscussion from './components/PeerDiscussion';
import LandingPage from './components/LandingPage';
import QuizForum from './components/QuizForum'; 
import Visualizer from './components/Visualizer';

// IMPORT TRANSLATIONS - If this fails, we have a backup below
import RAW_TRANSLATIONS from './components/translations';

const LANGUAGES = [
  { code: "kn", label: "ಕನ್ನಡ", flag: "🇮🇳", name: "Kannada" },
  { code: "hi", label: "हिन्दी", flag: "🇮🇳", name: "Hindi" },
  { code: "en", label: "English", flag: "🌐", name: "English" },
];

function App() {
  const [view, setView] = useState('landing'); 
  const [lang, setLang] = useState('en');

  // SAFETY GUARD: Use imported translations OR an empty object if it fails
  const TRANSLATIONS = RAW_TRANSLATIONS || { en: {} };

  const t = (key) => {
    try {
      return (TRANSLATIONS[lang] || TRANSLATIONS["en"])[key] || key;
    } catch (e) {
      return key; // If translation logic fails, just show the key name
    }
  };

  return (
    <Router>
      <div className="flex min-h-screen bg-gray-100">
        
        {/* If view is landing, show LandingPage, otherwise show Routes */}
        {view === 'landing' ? (
          <LandingPage 
            setView={setView} 
            lang={lang} 
            setLang={setLang} 
            t={t} 
            languages={LANGUAGES} 
          />
        ) : (
          <div className="flex flex-col w-full h-screen bg-white">
            <main className="flex-1 overflow-y-auto">
              <Routes>
                <Route path="/" element={<Translator setView={setView} />} /> 
                <Route path="/translator" element={<Translator setView={setView} />} />
                <Route path="/glossary" element={<Glossary setView={setView} />} />
                <Route path="/forum" element={<PeerDiscussion setView={setView} />} />
                <Route path="/quiz" element={<QuizForum setView={setView} />} />
                <Route path="/simulation" element={<Visualizer setView={setView} />} />
              </Routes>
            </main>

            {/* Floating Home Button */}
            <button 
              onClick={() => {
                setView('landing');
                window.history.pushState({}, '', '/');
              }} 
              className="btn btn-dark shadow-lg"
              style={{ position: 'fixed', bottom: '20px', right: '20px', borderRadius: '50px', zIndex: 9999 }}
            >
              🏠 Home
            </button>
          </div>
        )}
      </div>
    </Router>
  );
}

export default App;