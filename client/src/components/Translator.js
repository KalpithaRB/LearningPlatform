import React, { useState } from 'react';
import axios from 'axios';

const Translator = () => {
    const [text, setText] = useState('');
  const [targetLang, setTargetLang] = useState('Hindi'); // Default language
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
    <div style={{ padding: '40px', fontFamily: 'sans-serif', maxWidth: '600px', margin: '0 auto' }}>
      <h1 style={{ textAlign: 'center' }}>Engineering Translator ⚙️</h1>
      
      <div style={{ marginBottom: '15px' }}>
        <label><b>Select Target Language: </b></label>
        <select 
          value={targetLang} 
          onChange={(e) => setTargetLang(e.target.value)}
          style={{ padding: '5px', borderRadius: '5px', marginLeft: '10px' }}
        >
          {languages.map(lang => <option key={lang} value={lang}>{lang}</option>)}
        </select>
      </div>

      <textarea 
        rows="6" 
        style={{ width: '100%', padding: '10px', fontSize: '16px', borderRadius: '8px', border: '1px solid #ccc' }}
        placeholder="Enter technical text (English or Local Language)..."
        onChange={(e) => setText(e.target.value)}
      />

      <button 
        onClick={handleTranslate} 
        disabled={loading}
        style={{ 
          width: '100%', marginTop: '10px', padding: '12px', 
          backgroundColor: '#007bff', color: 'white', border: 'none', 
          borderRadius: '8px', cursor: 'pointer', fontSize: '16px' 
        }}
      >
        {loading ? 'Translating Technical Specs...' : `Translate to ${targetLang}`}
      </button>

      {result && (
        <div style={{ marginTop: '20px', background: '#e9ecef', padding: '20px', borderRadius: '8px', borderLeft: '5px solid #007bff' }}>
          <h3 style={{ marginTop: 0 }}>Result for Engineering Student:</h3>
          <p style={{ whiteSpace: 'pre-wrap', lineHeight: '1.6' }}>{result}</p>
        </div>
      )}
    </div>
  );
};

export default Translator;