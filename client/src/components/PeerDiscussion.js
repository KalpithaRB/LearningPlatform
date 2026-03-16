import React, { useState, useEffect } from 'react';
import axios from 'axios';

const PeerDiscussion = () => {
    const [posts, setPosts] = useState([]);
    const [formData, setFormData] = useState({ username: '', topic: '', message: '' });
    const [loading, setLoading] = useState(false);

    // 1. Fetch all posts when the page loads
    const fetchPosts = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/discussions');
            setPosts(res.data);
        } catch (err) {
            console.error("Error fetching posts:", err);
        }
    };

    useEffect(() => {
        fetchPosts();
    }, []);

    // 2. Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await axios.post('http://localhost:5000/api/discussions', formData);
            setFormData({ username: '', topic: '', message: '' }); // Clear form
            fetchPosts(); // Refresh the list
        } catch (err) {
            alert("Failed to post message.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto p-6 bg-gray-50 min-h-screen">
            <h1 className="text-4xl font-extrabold text-indigo-900 mb-8 text-center">Peer Discussion Forum</h1>

            {/* POST FORM */}
            <div className="bg-white p-6 rounded-xl shadow-lg mb-10 border border-indigo-100">
                <h2 className="text-xl font-semibold mb-4 text-indigo-700">Start a Discussion</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input 
                            required
                            placeholder="Your Name" 
                            className="p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                            value={formData.username}
                            onChange={(e) => setFormData({...formData, username: e.target.value})}
                        />
                        <input 
                            required
                            placeholder="Topic (e.g., Exam Help, Coding Doubt)" 
                            className="p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                            value={formData.topic}
                            onChange={(e) => setFormData({...formData, topic: e.target.value})}
                        />
                    </div>
                    <textarea 
                        required
                        placeholder="What's on your mind?" 
                        rows="4"
                        className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                    />
                    <button 
                        type="submit" 
                        disabled={loading}
                        className="w-full bg-indigo-600 text-white font-bold py-3 rounded-lg hover:bg-indigo-700 transition duration-200 disabled:bg-gray-400"
                    >
                        {loading ? "Posting..." : "Post to Forum"}
                    </button>
                </form>
            </div>

            {/* DISCUSSION FEED */}
            <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-800 border-b-2 border-indigo-200 pb-2">Latest Discussions</h2>
                {posts.length === 0 ? (
                    <p className="text-center text-gray-500 mt-10">No discussions yet. Be the first to ask a question!</p>
                ) : (
                    posts.map((post) => (
                        <div key={post._id} className="bg-white p-6 rounded-xl shadow-md border-l-8 border-indigo-500 hover:shadow-xl transition-shadow">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="text-xl font-bold text-indigo-900">{post.topic}</h3>
                                <span className="text-xs text-gray-400 font-mono">
                                    {new Date(post.createdAt).toLocaleDateString()}
                                </span>
                            </div>
                            <p className="text-gray-700 mb-4 italic">"{post.message}"</p>
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-bold text-xs">
                                    {post.username[0].toUpperCase()}
                                </div>
                                <span className="text-sm font-semibold text-gray-600">Posted by {post.username}</span>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default PeerDiscussion;