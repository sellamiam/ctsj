const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");

export async function createSubmission(data) {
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
