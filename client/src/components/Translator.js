import React, { useState } from 'react';
import axios from 'axios';

const Translator = () => {
    const [text, setText] = useState('');
    const [translated, setTranslated] = useState('');
    const [lang, setLang] = useState('hi');
    const [loading, setLoading] = useState(false); // Added this to track the API call

    const handleTranslate = async () => {
        if (!text) return alert("Please enter some text!");
        
        setLoading(true); // Start loading
        try {
            const res = await axios.post('http://localhost:5000/api/translate', {
                text,
                targetLang: lang
            });
            setTranslated(res.data.translatedText);
        } catch (err) {
            console.error(err);
            alert("Translation failed. Check the server terminal!");
        } finally {
            setLoading(false); // Stop loading regardless of success or failure
        }
    };

    return (
        <div className="p-10 space-y-4">
            <h1 className="text-3xl font-bold text-blue-900">AI Academic Translator</h1>
            
            <div className="flex flex-col gap-2">
                <label className="font-semibold text-gray-700">Select Target Language:</label>
                <select 
                    className="border p-2 rounded w-48 shadow-sm"
                    onChange={(e) => setLang(e.target.value)}
                    value={lang}
                >
                    <option value="hi">Hindi</option>
                    <option value="kn">Kannada</option>
                    <option value="ta">Tamil</option>
                    <option value="te">Telugu</option>
                </select>
            </div>

            <textarea 
                className="border p-4 w-full h-40 rounded shadow-md focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="Enter technical text (e.g., 'The laws of thermodynamics...')"
                value={text}
                onChange={(e) => setText(e.target.value)}
            />

            <button 
                onClick={handleTranslate} 
                disabled={loading}
                className={`px-6 py-2 rounded font-bold text-white transition-all ${
                    loading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700 shadow-lg"
                }`}
            >
                {loading ? "Translating..." : "Translate Now"}
            </button>

            {translated && (
                <div className="mt-6 p-6 bg-white border-l-8 border-blue-900 shadow-xl rounded-r-lg">
                    <h3 className="font-bold text-blue-900 mb-2 uppercase text-sm tracking-widest">Translation:</h3>
                    <p className="text-xl text-gray-800 leading-relaxed">{translated}</p>
                </div>
            )}
        </div>
    );
};

export default Translator;