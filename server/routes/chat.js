const express = require('express');
const router = express.Router();
// NEW: Import the Google SDK
const { GoogleGenerativeAI, HarmCategory, HarmBlockThreshold } = require('@google/generative-ai');

// NEW: Get the API key from .env
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
if (!GEMINI_API_KEY) {
  console.error('GEMINI_API_KEY is not configured in .env file');
  throw new Error('GEMINI_API_KEY is not configured');
}

// NEW: Initialize the Google SDK
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
const model = genAI.getGenerativeModel({
  model: 'models/gemini-2.5-flash',
  // NEW: This is the modern way to set a system prompt
  // This uses your exact original system prompt
  systemInstruction: 'You are an eco-friendly assistant specializing in waste management. Provide concise, accurate advice on waste disposal, focusing on dry/wet segregation for sustainable cities (SDG 11). Include a fun fact if applicable. Example: "Plastic bottles are dry waste; rinse and recycle. Fun fact: Recycling one bottle saves enough energy to power a bulb for 6 hours!"',
});

// NEW: Define safety settings (recommended)
const safetySettings = [
  { category: HarmCategory.HARM_CATEGORY_HARASSMENT, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE },
  { category: HarmCategory.HARM_CATEGORY_HATE_SPEECH, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE },
  { category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE },
  { category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE },
];

// NEW: Define generation config (replaces max_tokens, temperature)
const generationConfig = {
  maxOutputTokens: 150,
  temperature: 0.7,
};

// POST /api/chat - Proxy to Gemini API
router.post('/', async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const timestamp = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
    console.log(`[${timestamp}] Received message:`, message);

    const chat = model.startChat({
      history: [], // No previous history
      safetySettings,
      generationConfig,
    });

    const result = await chat.sendMessage(message);
    const response = result.response;

    // --- START UPDATED CODE ---

    // Log the real reason the chat finished (e.g., "STOP", "SAFETY")
    const finishReason = response.candidates?.[0]?.finishReason;
    console.log(`[${timestamp}] API Finish Reason:`, finishReason || 'N/A');

    // Also log any safety feedback
    if (response.promptFeedback) {
      console.log(`[${timestamp}] API Prompt Feedback:`, JSON.stringify(response.promptFeedback, null, 2));
    }

    const reply = response.text();
    console.log(`[${timestamp}] API Response:`, reply);

    // If the reply is empty, it was likely blocked
    // This turns a "silent fail" into a "real error"
    if (!reply.trim() && (finishReason === 'SAFETY' || finishReason === 'RECITATION' || !response.candidates || response.candidates.length === 0)) {
      console.warn(`[${timestamp}] Response was empty or blocked (Finish Reason: ${finishReason}).`);
      
      // This will trigger the .catch() block in your React app
      return res.status(500).json({ error: 'My safety filters blocked that response. Please rephrase.' });
    }
    
    // --- END UPDATED CODE ---

    res.json({ reply });

  } catch (error) {
    const timestamp = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
    console.error(`[${timestamp}] Chat error:`, error.message);

    // This catch block handles network errors or if chat.sendMessage itself throws
    let errorMsg = 'Chatbot unavailable. Please try again later.';
    if (error.response && error.response.promptFeedback && error.response.promptFeedback.blockReason) {
      errorMsg = 'My safety filters blocked that request. Please rephrase.';
      console.warn(`[${timestamp}] Safety Block:`, error.response.promptFeedback.blockReason);
    }

    res.status(500).json({ error: errorMsg });
  }
});

module.exports = router;