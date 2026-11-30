# CTSJ Project Sheets & Google Sheets Sync Hub

This directory stores all **project sheets** and **templates** for Civic Tech Saint John (CTSJ) initiatives.

---

## 📁 Files in this Directory

1. **`TEMPLATE_CTSJ_Project_Sheet.csv`**:
   - The master template for creating new project sheets.
   - Contains all required column headers:
     - `Project ID` (e.g. `PRJ-001`)
     - `Initiative Name` (e.g. `Affordable Housing Directory`)
     - `Description` (concise mission & purpose)
     - `Status` (`Active`, `Planning`, `Idea`, `On Hold`, `Completed`)
     - `Project Lead` (lead name)
     - `Lead Email` (lead email address)
     - `Needed Skills` (comma-separated skills matched to CTSJ taxonomy)
     - `Channel` (Slack/Discord channel, e.g. `#housing-map`)
     - `Repository URL` (GitHub repo or documentation link)
     - `Last Synced` (sync timestamp or relative time)

2. **`CTSJ_Active_Projects.csv`**:
   - The live active project roster powering the CTSJ Organizer Console Projects Hub (`/admin/projects`).
   - All community leads can edit their row or maintain separate sheets following the template.

---

## 🔄 How the Web App Pulls Data from Google Sheets

The **Projects Hub** (`/admin/projects`) dynamically pulls its data in real time:

1. **Direct Google Sheet Web Publishing (Recommended - 100% Free, 0ms lag):**
   - Open your Google Sheet in Google Drive.
   - Click **File** > **Share** > **Publish to web**.
   - Select **Entire Document** (or sheet tab) and choose **Comma-separated values (.csv)**.
   - Copy the published URL.
   - In the CTSJ Projects Hub (`/admin/projects`), click **Configure Sheet Link** and paste the URL.
   - The app immediately fetches and renders the live rows directly from Google Sheets!

2. **Default Bundled Project Sheet:**
   - When no external URL is configured, the app automatically pulls from `project_sheets/CTSJ_Active_Projects.csv`.

3. **Google Apps Script Webhook (Two-Way Firestore Sync):**
   - See `scripts/google_apps_script_sync.js` for the script that automatically pushes edits from the Google Sheet into Google Cloud Firestore.
