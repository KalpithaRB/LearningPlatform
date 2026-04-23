import React, { useState } from 'react';
import axios from 'axios';
import { Languages, Send } from 'lucide-react';
import InternalHeader from './InternalHeader'; // Import the new header

const Translator = ({ setView }) => {
  const [text, setText] = useState('');
  const [targetLang, setTargetLang] = useState('Hindi');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const languages = ["Hindi", "Kannada", "Telugu", "Tamil", "English"];

  const handleTranslate = async () => {
    if (!text.trim()) return alert("Please enter some text");
    setLoading(true);
    try {
      const { data } = await axios.post('http://localhost:5000/api/translate', {
        text,
        targetLang
      });
      setResult(data.translatedText);
    } catch (err) {
      alert("Error translating. Check if your backend is running!");
    }
    setLoading(false);
  };

  return (
    <div className="container py-5">
      {/* STABLE HEADER */}
      <InternalHeader 
        title="AI Concept Translator" 
        icon={<Languages size={30} />} 
        setView={setView} 
      />

      <div className="row justify-content-center">
        <div className="col-lg-10">
          <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
            {/* Top Control Bar */}
            <div className="card-header bg-white py-3 border-bottom d-flex justify-content-between align-items-center">
              <span className="text-uppercase fw-bold text-muted small tracking-wider">English Input</span>
              <div className="d-flex align-items-center gap-2">
                <span className="small fw-bold text-muted">TARGET:</span>
                <select 
                  value={targetLang} 
                  onChange={(e) => setTargetLang(e.target.value)}
                  className="form-select form-select-sm fw-bold border-primary text-primary"
                  style={{ width: 'auto' }}
                >
                  {languages.map(lang => <option key={lang} value={lang}>{lang}</option>)}
                </select>
              </div>
            </div>

            <div className="card-body p-4">
              <textarea 
                rows="6" 
                className="form-control form-control-lg border-2 border-light rounded-4 p-4 shadow-none shadow-hover"
                placeholder="Paste technical notes, exam questions, or engineering concepts here..."
                onChange={(e) => setText(e.target.value)}
                style={{ resize: 'none', backgroundColor: '#fcfcfc' }}
              />

              <button 
                onClick={handleTranslate} 
                disabled={loading}
                className="btn btn-primary w-100 mt-4 py-3 fw-bold rounded-4 shadow-sm d-flex align-items-center justify-content-center gap-2"
              >
                {loading ? (
                  <div className="spinner-border spinner-border-sm text-light" role="status"></div>
                ) : (
                  <><Send size={18}/> Translate Concept</>
                )}
              </button>
            </div>

            {/* Translation Result Area */}
            {result && (
              <div className="card-footer p-4 bg-primary bg-opacity-10 border-0">
                <h3 className="h6 fw-bold text-primary mb-3 d-flex align-items-center gap-2">
                  <span className="badge rounded-pill bg-primary">✓</span> Technical Result
                </h3>
                <div className="bg-white p-4 rounded-4 border border-primary border-opacity-25 text-dark shadow-sm fs-5">
                  {result}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Translator;