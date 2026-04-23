import React, { useState } from 'react';
import axios from 'axios';
import { Book, Search } from 'lucide-react';
import InternalHeader from './InternalHeader';

const Glossary = ({ setView }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [result, setResult] = useState(null);
    const [lang, setLang] = useState('Hindi'); // Keep default as 'Hindi' to match backend expectations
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
        <div className="container py-5">
            {/* STABLE HEADER - Using the shared component */}
            <InternalHeader 
                title="Smart Academic Glossary" 
                icon={<Book size={30} />} 
                setView={setView} 
            />

            <div className="row justify-content-center">
                <div className="col-lg-8">
                    {/* Search Card */}
                    <div className="card border-0 shadow-sm rounded-4 p-4 mb-4">
                        <div className="row g-2">
                            <div className="col-md-7">
                                <div className="input-group">
                                    <span className="input-group-text bg-white border-end-0 rounded-start-pill ps-3">
                                        <Search size={18} className="text-muted" />
                                    </span>
                                    <input 
                                        type="text"
                                        className="form-control border-start-0 rounded-end-pill py-2"
                                        placeholder="Search term (e.g. CPU, Osmosis)..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="col-md-3">
                                <select 
                                    className="form-select rounded-pill py-2 fw-bold"
                                    value={lang}
                                    onChange={(e) => setLang(e.target.value)}
                                >
                                    <option value="Hindi">Hindi</option>
                                    <option value="Kannada">Kannada</option>
                                    <option value="Tamil">Tamil</option>
                                    <option value="Telugu">Telugu</option>
                                </select>
                            </div>
                            <div className="col-md-2">
                                <button 
                                    onClick={handleSearch}
                                    disabled={loading}
                                    className="btn btn-primary w-100 rounded-pill py-2 fw-bold"
                                >
                                    {loading ? "..." : "Find"}
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Result Display */}
                    {result && (
                        <div className="card border-0 shadow rounded-4 overflow-hidden animate-fade-in">
                            <div className="card-header bg-primary text-white py-3 px-4">
                                <h2 className="h4 mb-0 fw-bold">{result.term}</h2>
                            </div>
                            <div className="card-body p-4">
                                <div className="mb-4">
                                    <span className="badge bg-light text-muted mb-2 text-uppercase letter-spacing-1">English Definition</span>
                                    <p className="text-dark fs-5 leading-relaxed">{result.definition}</p>
                                </div>
                                <hr className="text-muted opacity-25" />
                                <div className="mt-4">
                                    <span className="badge bg-primary-subtle text-primary mb-2 text-uppercase letter-spacing-1">
                                        Regional Translation ({result.language})
                                    </span>
                                    <p className="display-6 text-dark font-medium">{result.translation}</p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Glossary;