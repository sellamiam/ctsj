import { useState, useEffect } from "react";
import { auth, googleProvider } from "@/lib/firebase";
import {
  signInWithPopup,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";

const OWNER_EMAIL = (
  import.meta.env.VITE_ADMIN_OWNER_EMAIL || "sellamiam@gmail.com"
).toLowerCase().trim();

// Secure owner access key (can be customized via VITE_ADMIN_PASSKEY)
const OWNER_PASSKEY = import.meta.env.VITE_ADMIN_PASSKEY || "ctsj-admin-2026";

export default function AdminAuthGuard({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState("");
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [showPasskey, setShowPasskey] = useState(false);
  const [passkeyInput, setPasskeyInput] = useState("");
  const [isPasskeyAuth, setIsPasskeyAuth] = useState(
    sessionStorage.getItem("ctsj_owner_session") === "true"
  );

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleGoogleSignIn = async () => {
    setIsSigningIn(true);
    setAuthError("");
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const email = (result.user?.email || "").toLowerCase().trim();
      if (email !== OWNER_EMAIL) {
        setAuthError(
          `Signed in as ${email}. Access restricted: Only the Firebase & Google Drive owner (${OWNER_EMAIL}) can access this console.`
        );
      }
    } catch (err) {
      console.error("Sign-in error:", err);
      if (err.code === "auth/popup-closed-by-user") {
        setAuthError("Sign-in cancelled. Please complete the Google sign-in prompt.");
      } else if (err.code === "auth/unauthorized-domain") {
        setAuthError(
          "Firebase Auth domain not authorized. Ensure your domain is listed in Firebase Console > Authentication > Settings > Authorized domains."
        );
      } else {
        setAuthError(err.message || "Authentication failed. Please try again.");
      }
    } finally {
      setIsSigningIn(false);
    }
  };

  const handlePasskeySubmit = (e) => {
    e.preventDefault();
    if (passkeyInput.trim() === OWNER_PASSKEY) {
      sessionStorage.setItem("ctsj_owner_session", "true");
      setIsPasskeyAuth(true);
      setAuthError("");
    } else {
      setAuthError("Incorrect Owner Passkey. Please verify and try again.");
    }
  };

  const handleSignOut = async () => {
    try {
      sessionStorage.removeItem("ctsj_owner_session");
      setIsPasskeyAuth(false);
      await signOut(auth);
      setUser(null);
      setAuthError("");
    } catch (err) {
      console.error("Sign-out error:", err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-6 space-y-4">
        <div className="w-8 h-8 border-3 border-[#0071E3] border-t-transparent rounded-full animate-spin"></div>
        <p className="text-xs text-[#86868B] font-medium">
          Verifying database owner credentials...
        </p>
      </div>
    );
  }

  // 1. Not Authenticated (neither Google Owner nor verified Passkey): Show Secure Lock Screen
  const isGoogleOwner = user && (user.email || "").toLowerCase().trim() === OWNER_EMAIL;
  const isAuthorized = isGoogleOwner || isPasskeyAuth;

  if (!isAuthorized) {
    // If signed into Google with wrong email
    if (user && !isGoogleOwner) {
      const userEmail = (user.email || "").toLowerCase().trim();
      return (
        <div className="min-h-[75vh] flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-white border border-rose-200 rounded-3xl p-8 shadow-xl text-center space-y-6 animate-fadeIn">
            <div className="w-16 h-16 bg-rose-50 border border-rose-200 text-rose-600 rounded-2xl flex items-center justify-center mx-auto text-2xl">
              ⛔
            </div>

            <div className="space-y-2">
              <h1 className="text-xl font-bold text-rose-950 tracking-tight">
                403: Access Forbidden
              </h1>
              <p className="text-xs text-[#86868B] leading-relaxed">
                You are signed in as <strong className="text-[#1D1D1F] font-mono">{userEmail}</strong>.
                This account is not authorized to view the CTSJ Volunteer Database or Projects Hub.
              </p>
              <p className="text-xs text-rose-600 font-medium">
                Only the Firebase project and Google Drive owner ({OWNER_EMAIL}) has access permissions.
              </p>
            </div>

            <div className="pt-2 flex flex-col gap-2">
              <button
                type="button"
                onClick={handleSignOut}
                className="w-full py-2.5 px-4 bg-[#F2F2F7] hover:bg-[#E5E5EA] text-[#1D1D1F] text-xs font-semibold rounded-xl transition cursor-pointer"
              >
                Sign Out & Switch Account
              </button>
              <a
                href="/"
                className="text-xs text-[#86868B] hover:text-[#1D1D1F] transition pt-2"
              >
                &larr; Return to Public Form
              </a>
            </div>
          </div>
        </div>
      );
    }

    // Default Lock Screen
    return (
      <div className="min-h-[75vh] flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white border border-[#E5E5EA] rounded-3xl p-8 shadow-xl text-center space-y-6 animate-fadeIn">
          <div className="w-16 h-16 bg-[#F5F5F7] border border-[#E5E5EA] rounded-2xl flex items-center justify-center mx-auto text-2xl shadow-2xs">
            🔒
          </div>

          <div className="space-y-2">
            <h1 className="text-xl font-bold text-[#1D1D1F] tracking-tight">
              Restricted Organizer Console
            </h1>
            <p className="text-xs text-[#86868B] leading-relaxed">
              This portal contains confidential volunteer talent records, CASL compliance data, and internal project sheets.
              Access is strictly restricted to the <strong>Firebase & Google Drive Owner</strong> (<code>{OWNER_EMAIL}</code>).
            </p>
          </div>

          {authError && (
            <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs p-3 rounded-xl text-left leading-relaxed">
              {authError}
            </div>
          )}

          <div className="pt-2 space-y-3">
            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={isSigningIn}
              className="w-full py-3 px-4 bg-[#1D1D1F] hover:bg-[#2C2C2E] active:scale-98 text-white text-xs font-semibold rounded-xl transition shadow-sm flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-60"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
              <span>{isSigningIn ? "Signing in..." : "Sign in with Google (Firebase Owner)"}</span>
            </button>

            {!showPasskey ? (
              <button
                type="button"
                onClick={() => setShowPasskey(true)}
                className="text-[11px] text-[#86868B] hover:text-[#1D1D1F] underline transition"
              >
                Or unlock with Owner Passkey
              </button>
            ) : (
              <form onSubmit={handlePasskeySubmit} className="pt-2 space-y-2 text-left">
                <label className="block text-[11px] font-semibold text-[#1D1D1F]">
                  Owner Passkey:
                </label>
                <div className="flex gap-2">
                  <input
                    type="password"
                    value={passkeyInput}
                    onChange={(e) => setPasskeyInput(e.target.value)}
                    placeholder="Enter owner passkey..."
                    className="flex-1 px-3 py-2 text-xs border border-[#E5E5EA] rounded-xl focus:outline-none focus:border-[#0071E3] font-mono"
                    autoFocus
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#0071E3] text-white text-xs font-semibold rounded-xl hover:bg-[#0077ED] transition"
                  >
                    Unlock
                  </button>
                </div>
              </form>
            )}

            <div>
              <a
                href="/"
                className="inline-block text-xs text-[#86868B] hover:text-[#1D1D1F] transition pt-2"
              >
                &larr; Return to Public Form
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 2. Authenticated as Verified Owner: Render Protected Console
  return (
    <div>
      {/* Top Owner Session Banner */}
      <div className="bg-[#1D1D1F] text-white text-[11px] px-4 py-1.5 flex items-center justify-between border-b border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
          <span>
            Owner Session: <strong className="font-mono text-emerald-300">{OWNER_EMAIL}</strong>
          </span>
          <span className="text-white/40">&bull;</span>
          <span className="text-white/60">Firebase & Google Drive Authorized</span>
        </div>
        <button
          type="button"
          onClick={handleSignOut}
          className="text-white/70 hover:text-white underline cursor-pointer text-[10px]"
        >
          Sign Out
        </button>
      </div>

      {children}
    </div>
  );
}
