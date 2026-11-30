# Civic Tech Saint John (CTSJ) — Platform Architecture & Runbook

> **Executive Overview**  
> **Platform URL:** [https://ctsj-platform.web.app](https://ctsj-platform.web.app)  
> **Repository:** [https://github.com/sellamiam/ctsj](https://github.com/sellamiam/ctsj)  
> **Owner & Database Administrator:** `sellamiam@gmail.com`  
> **Infrastructure Cost:** $0.00 / month (100% Google Cloud / Firebase Spark Free Tier)

---

## 1. Project Summary & Core Mission
Civic Tech Saint John (CTSJ) is a grassroots community technology initiative in Saint John, New Brunswick. The platform solves two critical organizational bottlenecks:
1. **Volunteer Onboarding & Skills Matching:** Rapid, low-friction intake of community volunteers across all career disciplines with Canadian Anti-Spam Legislation (CASL) compliant consent.
2. **Community Projects & Sync Hub (In Active Development):** Centralized registry linking community initiatives directly to organizer Google Sheets and GitHub repositories.

---

## 2. Architecture & Completed Components

```mermaid
flowchart TD
    subgraph Public["Public Layer (Clean Root '/')"]
        Intake["Volunteer Intake Form<br/>• 275+ career skills autocomplete<br/>• Phone auto-dash formatter<br/>• CASL consent & guidelines modal"]
    end

    subgraph Security["Security & Access Gate"]
        Guard["AdminAuthGuard (/admin/*)<br/>• Enforces Google Account Owner<br/>• sellamiam@gmail.com only<br/>• 403 Forbidden for others"]
    end

    subgraph AdminConsoles["Restricted Organizer Consoles"]
        VDB["Volunteer Database (/admin/volunteers)<br/>• Select All & row tick boxes<br/>• Dedicated Role & Availability cols<br/>• Dynamic CASL CSV export<br/>• 4-tier filter bar"]
        PHub["Projects Hub (/admin/projects)<br/>• In Active Development<br/>• RFC 4180 CSV parser<br/>• Dynamic Google Sheets sync<br/>• Hyperlinked project sheets"]
    end

    subgraph Data["Data & Persistence Layer"]
        Firestore[("Cloud Firestore<br/>• Security rules locked to owner<br/>• Serverless client-side SDK")]
        Sheets[("Private Google Drive & Sheets<br/>• project_sheets/ directory<br/>• TEMPLATE_CTSJ_Project_Sheet.csv<br/>• CTSJ_Active_Projects.csv")]
    end

    Intake -->|Submit / Auto-populate| Firestore
    Guard --> VDB
    Guard --> PHub
    VDB --> Firestore
    PHub --> Sheets
```

### Component Breakdown:
* **Volunteer Intake Form (`/`):**
  * Mobile-first, Apple-minimalist design.
  * Universal 275+ occupational career skills taxonomy with prefix-matching and automatic cursor refocus.
  * Smart phone number input auto-inserting hyphens (`514-612-3456`) with backspace tolerance.
  * Modular availability selector (Mon–Sun + flexible slots).
  * Auto-loads existing volunteer records upon email blur.
* **Volunteer Talent Database (`/admin/volunteers`):**
  * `[✓] Select All` header toggle and high-contrast row checkboxes.
  * Discrete columns: `Volunteer` (name, email, phone), `Role`, `City`, `Skills (Tags)`, `Availability` (days, time slots, weekly hours), `CASL Status`, and row-level `Action` export button.
  * Multi-select selective CASL CSV export engine with complete contact columns.
  * 4-tier filter bar: `All Roles` &rarr; `All Cities` &rarr; `All Availability` &rarr; `All Skills`.
* **Community Projects Hub (`/admin/projects`) — *In Active Development*:**
  * Clean initiative registry starting from `PRJ-001` with active and completed statuses.
  * Real-time Google Sheets sync via published CSV URLs.
  * Clickable project ID badges linking directly to their respective project sheets.
  * Centralized spreadsheet directory at `project_sheets/`.

---

## 3. Developer & Deployment Runbook

### Step 1: Clone the Repository
```bash
git clone https://github.com/sellamiam/ctsj.git
cd ctsj
```

### Step 2: Install Dependencies
```bash
# Install frontend packages (React 19, Tailwind CSS v4, Firebase SDK, Auth0)
cd frontend
npm install

# (Optional) Install backend packages if running local proxy server
cd ../backend
npm install
cd ..
```

### Step 3: Environment Configuration
Create `frontend/.env.production` (and `frontend/.env` for local testing):
```env
VITE_FIREBASE_API_KEY=your_firebase_web_api_key
VITE_FIREBASE_AUTH_DOMAIN=ctsj-platform.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=ctsj-platform
VITE_FIREBASE_STORAGE_BUCKET=ctsj-platform.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=925967409437
VITE_FIREBASE_APP_ID=1:925967409437:web:7927b05a5856934cca81f4
VITE_ADMIN_OWNER_EMAIL=sellamiam@gmail.com
```

### Step 4: Local Development & Production Build
```bash
# Start local development server
npm --prefix frontend run dev

# Run production build
npm --prefix frontend run build
```

---

## 4. How to Enable Authentication in Firebase

Because `/admin/*` requires Google sign-in by the project owner (`sellamiam@gmail.com`), Firebase Authentication must be active in the Firebase Console:

1. **Navigate to Authentication:**
   * Go to [https://console.firebase.google.com/project/ctsj-platform/authentication](https://console.firebase.google.com/project/ctsj-platform/authentication).
2. **Activate the Google Provider:**
   * Click **Get Started** (if authentication has never been initialized).
   * In the **Sign-in method** tab, click **Google**.
   * Toggle **Enable**.
   * Select your project support email: **`sellamiam@gmail.com`**.
   * Click **Save**.
3. **Verify Authorized Domains:**
   * Under **Settings** > **Authorized domains**, confirm that both `localhost` and `ctsj-platform.web.app` are listed.

---

## 5. How to Enable Auth0 / Custom Identity (Optional)

If switching from direct Firebase Auth to an enterprise Auth0 tenant:
1. Log into your [Auth0 Dashboard](https://manage.auth0.com/).
2. Create a new Application of type **Single Page Web Application (SPA)**.
3. In Application Settings, configure:
   * **Allowed Callback URLs:** `https://ctsj-platform.web.app/admin/volunteers, https://ctsj-platform.web.app/admin/projects, http://localhost:5173`
   * **Allowed Logout URLs:** `https://ctsj-platform.web.app, http://localhost:5173`
   * **Allowed Web Origins:** `https://ctsj-platform.web.app, http://localhost:5173`
4. In `frontend/.env`, add:
   ```env
   VITE_AUTH0_DOMAIN=your-tenant.us.auth0.com
   VITE_AUTH0_CLIENT_ID=your_client_id_here
   ```
5. In Auth0 **Actions** / **Rules**, restrict login so only `sellamiam@gmail.com` or users with the `Admin` role are issued tokens for the application.

---

## 6. How to Share Access & Ownership

### A. Sharing Firebase / GCP Project Access:
1. Go to [Google Cloud Console IAM](https://console.cloud.google.com/iam-admin/iam?project=ctsj-platform) or [Firebase Project Settings > Users and permissions](https://console.firebase.google.com/project/ctsj-platform/settings/iam).
2. Click **Add Member**.
3. Enter the collaborator's email.
4. Assign their role:
   * **Viewer:** Read-only access to console metrics.
   * **Firebase Admin / Editor:** Can deploy rules and manage database.
5. If granting admin console access within the app, add their email to `VITE_ADMIN_OWNER_EMAIL` in `frontend/src/components/auth/AdminAuthGuard.jsx`.

### B. Sharing Google Drive Project Sheets:
1. Open Google Drive signed in as **`sellamiam@gmail.com`**.
2. Locate the folder: **`CTSJ - Community Project Sheets`**.
3. Right-click the folder or individual project sheet (e.g. `CTSJ_Active_Projects.csv`) > **Share**.
4. Enter the community lead's email and set their permission to **Editor**.
5. Keep general access set to **Restricted** so the public cannot access internal spreadsheets.

---

## 7. Deploying Updates to Production

Deploy hosting and security rules using the Firebase CLI:
```bash
# Deploy both Hosting and Firestore Security Rules
npx firebase-tools deploy --only hosting,firestore:rules

# Or deploy Hosting only
npx firebase-tools deploy --only hosting
```
Production updates are immediately served under anti-caching headers (`no-cache, no-store, must-revalidate`) at [https://ctsj-platform.web.app](https://ctsj-platform.web.app).
