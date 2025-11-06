const express = require('express');
const router = express.Router();
const admin = require('firebase-admin');
const db = require('../config/firebase');

// POST /api/feedback – Save feedback
router.post('/', async (req, res) => {
  try {
    const { name, email, message } = req.body;
    console.log('Received feedback:', { name, email, message });

    if (!name || !email || !message) {
      console.log('Validation failed: Missing fields');
      return res.status(400).json({ error: 'All fields required' });
    }

    // Basic validation
    if (name.length < 2) {
      return res.status(400).json({ error: 'Name must be at least 2 characters' });
    }
    if (!email.includes('@')) {
      return res.status(400).json({ error: 'Invalid email format' });
    }
    if (message.length < 10) {
      return res.status(400).json({ error: 'Message must be at least 10 characters' });
    }

    const docRef = await db.collection('feedback').add({
      name,
      email,
      message,
      timestamp: admin.firestore.FieldValue.serverTimestamp(),
    });

    console.log('Feedback saved with ID:', docRef.id);
    res.status(201).json({ message: 'Feedback saved' });
  } catch (error) {
    console.error('Feedback save error:', error.message);
    console.error('Full error:', error);
    res.status(500).json({ error: 'Failed to save feedback' });
  }
});

module.exports = router;