/**
 * Service to parse and fetch project data directly from Google Sheets / Project Sheets.
 */

export function parseCSV(text) {
  const lines = [];
  let currentRow = [];
  let currentVal = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const nextChar = text[i + 1];

    if (char === '"') {
      if (inQuotes && nextChar === '"') {
        currentVal += '"';
        i++; // skip next quote
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === "," && !inQuotes) {
      currentRow.push(currentVal.trim());
      currentVal = "";
    } else if ((char === "\r" || char === "\n") && !inQuotes) {
      if (char === "\r" && nextChar === "\n") {
        i++;
      }
      currentRow.push(currentVal.trim());
      if (currentRow.some((c) => c.length > 0)) {
        lines.push(currentRow);
      }
      currentRow = [];
      currentVal = "";
    } else {
      currentVal += char;
    }
  }

  if (currentVal || currentRow.length > 0) {
    currentRow.push(currentVal.trim());
    if (currentRow.some((c) => c.length > 0)) {
      lines.push(currentRow);
    }
  }

  if (lines.length < 2) return [];

  const headers = lines[0].map((h) => h.replace(/^["']|["']$/g, "").trim());
  const rows = [];

  for (let i = 1; i < lines.length; i++) {
    const row = lines[i];
    const obj = {};
    headers.forEach((header, idx) => {
      obj[header] = row[idx] || "";
    });
    rows.push(obj);
  }

  return rows;
}

export function mapRowToProject(row, index) {
  const id = row["Project ID"] || `PRJ-${String(index + 1).padStart(3, "0")}`;
  const name = row["Initiative Name"] || row["Name"] || "Untitled Initiative";
  const desc = row["Description"] || row["Purpose"] || "";
  const status = row["Status"] || "Active";
  const lead = row["Project Lead"] || row["Lead"] || "Community Member";
  const leadEmail = row["Lead Email"] || "";
  const skillsRaw = row["Needed Skills"] || row["Skills"] || "";
  const neededSkills = skillsRaw
    ? skillsRaw
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
    : [];
  const channel = row["Channel"] || "#general";
  const repo = row["Repository URL"] || row["Repo"] || "";
  const sheetUrl =
    row["Sheet URL"] ||
    row["Sheet"] ||
    (id === "PRJ-001"
      ? "/project_sheets/PROJECT_Volunteer_Intake_and_Database.csv"
      : id === "PRJ-002"
      ? "/project_sheets/PROJECT_Projects_Hub_and_Landing_Page.csv"
      : "");
  const lastSynced = row["Last Synced"] || "Just now";

  return {
    id,
    name,
    desc,
    status,
    lead,
    leadEmail,
    neededSkills,
    channel,
    repo,
    sheetUrl,
    lastSynced,
  };
}

export function normalizeGoogleSheetUrl(rawUrl) {
  if (!rawUrl) return rawUrl;
  const trimmed = rawUrl.trim();
  // Automatically convert standard Google Sheet sharing/edit URLs to direct CSV export
  const match = trimmed.match(/docs\.google\.com\/spreadsheets\/d\/([a-zA-Z0-9_-]+)/);
  if (match && !trimmed.includes("pub?output=csv") && !trimmed.includes("export?format=csv")) {
    const spreadsheetId = match[1];
    const gidMatch = trimmed.match(/gid=([0-9]+)/);
    const gidParam = gidMatch ? `&gid=${gidMatch[1]}` : "";
    return `https://docs.google.com/spreadsheets/d/${spreadsheetId}/export?format=csv${gidParam}`;
  }
  return trimmed;
}

export async function fetchProjectsFromSheet(customUrl = null) {
  const rawUrl =
    customUrl ||
    localStorage.getItem("ctsj_projects_sheet_url") ||
    "/project_sheets/CTSJ_Active_Projects.csv";

  const url = normalizeGoogleSheetUrl(rawUrl);

  try {
    const response = await fetch(url, { cache: "no-cache" });
    if (!response.ok) {
      throw new Error(`Failed to fetch sheet: HTTP ${response.status}`);
    }
    const csvText = await response.text();
    const parsedRows = parseCSV(csvText);
    return parsedRows.map(mapRowToProject);
  } catch (err) {
    console.warn("Failed to fetch projects sheet:", err.message);
    if (url !== "/project_sheets/CTSJ_Active_Projects.csv") {
      try {
        const fallbackRes = await fetch(
          "/project_sheets/CTSJ_Active_Projects.csv",
          { cache: "no-cache" }
        );
        if (fallbackRes.ok) {
          const csvText = await fallbackRes.text();
          return parseCSV(csvText).map(mapRowToProject);
        }
      } catch (e) {
        console.error("Fallback to local project sheet failed:", e);
      }
    }
    return [];
  }
}
