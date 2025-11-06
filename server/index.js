const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const admin = require('firebase-admin');

// Load environment variables
dotenv.config();

// Validate required env vars
const requiredEnv = ['GEMINI_API_KEY', 'GOOGLE_APPLICATION_CREDENTIALS'];
const missingEnv = requiredEnv.filter((key) => !process.env[key]);
if (missingEnv.length > 0) {
  console.error('❌ Missing environment variables:', missingEnv);
  process.exit(1);
}

// Initialize Express app
const app = express();

// Middleware
app.use(cors({
  origin: 'http://localhost:3000',
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));
app.use(express.json());

// Firebase Admin initialization
if (admin.apps.length === 0) {
  const serviceAccount = require(process.env.GOOGLE_APPLICATION_CREDENTIALS);
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
  console.log('✅ Firebase initialized successfully');
} else {
  console.log('ℹ️ Firebase already initialized');
}

const db = admin.firestore();

// Safe route loader
const loadRoute = (path) => {
  try {
    return require(path);
  } catch (err) {
    console.error(`⚠️ Failed to load route ${path}:`, err.message);
    return express.Router();
  }
};

// Routes
app.use('/api/quiz', loadRoute('./routes/quiz'));
app.use('/api/feedback', loadRoute('./routes/feedback'));
app.use('/api/chat', loadRoute('./routes/chat')); // AI chatbot route

// Root test route
app.get('/', (req, res) => {
  res.json({
    message: '🌍 WasteWise Backend API is running!',
    xaiKeyFound: !!process.env.XAI_API_KEY,
    port: process.env.PORT || 5000,
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('💥 Global error:', err.stack);
  res.status(500).json({ error: 'Internal server error. Check server logs.' });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT} (IST: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })})`);
});
