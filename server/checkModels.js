const axios = require('axios');
require('dotenv').config(); // To load GEMINI_API_KEY from .env

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

if (!GEMINI_API_KEY) {
  console.error('❌ Could not find GEMINI_API_KEY in .env file');
  process.exit(1);
}

// This URL directly asks the API for a list of models
const url = `https://generativelanguage.googleapis.com/v1/models?key=${GEMINI_API_KEY}`;
// Note: We use 'v1' here, which is the stable version.

async function listModels() {
  try {
    console.log('Fetching available models for your API key...');
    
    const response = await axios.get(url);
    const models = response.data.models;
    
    console.log('✅ Success! Here are your available models:\n');
    
    let foundGenerativeModels = false;
    
    for (const model of models) {
      // We only care about models that can be used for chatting
      if (model.supportedGenerationMethods.includes('generateContent')) {
        foundGenerativeModels = true;
        console.log('---');
        console.log(`Model Name: ${model.name}`);
        console.log(`Display Name: ${model.displayName}`);
        console.log('---');
      }
    }

    if (!foundGenerativeModels) {
      console.log('⚠️ No generative models (for chatting) were found for your API key.');
    }
    
    console.log('\nFind the model you want to use and use its "Model Name" (e.g., "models/gemini-pro") in your chat.js file.');

  } catch (error) {
    console.error('💥 Error fetching models:');
    if (error.response) {
      // Log the specific error from the API
      console.error(`Status: ${error.response.status}`);
      console.error('Data:', JSON.stringify(error.response.data, null, 2));
    } else {
      console.error(error.message);
    }
  }
}

listModels();