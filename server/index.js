require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { GoogleGenerativeAI } = require("@google/generative-ai");
// import { GoogleGenAI } from "@google/genai";

const translateRouter = require('./routes/translate');
const glossaryRouter = require('./routes/glossary');
const discussionRouter = require('./routes/discussion');

const app = express();
app.use(cors());
app.use(express.json());


const mongoose = require('mongoose');

// 1. Database Connection
const uri = process.env.atlas_url;

if (!uri) {
    console.error("❌ ERROR: atlas_url is undefined. Check your .env file!");
    process.exit(1);
}

mongoose.connect(uri, { dbName: 'LearningPlatform' })
.then(() => console.log("✅ MongoDB Connected Successfully to LearningPlatform!"))
.catch(err => console.error("❌ CONNECTION FAILED:", err.message));

app.use('/api/translate', translateRouter);
app.use('/api/glossary', glossaryRouter);
app.use('/api/discussions', discussionRouter);

// // 2. Glossary Schema
// const glossarySchema = new mongoose.Schema({
//     term: { type: String, required: true },
//     definition: { type: String, required: true },
//     translation: { type: String, required: true },
//     language: { type: String, required: true }
// });
// const Glossary = mongoose.model('Glossary', glossarySchema);

// const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// app.post('/api/translate', async (req, res) => {
//     const { text, targetLang } = req.body;

//     try {
//         const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
        
//         const prompt = `You are an academic translator for Indian college students. 
//         Translate this technical text into ${targetLang}. 
//         Keep technical terms accurate. 
//         Text: "${text}"`;

//         const result = await model.generateContent(prompt);
//         const response = result.response;
//         const translatedText = response.text();

//         res.json({ translatedText });
//     } catch (error) {
//         console.error("Gemini Error:", error);
        
//        // If it fails again, we send a clear message to the frontend
//        res.status(500).json({ 
//         error: "Model connection issue", 
//         message: error.message 
//     });
//     }
// });


// Smart Glossary Route (New!)
// app.post('/api/glossary', async (req, res) => {
//     const { term, language } = req.body;
//     try {
//         // First check if we already saved this word
//         const existing = await Glossary.findOne({ 
//             term: { $regex: new RegExp(`^${term.trim()}$`, 'i') }, 
//             language: { $regex: new RegExp(`^${language.trim()}$`, 'i') }
//         });
//         if (existing) {
//             console.log("🎯 Found in Database!");
//             return res.json(existing);
//         }
//         console.log("🤖 Not in DB. Asking Gemini...");


//         // If not, ask Gemini to define it
//         const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
//         const prompt = `Define the academic term "${term}" in one simple sentence. 
//         Then translate that definition into ${language}. 
//         Format as JSON: {"definition": "...", "translation": "..."}`;

//         const result = await model.generateContent(prompt);
//         const cleanJson = result.response.text().replace(/```json|```/g, "");
//         const parsed = JSON.parse(cleanJson);

//         const newEntry = new Glossary({
//             term: term.trim(),
//             definition: parsed.definition,
//             translation: parsed.translation,
//             language: language
//         });

//         await newEntry.save();
//         res.json(newEntry);
//     } catch (error) {
//         console.error("Glossary Error:", error);
//         res.status(500).json({ error: "Glossary failed" });
//     }
// });



// app.post('/api/glossary', async (req, res) => {
//     const { term, language } = req.body;
//     console.log(`🔎 Searching for: ${term} in ${language}`);

//     try {
//         // We use .trim() and Case-Insensitive regex just like the test script
//         const entry = await Glossary.findOne({ 
//             term: { $regex: new RegExp(`^${term.trim()}$`, 'i') }, 
//             language: { $regex: new RegExp(`^${language.trim()}$`, 'i') }
//         });

//         if (entry) {
//             console.log("🎯 Match found in MongoDB!");
//             res.json(entry);
//         } else {
//             console.log("❌ No match in DB.");
//             // For now, we return 404. Later we can add Gemini back here!
//             res.status(404).json({ error: "Term not found in our database." });
//         }
//     } catch (error) {
//         console.error("⚠️ Server Error:", error);
//         res.status(500).json({ error: "Database error" });
//     }
// });


// // index.js
// const discussionSchema = new mongoose.Schema({
//     username: { type: String, required: true },
//     topic: { type: String, required: true },
//     message: { type: String, required: true },
//     createdAt: { type: Date, default: Date.now }
// });

// const Discussion = mongoose.model('Discussion', discussionSchema);


// // 1. Get all discussions
// app.get('/api/discussions', async (req, res) => {
//     try {
//         const posts = await Discussion.find().sort({ createdAt: -1 }); // Newest first
//         res.json(posts);
//     } catch (err) {
//         res.status(500).json({ error: "Failed to fetch posts" });
//     }
// });

// // 2. Post a new discussion
// app.post('/api/discussions', async (req, res) => {
//     const { username, topic, message } = req.body;
//     try {
//         const newPost = new Discussion({ username, topic, message });
//         await newPost.save();
//         res.json(newPost);
//     } catch (err) {
//         res.status(400).json({ error: "Failed to post" });
//     }
// });

app.listen(5000, () => console.log("Server running on port 5000 with Gemini! and mongodb ✨"));