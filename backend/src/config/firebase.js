const admin = require('firebase-admin');

// Note: To use this in production, set the GOOGLE_APPLICATION_CREDENTIALS 
// environment variable to the path of your Firebase service account key JSON file,
// or provide the individual project_id, client_email, and private_key variables.

let db;

try {
  if (process.env.FIREBASE_SERVICE_ACCOUNT) {
    const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
    if (serviceAccount.private_key) {
      serviceAccount.private_key = serviceAccount.private_key.replace(/\\n/g, '\n');
    }
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount)
    });
  } else {
    // Default initialization (assumes GOOGLE_APPLICATION_CREDENTIALS is set)
    admin.initializeApp();
  }
  db = admin.firestore();
  console.log('Firebase Admin initialized successfully');
} catch (error) {
  console.log('Firebase Admin initialization error (or already initialized or missing credentials):', error.message);
  // Optional: you can fall back to returning null or re-throwing the error
}

module.exports = { admin, db };
