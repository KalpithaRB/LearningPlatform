import React, { useState } from 'react';
import axios from 'axios';

const Glossary = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [result, setResult] = useState(null);
    const [lang, setLang] = useState('hi');
    const [loading, setLoading] = useState(false);

    const handleSearch = async () => {
        if (!searchTerm) return;
        setLoading(true);
        try {
            const res = await axios.post('http://localhost:5000/api/glossary', {
                term: searchTerm,
                language: lang
            });
            setResult(res.data);
        } catch (err) {
            alert("Error fetching glossary term. Check console.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-10 max-w-2xl mx-auto">
            <h1 className="text-3xl font-bold mb-6 text-indigo-800">Smart Academic Glossary</h1>
            
            <div className="flex gap-4 mb-6">
                <input 
                    type="text"
                    className="flex-1 border-2 border-indigo-200 p-3 rounded-lg focus:border-indigo-500 outline-none"
                    placeholder="Search term (e.g. Photosynthesis, CPU, Osmosis)..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <select 
                    className="border-2 border-indigo-200 p-2 rounded-lg"
                    value={lang}
                    onChange={(e) => setLang(e.target.value)}
                >
                    <option value="Hindi">Hindi</option>
                    <option value="Kannada">Kannada</option>
                    <option value="Tamil">Tamil</option>
                    <option value="Telugu">Telugu</option>
                </select>
                <button 
                    onClick={handleSearch}
                    disabled={loading}
                    className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 disabled:bg-gray-400"
                >
                    {loading ? "Finding..." : "Search"}
                </button>
            </div>

            {result && (
                <div className="bg-white border-2 border-indigo-100 rounded-xl shadow-lg p-6 animate-fade-in">
                    <h2 className="text-2xl font-bold text-indigo-900 mb-2">{result.term}</h2>
                    <div className="space-y-4">
                        <div>
                            <span className="text-xs font-bold text-gray-400 uppercase">English Definition</span>
                            <p className="text-gray-700">{result.definition}</p>
                        </div>
                        <div className="pt-4 border-t border-gray-100">
                            <span className="text-xs font-bold text-indigo-400 uppercase">Regional Translation ({result.language})</span>
                            <p className="text-xl text-gray-900 font-medium">{result.translation}</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Glossary;
