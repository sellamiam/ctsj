import { db } from "@/lib/firebase";
import { doc, getDoc, collection, getDocs } from "firebase/firestore";

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");

export async function getAllVolunteers() {
  try {
    const colRef = collection(db, "volunteers");
    const snapshot = await getDocs(colRef);
    const volunteers = [];
    snapshot.forEach((d) => {
      volunteers.push({ id: d.id, ...d.data() });
    });
    return volunteers;
  } catch (err) {
    console.warn("Direct Firestore getAllVolunteers attempt:", err.message);
    return [];
  }
}

export async function getVolunteersByEmail(email) {
  if (!email) return [];
  const normalizedEmail = email.toLowerCase().trim();

  // 1. Try direct Firebase Client SDK (production web.app without backend requirement)
  try {
    const docRef = doc(db, "volunteers", normalizedEmail);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return [docSnap.data()];
    }
  } catch (err) {
    console.warn("Direct Firestore retrieval attempt:", err.message);
  }

  // 2. Fallback to API if backend is running (local proxy /api or custom VITE_API_BASE_URL)
  try {
    const response = await fetch(`${API_BASE_URL}/api/check-email`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: normalizedEmail }),
    });

    const body = await response.json().catch(() => ({}));
    if (response.ok && body.exists && body.profile) {
      return [body.profile];
    }
  } catch (apiErr) {
    console.warn("API check-email attempt:", apiErr.message);
  }

  return [];
}
