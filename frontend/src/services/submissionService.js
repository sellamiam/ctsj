import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";

export async function createSubmission(data) {
  const { termsAccepted, caslEmailOptIn, ...profile } = data;
  const normalizedEmail = profile.email.trim().toLowerCase();
  const volunteerRef = doc(db, "volunteers", normalizedEmail);
  const existingProfile = await getDoc(volunteerRef);

  return setDoc(
    volunteerRef,
    {
      ...profile,
      email: normalizedEmail,
      consent: {
        termsAccepted: Boolean(termsAccepted),
        caslEmailOptIn: Boolean(caslEmailOptIn),
        consentTimestamp: serverTimestamp(),
      },
      updatedAt: serverTimestamp(),
      ...(existingProfile.exists()
        ? {}
        : { createdAt: serverTimestamp(), status: "active" }),
    },
    { merge: true },
  );
}
