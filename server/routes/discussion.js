const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

const Discussion = mongoose.models.Discussion || mongoose.model('Discussion', new mongoose.Schema({
    username: { type: String, required: true },
    topic: { type: String, required: true },
    message: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
}));

// GET all posts
router.get('/', async (req, res) => {
    try {
        const posts = await Discussion.find().sort({ createdAt: -1 });
        res.json(posts);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch posts" });
    }
});

// POST new discussion
router.post('/', async (req, res) => {
    const { username, topic, message } = req.body;
    try {
        const newPost = new Discussion({ username, topic, message });
        await newPost.save();
        res.json(newPost);
    } catch (err) {
        res.status(400).json({ error: "Failed to post" });
    }
});

module.exports = router;