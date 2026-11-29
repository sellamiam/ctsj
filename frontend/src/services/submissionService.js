import { db } from "@/lib/firebase";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");

export async function createSubmission(data) {
  const normalizedEmail = (data.email || "").toLowerCase().trim();

  // 1. Try direct Firebase Client SDK (production web.app)
  try {
    const docRef = doc(db, "volunteers", normalizedEmail);
    const payload = {
      ...data,
      email: normalizedEmail,
      updatedAt: serverTimestamp(),
      consent: {
        termsAccepted: true,
        termsVersion: "v1.0_2026",
        caslEmailOptIn: Boolean(data.caslEmailOptIn),
        caslConsentType: "express",
        consentTimestamp: new Date().toISOString(),
      },
    };

    await setDoc(docRef, payload, { merge: true });
    return { success: true, message: "Profile saved successfully." };
  } catch (err) {
    console.warn("Direct Firestore submission attempt:", err.message);
  }

  // 2. Fallback to API endpoint
  const response = await fetch(`${API_BASE_URL}/api/submit-profile`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(body.error || "Unable to save your profile.");
    error.code = body.code || response.status;
    throw error;
  }

  return body;
}
