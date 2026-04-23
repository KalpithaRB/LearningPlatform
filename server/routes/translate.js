const express = require('express');
const router = express.Router(); // This is the 'plug'
const { GoogleGenerativeAI } = require("@google/generative-ai");
require('dotenv').config();

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });

// We use router.post instead of app.post
// The path becomes '/' because the main server will define the '/api/translate' part
router.post('/', async (req, res) => {
    const { text, targetLang } = req.body;

    if (!text) {
        return res.status(400).json({ error: "No text provided" });
    }

    try {
        const systemPrompt = `You are a technical translation expert for engineering students. 
Translate the provided text into ${targetLang}. 
RULES:
1. If the input is in a local language (like Kannada/Hindi/etc.) and the target is English, provide the standard technical English term.
2. If the target is a local language, use the technical term used in engineering colleges (English term in brackets).
3. Use precise terminology (e.g., 'Moment of Inertia').
4. If there are mathematical formulas, keep them in LaTeX format.
5. Provide ONLY the translation.`;

        const fullPrompt = `${systemPrompt}\n\nText to translate: "${text}"`;

        const result = await model.generateContent(fullPrompt);
        const response = await result.response;
        const translatedText = response.text();

        res.json({ translatedText });

    } catch (error) {
        console.error("Translation Error:", error.message);
        res.status(500).json({ error: "Failed to translate." });
    }
});

// CRITICAL: Export the router so index.js can see it
module.exports = router;