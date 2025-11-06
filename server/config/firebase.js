const admin = require('firebase-admin');
const serviceAccount = require('../serviceAccountKey.json'); // Path to key

// Conditionally initialize only if not already initialized
if (admin.apps.length === 0) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
  console.log('Firebase Admin initialized successfully');
} else {
  console.log('Firebase Admin already initialized, reusing app');
}

module.exports = admin.firestore();