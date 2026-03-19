const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const { GoogleGenerativeAI } = require("@google/generative-ai");

// Re-using the existing Model (or defining it if not already)
const Glossary = mongoose.models.Glossary || mongoose.model('Glossary', new mongoose.Schema({
    term: { type: String, required: true },
    definition: { type: String, required: true },
    translation: { type: String, required: true },
    language: { type: String, required: true }
}));

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

router.post('/', async (req, res) => {
    const { term, language } = req.body;
    try {
        // 1. Check DB first
        const entry = await Glossary.findOne({ 
            term: { $regex: new RegExp(`^${term.trim()}$`, 'i') }, 
            language: { $regex: new RegExp(`^${language.trim()}$`, 'i') }
        });

        if (entry) return res.json(entry);

        // 2. If not in DB, Ask Gemini
        const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });
        const prompt = `Define the academic engineering term "${term}" in one simple sentence. 
        Then translate that definition into ${language}. 
        Format as JSON: {"definition": "...", "translation": "..."}`;

        const result = await model.generateContent(prompt);
        const textResponse = result.response.text();
        const cleanJson = textResponse.replace(/```json|```/g, "");
        const parsed = JSON.parse(cleanJson);

        // 3. Save new result to DB
        const newEntry = new Glossary({
            term: term.trim(),
            definition: parsed.definition,
            translation: parsed.translation,
            language: language
        });

        await newEntry.save();
        res.json(newEntry);
    } catch (error) {
        console.error("Glossary Error:", error);
        res.status(500).json({ error: "Glossary failed" });
    }
});

module.exports = router;