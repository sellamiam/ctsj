const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");

export async function getVolunteersByEmail(email) {
  const response = await fetch(`${API_BASE_URL}/api/check-email`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  });

  const body = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(body.error || "Unable to check your profile.");
  }

  return body.exists && body.profile ? [body.profile] : [];
}
