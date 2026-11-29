const fs = require("fs");
const path = require("path");
const { initializeApp, cert, getApps } = require("firebase-admin/app");
const { getFirestore } = require("firebase-admin/firestore");

let app;

// 1. Try local service-account.json if present
const localKeyPath = path.resolve(__dirname, "service-account.json");
const rootKeyPath = path.resolve(__dirname, "../../service-account.json");

if (getApps().length > 0) {
  app = getApps()[0];
} else if (fs.existsSync(localKeyPath)) {
  const serviceAccount = require(localKeyPath);
  app = initializeApp({ credential: cert(serviceAccount) });
} else if (fs.existsSync(rootKeyPath)) {
  const serviceAccount = require(rootKeyPath);
  app = initializeApp({ credential: cert(serviceAccount) });
} else if (process.env.FIREBASE_SERVICE_ACCOUNT_JSON) {
  try {
    const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON);
    app = initializeApp({ credential: cert(serviceAccount) });
  } catch (err) {
    console.warn("⚠️ Failed to parse FIREBASE_SERVICE_ACCOUNT_JSON env var:", err.message);
    app = initializeApp();
  }
} else {
  // Use Google Application Default Credentials (e.g. Cloud Run, Cloud Functions, or gcloud auth)
  console.log("ℹ️ Initializing Firebase Admin with Application Default Credentials (ADC).");
  app = initializeApp();
}

const db = getFirestore(app);

module.exports = {
  app,
  db,
};
