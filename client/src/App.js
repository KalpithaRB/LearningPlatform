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