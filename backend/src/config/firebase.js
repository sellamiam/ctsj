const fs = require("fs");
const path = require("path");
const { initializeApp, cert, getApps } = require("firebase-admin/app");
const { getFirestore } = require("firebase-admin/firestore");

let app;
let db;
let isMock = false;

// In-memory mock store for local development/testing without live cloud credentials
const mockStore = new Map();

const localKeyPath = path.resolve(__dirname, "service-account.json");
const rootKeyPath = path.resolve(__dirname, "../../service-account.json");

function getMockDb() {
  return {
    collection: (colName) => ({
      doc: (docId) => ({
        get: async () => {
          const key = `${colName}/${docId}`;
          const data = mockStore.get(key);
          return {
            exists: !!data,
            data: () => data || null,
          };
        },
        set: async (payload, options = {}) => {
          const key = `${colName}/${docId}`;
          let merged = payload;
          if (options.merge && mockStore.has(key)) {
            merged = { ...mockStore.get(key), ...payload };
          }
          mockStore.set(key, merged);
          return { writeTime: new Date().toISOString() };
        },
      }),
    }),
  };
}

try {
  if (getApps().length > 0) {
    app = getApps()[0];
    db = getFirestore(app);
  } else if (fs.existsSync(localKeyPath)) {
    const serviceAccount = require(localKeyPath);
    app = initializeApp({ credential: cert(serviceAccount) });
    db = getFirestore(app);
  } else if (fs.existsSync(rootKeyPath)) {
    const serviceAccount = require(rootKeyPath);
    app = initializeApp({ credential: cert(serviceAccount) });
    db = getFirestore(app);
  } else if (process.env.FIREBASE_SERVICE_ACCOUNT_JSON) {
    const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON);
    app = initializeApp({ credential: cert(serviceAccount) });
    db = getFirestore(app);
  } else if (process.env.GOOGLE_APPLICATION_CREDENTIALS) {
    app = initializeApp();
    db = getFirestore(app);
  } else {
    // Fallback to local dev mock store so testing can proceed immediately
    console.log("ℹ️ No Firestore credentials found. Using local in-memory store for instant testing.");
    isMock = true;
    db = getMockDb();
  }
} catch (err) {
  console.warn("⚠️ Firebase init warning, falling back to local store:", err.message);
  isMock = true;
  db = getMockDb();
}

module.exports = {
  app,
  db,
  isMock,
};
