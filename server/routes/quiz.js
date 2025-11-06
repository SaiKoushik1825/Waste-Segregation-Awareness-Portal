const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

// Path to quiz data
const quizDataPath = path.join(__dirname, '../data/questions.json');

// GET /api/quiz – Get 10 random questions
router.get('/', (req, res) => {
  try {
    const data = fs.readFileSync(quizDataPath, 'utf-8');
    const questions = JSON.parse(data);

    if (questions.length < 10) {
      return res.status(500).json({ message: 'Not enough questions in JSON' });
    }

    // Shuffle and select 10 random questions
    const shuffled = questions.sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, 10);

    console.log(`Selected 10 random questions from ${questions.length} total`);
    res.json(selected);
  } catch (error) {
    console.error('❌ Error loading quiz data:', error);
    res.status(500).json({ message: 'Error loading quiz data' });
  }
});

// POST /api/quiz – Save score (optional)
router.post('/', async (req, res) => {
  try {
    const { score, answers } = req.body;
    console.log('Received quiz submission:', { score, answers });
    // Optional: Save to Firestore
    // const docRef = await db.collection('quizResults').add({ score, answers, timestamp: new Date() });
    res.status(201).json({ message: 'Score saved' });
  } catch (error) {
    console.error('Quiz save error:', error);
    res.status(500).json({ message: 'Failed to save score' });
  }
});

module.exports = router;