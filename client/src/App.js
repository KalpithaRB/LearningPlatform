import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Languages, Book, Layout, MessageCircle } from 'lucide-react';

// 1. IMPORTING YOUR ACTUAL COMPONENTS
import Translator from './components/Translator'; 
import Glossary from './components/Glossary';
import PeerDiscussion from './components/PeerDiscussion';

// 2. KEEP ONLY THE DASHBOARD PLACEHOLDER
const Dashboard = () => (
  <div className="p-10">
    <h1 className="text-4xl font-bold text-blue-900">Welcome to BhashaSetu</h1>
    <p className="mt-4 text-gray-600 italic">Bridging the gap between English technical terms and regional languages.</p>
  </div>
);

function App() {
  return (
    <Router>
      <div className="flex h-screen bg-gray-100">
        {/* SIDEBAR */}
        <aside className="w-64 bg-blue-900 text-white p-6 space-y-8 shadow-xl">
          <h2 className="text-3xl font-extrabold tracking-tighter text-blue-200 italic">BhashaSetu</h2>
          <nav className="flex flex-col space-y-6">
            <Link to="/" className="flex items-center gap-3 text-lg font-medium hover:text-blue-300 transition-colors">
              <Layout size={24}/> Dashboard
            </Link>
            <Link to="/translator" className="flex items-center gap-3 text-lg font-medium hover:text-blue-300 transition-colors">
              <Languages size={24}/> AI Translator
            </Link>
            <Link to="/glossary" className="flex items-center gap-3 text-lg font-medium hover:text-blue-300 transition-colors">
              <Book size={24}/> Smart Glossary
            </Link>
            <Link to="/forum" className="flex items-center gap-3 text-lg font-medium hover:text-blue-300 transition-colors">
              <MessageCircle size={24}/> Peer Discussion
            </Link>
          </nav>
        </aside>

        {/* MAIN CONTENT AREA */}
        <main className="flex-1 overflow-y-auto bg-white">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/translator" element={<Translator />} />
            <Route path="/glossary" element={<Glossary />} />
            <Route path="/forum" element={<PeerDiscussion />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;


// import React, { useState } from 'react';
// import axios from 'axios';

// function App() {
//   const [text, setText] = useState('');
//   const [targetLang, setTargetLang] = useState('Hindi'); // Default language
//   const [result, setResult] = useState('');
//   const [loading, setLoading] = useState(false);

//   const languages = ["Hindi", "Kannada", "Telugu", "Tamil", "English"];

//   const handleTranslate = async () => {
//     if (!text.trim()) return alert("Please enter some text");
//     setLoading(true);
//     try {
//       const { data } = await axios.post('http://localhost:5000/api/translate', {
//         text,
//         targetLang
//       });
//       setResult(data.translatedText);
//     } catch (err) {
//       alert("Error translating. Check if your backend is running!");
//     }
//     setLoading(false);
//   };

//   return (
//     <div style={{ padding: '40px', fontFamily: 'sans-serif', maxWidth: '600px', margin: '0 auto' }}>
//       <h1 style={{ textAlign: 'center' }}>Engineering Translator ⚙️</h1>
      
//       <div style={{ marginBottom: '15px' }}>
//         <label><b>Select Target Language: </b></label>
//         <select 
//           value={targetLang} 
//           onChange={(e) => setTargetLang(e.target.value)}
//           style={{ padding: '5px', borderRadius: '5px', marginLeft: '10px' }}
//         >
//           {languages.map(lang => <option key={lang} value={lang}>{lang}</option>)}
//         </select>
//       </div>

//       <textarea 
//         rows="6" 
//         style={{ width: '100%', padding: '10px', fontSize: '16px', borderRadius: '8px', border: '1px solid #ccc' }}
//         placeholder="Enter technical text (English or Local Language)..."
//         onChange={(e) => setText(e.target.value)}
//       />

//       <button 
//         onClick={handleTranslate} 
//         disabled={loading}
//         style={{ 
//           width: '100%', marginTop: '10px', padding: '12px', 
//           backgroundColor: '#007bff', color: 'white', border: 'none', 
//           borderRadius: '8px', cursor: 'pointer', fontSize: '16px' 
//         }}
//       >
//         {loading ? 'Translating Technical Specs...' : `Translate to ${targetLang}`}
//       </button>

//       {result && (
//         <div style={{ marginTop: '20px', background: '#e9ecef', padding: '20px', borderRadius: '8px', borderLeft: '5px solid #007bff' }}>
//           <h3 style={{ marginTop: 0 }}>Result for Engineering Student:</h3>
//           <p style={{ whiteSpace: 'pre-wrap', lineHeight: '1.6' }}>{result}</p>
//         </div>
//       )}
//     </div>
//   );
// }

// export default App;