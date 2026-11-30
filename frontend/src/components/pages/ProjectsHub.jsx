import { useState } from "react";

const INITIAL_PROJECTS = [
  {
    id: "PRJ-001",
    name: "Affordable Housing Directory",
    desc: "Interactive map and registry of non-profit and transitional housing in Greater Saint John.",
    status: "Active",
    lead: "Alex Chen",
    neededSkills: ["React", "GIS & Mapping", "UI / UX Design", "Community Outreach"],
    channel: "#housing-map",
    repo: "github.com/ctsj/housing-map",
    lastSynced: "Just now",
  },
  {
    id: "PRJ-002",
    name: "Saint John Transit Route Bot",
    desc: "Automated SMS, Web & mobile notification bot tracking Saint John Transit service alerts & delays.",
    status: "Active",
    lead: "Sarah Taylor",
    neededSkills: ["Python", "Twilio / SMS", "Web Development", "Data Analysis"],
    channel: "#transit-bot",
    repo: "github.com/ctsj/transit-bot",
    lastSynced: "5m ago",
  },
  {
    id: "PRJ-003",
    name: "Seniors Digital Literacy Toolkit",
    desc: "Step-by-step printable and tablet-optimized guides for local seniors navigating online provincial services.",
    status: "Planning",
    lead: "Marcus Bell",
    neededSkills: ["Technical Writing", "Curriculum Development", "Graphic Design", "Digital Literacy Tutoring"],
    channel: "#digital-literacy",
    repo: "docs.google.com/toolkit",
    lastSynced: "12m ago",
  },
  {
    id: "PRJ-004",
    name: "Open Civic Data Catalog",
    desc: "Central open repository indexing municipal datasets, geospatial layers, and civic statistics for Saint John.",
    status: "Active",
    lead: "Jane Doe",
    neededSkills: ["Open Data & Web Scraping", "Python Data Science (Pandas / NumPy)", "PostgreSQL", "GIS & Mapping"],
    channel: "#open-data",
    repo: "github.com/ctsj/civic-data",
    lastSynced: "18m ago",
  },
  {
    id: "PRJ-005",
    name: "Community Food Hub Tracker",
    desc: "Calendar and interactive schedule tracking meal programs, soup kitchens, and food banks across Uptown & South End.",
    status: "Idea",
    lead: "Elena Rostova",
    neededSkills: ["Food Security & Food Bank Support", "Web Development", "Volunteer Coordination"],
    channel: "#food-hub",
    repo: "github.com/ctsj/food-hub",
    lastSynced: "1h ago",
  },
];

export default function ProjectsHub() {
  const [projects] = useState(INITIAL_PROJECTS);
  const [filterStatus, setFilterStatus] = useState("All");

  const filtered = projects.filter(
    (p) => filterStatus === "All" || p.status === filterStatus
  );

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
          <p className="text-xs text-[#86868B] mt-1">
            Projects maintained by community leads &bull; Synced with Google Sheets & GitHub
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl text-emerald-800 text-xs font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Google Sheets Live Sync: <strong>Active</strong></span>
          </div>
          <button
            onClick={() => alert("Google Sheets integration connected to CTSJ project roster.")}
            className="px-4 py-2 bg-[#F2F2F7] hover:bg-[#E5E5EA] text-[#1D1D1F] text-xs font-semibold rounded-xl transition"
          >
            Open in Sheets ↗
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {["All", "Active", "Planning", "Idea"].map((st) => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition ${
                filterStatus === st
                  ? "bg-[#1D1D1F] text-white shadow-sm"
                  : "bg-white text-[#86868B] border border-[#E5E5EA] hover:text-[#1D1D1F]"
              }`}
            >
              {st} {st !== "All" && `(${projects.filter((p) => p.status === st).length})`}
            </button>
          ))}
        </div>
        <span className="text-xs text-[#86868B]">
          Showing {filtered.length} initiatives
        </span>
      </div>

      {/* Projects Table */}
      <div className="bg-white border border-[#E5E5EA] rounded-3xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FBFBFD] border-b border-[#E5E5EA] text-[#86868B] uppercase font-semibold text-[11px] tracking-wider">
              <tr>
                <th className="py-3 px-4">Project ID</th>
                <th className="py-3 px-4">Initiative Name & Purpose</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Lead</th>
                <th className="py-3 px-4">Needed Skills</th>
                <th className="py-3 px-4">Channel / Repo</th>
                <th className="py-3 px-4 text-right">Sync Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F2F2F7]">
              {filtered.map((proj) => (
                <tr key={proj.id} className="hover:bg-[#F9F9FB] transition">
                  <td className="py-3.5 px-4 font-mono font-bold text-xs text-[#0071E3]">
                    {proj.id}
                  </td>
                  <td className="py-3.5 px-4 max-w-xs">
                    <div className="font-semibold text-sm text-[#1D1D1F]">
                      {proj.name}
                    </div>
                    <div className="text-xs text-[#86868B] mt-0.5 leading-relaxed">
                      {proj.desc}
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                        proj.status === "Active"
                          ? "bg-emerald-100 text-emerald-800"
                          : proj.status === "Planning"
                          ? "bg-amber-100 text-amber-800"
                          : "bg-blue-100 text-blue-800"
                      }`}
                    >
                      {proj.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-medium text-[#1D1D1F]">
                    {proj.lead}
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex flex-wrap gap-1 max-w-xs">
                      {proj.neededSkills.map((sk) => (
                        <span
                          key={sk}
                          className="px-2 py-0.5 bg-[#F2F2F7] text-[#1D1D1F] rounded-md text-[10px] font-medium"
                        >
                          {sk}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-xs font-mono text-[#86868B]">
                    <div className="text-[#0071E3] font-medium">{proj.channel}</div>
                    <div className="text-[10px]">{proj.repo}</div>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <span className="font-mono text-emerald-600 text-[11px] font-medium">
                      ✓ {proj.lastSynced}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
