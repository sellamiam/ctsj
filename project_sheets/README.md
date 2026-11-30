# CTSJ Project Sheets & Google Drive Architecture

This directory and its associated Google Drive folder store all **project sheets** and **templates** for Civic Tech Saint John (CTSJ) initiatives.

* **Google Drive Folder:** [https://drive.google.com/drive/folders/1Owln_JBeMXcozzwcN3oOHuFZSjesflU3](https://drive.google.com/drive/folders/1Owln_JBeMXcozzwcN3oOHuFZSjesflU3)
* **Folder ID:** `1Owln_JBeMXcozzwcN3oOHuFZSjesflU3`
* **Owner:** `sellamiam@gmail.com`

---

## 🔒 Security & Ownership (Single Owner: `sellamiam@gmail.com`)

* **Firebase Account Owner:** `sellamiam@gmail.com`
* **Firestore Database Owner:** `sellamiam@gmail.com`
* **Google Drive Owner:** `sellamiam@gmail.com`
* **Access Policy:** The Volunteer Database (`/admin/volunteers`) and Projects Hub (`/admin/projects`) are strictly guarded. No one outside `sellamiam@gmail.com` has permission to view volunteer data, CASL records, or organizer consoles.

---

## 📁 Files in this Directory

1. **`TEMPLATE_CTSJ_Project_Sheet.csv`**:
   - Master template for project sheets.
   - Column schema:
     - `Project ID` (e.g. `PRJ-001`)
     - `Initiative Name` (e.g. `Volunteer Intake & Talent Database Platform`)
     - `Description` (mission, civic impact, and scope)
     - `Status` (`Active`, `Planning`, `Idea`, `On Hold`, `Completed`)
     - `Project Lead`
     - `Lead Email`
     - `Needed Skills`
     - `Channel`
     - `Repository URL`
     - `Sheet URL` (direct hyperlink to sheet)
     - `Last Synced`

2. **`CTSJ_Active_Projects.csv`**:
   - Active project roster starting from `PRJ-001`:
     - `PRJ-001`: Volunteer Intake & Talent Database Platform (Status: Completed)
     - `PRJ-002`: Projects Management Hub & Platform Landing System (Status: Completed)

3. **`PROJECT_Volunteer_Intake_and_Database.csv`**:
   - Deliverables and completion breakdown for Project 1.

4. **`PROJECT_Projects_Hub_and_Landing_Page.csv`**:
   - Deliverables and completion breakdown for Project 2.

---

## ☁️ Google Drive Ownership & Setup

To host these sheets on Google Drive owned by `sellamiam@gmail.com`:

1. Sign into Google Drive using **`sellamiam@gmail.com`**.
2. Create a folder named: **`CTSJ - Community Project Sheets`**.
3. Upload `TEMPLATE_CTSJ_Project_Sheet.csv` and `CTSJ_Active_Projects.csv` (Right-click > Open with Google Sheets).
4. Keep the Google Drive folder private under your ownership:
   - Only you (`sellamiam@gmail.com`) have full access.
   - If a community lead needs to update their project row, share only their specific project sheet with "Can Edit" while you remain the Owner.
5. In Google Sheets:
   - Click **File** > **Share** > **Publish to web** > choose **Comma-separated values (.csv)**.
   - In the Projects Hub (`/admin/projects`), click **⚙️ Configure Sheet** and paste the URL.
