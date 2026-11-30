import { useState, useEffect } from "react";
import { fetchProjectsFromSheet } from "@/services/projectService";

const GOOGLE_DRIVE_FOLDER_URL =
  "https://drive.google.com/drive/folders/1Owln_JBeMXcozzwcN3oOHuFZSjesflU3";

export default function ProjectsHub() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);
  const [filterStatus, setFilterStatus] = useState("All");
  const [showConfigModal, setShowConfigModal] = useState(false);
  const [customSheetUrl, setCustomSheetUrl] = useState(
    localStorage.getItem("ctsj_projects_sheet_url") || ""
  );
  const [saveMessage, setSaveMessage] = useState("");

  const loadProjects = async (url = null) => {
    setIsSyncing(true);
    const data = await fetchProjectsFromSheet(url);
    if (data && data.length > 0) {
      setProjects(data);
    }
    setIsSyncing(false);
    setLoading(false);
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const handleSaveSheetUrl = (e) => {
    e.preventDefault();
    const trimmed = customSheetUrl.trim();
    if (trimmed) {
      localStorage.setItem("ctsj_projects_sheet_url", trimmed);
      setSaveMessage("✓ Google Sheet URL linked! Syncing live data...");
      loadProjects(trimmed);
    } else {
      localStorage.removeItem("ctsj_projects_sheet_url");
      setSaveMessage("✓ Reset to default bundled project sheets.");
      loadProjects("/project_sheets/CTSJ_Active_Projects.csv");
    }
    setTimeout(() => {
      setSaveMessage("");
      setShowConfigModal(false);
    }, 1200);
  };

  const filtered = projects.filter((p) => {
    if (filterStatus === "All") return true;
    const s = (p.status || "").toLowerCase();
    const f = filterStatus.toLowerCase();
    if (f === "in progress") return s === "in progress" || s === "active";
    if (f === "backlog") return s === "backlog" || s === "planning" || s === "idea";
    return s === f;
  });

  const backlogCount = projects.filter((p) => {
    const s = (p.status || "").toLowerCase();
    return s === "backlog" || s === "planning" || s === "idea";
  }).length;
  const inProgressCount = projects.filter((p) => {
    const s = (p.status || "").toLowerCase();
    return s === "in progress" || s === "active";
  }).length;
  const completedCount = projects.filter(
    (p) => (p.status || "").toLowerCase() === "completed"
  ).length;
  const blockedCount = projects.filter(
    (p) => (p.status || "").toLowerCase() === "blocked"
  ).length;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      {/* Top Banner Card */}
      <div className="bg-white border border-[#E5E5EA] rounded-3xl p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xl">📁</span>
            <h1 className="text-xl font-bold text-[#1D1D1F]">
              Community Projects & Sync Hub
            </h1>
          </div>
          <p className="text-xs text-[#86868B] mt-1 flex flex-wrap items-center gap-1.5">
            <span>Data pulled from <code>project_sheets/CTSJ_Active_Projects.csv</code></span>
            <span>&bull;</span>
            <a
              href={GOOGLE_DRIVE_FOLDER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0071E3] hover:underline inline-flex items-center gap-0.5 font-medium"
            >
              <span>Google Drive Folder</span>
              <span className="text-[10px]">↗</span>
            </a>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Google Drive Folder Link */}
          <a
            href={GOOGLE_DRIVE_FOLDER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2 bg-white border border-[#E5E5EA] text-[#1D1D1F] hover:bg-[#F2F2F7] text-xs font-semibold rounded-xl transition shadow-2xs flex items-center gap-1.5"
            title="Open the CTSJ Google Drive Project Folder"
          >
            <span>📁</span>
            <span>Drive Folder</span>
            <span className="text-[10px]">↗</span>
          </a>
          {/* Live Sync Status Pill */}
          <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl text-emerald-800 text-xs font-medium">
            <span className={`w-2 h-2 rounded-full bg-emerald-500 ${isSyncing ? "animate-ping" : "animate-pulse"}`}></span>
            <span>
              Google Sheets Live Sync: <strong>{isSyncing ? "Syncing..." : "Active"}</strong>
            </span>
          </div>

          {/* Sync Now Button */}
          <button
            type="button"
            onClick={() => loadProjects()}
            disabled={isSyncing}
            className="px-3 py-2 bg-white border border-[#E5E5EA] text-[#1D1D1F] hover:bg-[#F2F2F7] text-xs font-semibold rounded-xl transition shadow-2xs flex items-center gap-1.5"
            title="Re-fetch latest rows from the project sheet"
          >
            <span>🔄</span>
            <span>{isSyncing ? "Syncing..." : "Sync Sheet"}</span>
          </button>

          {/* Configure Sheet Link */}
          <button
            type="button"
            onClick={() => setShowConfigModal(true)}
            className="px-3 py-2 bg-white border border-[#E5E5EA] text-[#1D1D1F] hover:bg-[#F2F2F7] text-xs font-semibold rounded-xl transition shadow-2xs flex items-center gap-1.5"
          >
            <span>⚙️</span>
            <span>Configure Sheet</span>
          </button>

          {/* Download Template */}
          <a
            href="/project_sheets/TEMPLATE_CTSJ_Project_Sheet.csv"
            download="TEMPLATE_CTSJ_Project_Sheet.csv"
            className="px-3 py-2 bg-white border border-[#E5E5EA] text-[#0071E3] hover:bg-[#F2F7FF] text-xs font-semibold rounded-xl transition shadow-2xs flex items-center gap-1.5"
            title="Download the official CTSJ project spreadsheet template"
          >
            <span>📥</span>
            <span>Template CSV</span>
          </a>

          {/* Open in Sheets */}
          <a
            href={
              customSheetUrl ||
              "https://docs.google.com/spreadsheets/u/0/create"
            }
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 bg-[#0071E3] hover:bg-[#0077ED] text-white text-xs font-semibold rounded-xl transition shadow-2xs flex items-center gap-1"
          >
            <span>Open in Sheets</span>
            <span>↗</span>
          </a>
        </div>
      </div>

      {/* Filter Tabs & Counter */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setFilterStatus("All")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition ${
              filterStatus === "All"
                ? "bg-[#1D1D1F] text-white shadow-xs"
                : "bg-white text-[#86868B] border border-[#E5E5EA] hover:text-[#1D1D1F]"
            }`}
          >
            All ({projects.length})
          </button>
          <button
            onClick={() => setFilterStatus("Backlog")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition ${
              filterStatus.toLowerCase() === "backlog"
                ? "bg-[#1D1D1F] text-white shadow-xs"
                : "bg-white text-[#86868B] border border-[#E5E5EA] hover:text-[#1D1D1F]"
            }`}
          >
            Backlog ({backlogCount})
          </button>
          <button
            onClick={() => setFilterStatus("In progress")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition ${
              filterStatus.toLowerCase() === "in progress"
                ? "bg-[#1D1D1F] text-white shadow-xs"
                : "bg-white text-[#86868B] border border-[#E5E5EA] hover:text-[#1D1D1F]"
            }`}
          >
            In progress ({inProgressCount})
          </button>
          <button
            onClick={() => setFilterStatus("Completed")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition ${
              filterStatus.toLowerCase() === "completed"
                ? "bg-[#1D1D1F] text-white shadow-xs"
                : "bg-white text-[#86868B] border border-[#E5E5EA] hover:text-[#1D1D1F]"
            }`}
          >
            Completed ({completedCount})
          </button>
          <button
            onClick={() => setFilterStatus("Blocked")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition ${
              filterStatus.toLowerCase() === "blocked"
                ? "bg-[#1D1D1F] text-white shadow-xs"
                : "bg-white text-[#86868B] border border-[#E5E5EA] hover:text-[#1D1D1F]"
            }`}
          >
            Blocked ({blockedCount})
          </button>
        </div>
        <span className="text-xs text-[#86868B] font-medium">
          Showing {filtered.length} of {projects.length} initiatives
        </span>
      </div>

      {/* Projects Table */}
      <div className="bg-white border border-[#E5E5EA] rounded-3xl overflow-hidden shadow-sm">
        {loading ? (
          <div className="py-16 text-center text-sm text-[#86868B]">
            Loading projects from sheet...
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-16 text-center text-sm text-[#86868B]">
            No projects found matching the current filter.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FBFBFD] border-b border-[#E5E5EA] text-[#86868B] uppercase font-semibold text-[11px] tracking-wider">
                <tr>
                  <th className="py-3 px-4 min-w-[100px]">Project ID</th>
                  <th className="py-3 px-4 min-w-[280px]">Initiative Name & Purpose</th>
                  <th className="py-3 px-4 min-w-[90px]">Status</th>
                  <th className="py-3 px-4 min-w-[140px]">Lead</th>
                  <th className="py-3 px-4 min-w-[240px]">Needed Skills</th>
                  <th className="py-3 px-4 min-w-[180px]">Channel / Repo</th>
                  <th className="py-3 px-4 min-w-[120px] text-right">Sync Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F2F2F7]">
                {filtered.map((proj) => {
                  const statusNormalized = (proj.status || "").toLowerCase();
                  return (
                    <tr key={proj.id} className="hover:bg-[#F9F9FB] transition">
                      <td className="py-3.5 px-4 font-mono font-bold text-xs text-[#0071E3]">
                        {proj.sheetUrl ? (
                          <a
                            href={proj.sheetUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            download={proj.sheetUrl.endsWith(".csv") ? `${proj.id}_sheet.csv` : undefined}
                            className="inline-flex items-center gap-1 hover:underline hover:text-[#0077ED] transition bg-[#F2F7FF] px-2 py-1 rounded-md"
                            title={`Open / download project sheet for ${proj.id}`}
                          >
                            <span>{proj.id}</span>
                            <span className="text-[10px]">↗</span>
                          </a>
                        ) : (
                          proj.id
                        )}
                      </td>
                      <td className="py-3.5 px-4 max-w-sm">
                        <div className="font-semibold text-sm text-[#1D1D1F]">
                          {proj.name}
                        </div>
                        {proj.desc && (
                          <div className="text-xs text-[#86868B] mt-0.5 leading-relaxed">
                            {proj.desc}
                          </div>
                        )}
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                            statusNormalized === "completed"
                              ? "bg-emerald-100 text-emerald-800 border border-emerald-200"
                              : statusNormalized === "in progress" || statusNormalized === "active"
                              ? "bg-blue-100 text-blue-800 border border-blue-200"
                              : statusNormalized === "blocked"
                              ? "bg-rose-100 text-rose-800 border border-rose-200"
                              : "bg-slate-100 text-slate-800 border border-slate-200"
                          }`}
                        >
                          {proj.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="font-medium text-[#1D1D1F]">{proj.lead}</div>
                        {proj.leadEmail && (
                          <div className="text-[11px] text-[#86868B] font-mono">
                            {proj.leadEmail}
                          </div>
                        )}
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="flex flex-wrap gap-1 max-w-xs">
                          {(proj.neededSkills || []).map((sk) => (
                            <span
                              key={sk}
                              className="px-2 py-0.5 bg-[#EBF3FF] text-[#0071E3] rounded-md text-[10px] font-medium"
                            >
                              {sk}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-xs font-mono text-[#86868B]">
                        {proj.channel && (
                          <div className="text-[#0071E3] font-medium">{proj.channel}</div>
                        )}
                        {proj.repo && (
                          <a
                            href={
                              proj.repo.startsWith("http")
                                ? proj.repo
                                : `https://${proj.repo}`
                            }
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[11px] text-[#86868B] hover:text-[#0071E3] hover:underline block truncate max-w-[200px]"
                          >
                            {proj.repo.replace(/^https?:\/\//, "")}
                          </a>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <span className="font-mono text-emerald-600 text-[11px] font-medium">
                          ✓ {proj.lastSynced}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Sheet Configuration Modal */}
      {showConfigModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4 animate-fadeIn">
          <div className="bg-white border border-[#E5E5EA] rounded-3xl p-6 max-w-lg w-full shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[#1D1D1F] flex items-center gap-2">
                <span>📊</span> Link Google Sheet to Projects Hub
              </h2>
              <button
                type="button"
                onClick={() => setShowConfigModal(false)}
                className="text-[#86868B] hover:text-[#1D1D1F] text-sm"
              >
                ✕
              </button>
            </div>

            <div className="bg-[#F2F7FF] border border-[#D0E2FF] rounded-2xl p-3.5 flex items-center justify-between text-xs">
              <div>
                <p className="font-semibold text-[#0071E3]">Google Drive Project Folder</p>
                <p className="text-[#52525B] text-[11px] mt-0.5">Where all CTSJ initiative sheets are centrally stored.</p>
              </div>
              <a
                href={GOOGLE_DRIVE_FOLDER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 bg-[#0071E3] hover:bg-[#0077ED] text-white rounded-xl font-medium shrink-0 flex items-center gap-1 shadow-2xs"
              >
                <span>Open Folder</span>
                <span>↗</span>
              </a>
            </div>

            <p className="text-xs text-[#86868B] leading-relaxed">
              To connect a live Google Sheet: in Google Sheets, click <strong>File &rarr; Share &rarr; Publish to web</strong>, select <strong>Comma-separated values (.csv)</strong>, and paste the URL below.
            </p>

            <form onSubmit={handleSaveSheetUrl} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-[#1D1D1F] mb-1">
                  Google Sheet Published CSV URL:
                </label>
                <input
                  type="url"
                  value={customSheetUrl}
                  onChange={(e) => setCustomSheetUrl(e.target.value)}
                  placeholder="https://docs.google.com/spreadsheets/d/.../pub?output=csv"
                  className="w-full px-3 py-2 text-xs border border-[#E5E5EA] rounded-xl focus:outline-none focus:border-[#0071E3] font-mono text-[#1D1D1F]"
                />
              </div>

              {saveMessage && (
                <div className="text-xs text-emerald-600 font-semibold">
                  {saveMessage}
                </div>
              )}

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setCustomSheetUrl("");
                    localStorage.removeItem("ctsj_projects_sheet_url");
                    loadProjects("/project_sheets/CTSJ_Active_Projects.csv");
                    setShowConfigModal(false);
                  }}
                  className="text-xs text-[#86868B] hover:text-[#1D1D1F] underline"
                >
                  Reset to Default Sheet
                </button>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowConfigModal(false)}
                    className="px-3 py-1.5 text-xs text-[#86868B] hover:text-[#1D1D1F]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 bg-[#0071E3] text-white text-xs font-semibold rounded-xl hover:bg-[#0077ED]"
                  >
                    Save & Sync
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
