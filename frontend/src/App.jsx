import { useState } from "react";
import VolunteerIntakeForm from "./components/pages/VolunteerIntake";
import VolunteerDatabase from "./components/pages/VolunteerDatabase";
import ProjectsHub from "./components/pages/ProjectsHub";
import LOGO from "./components/Logo";

function App() {
  const [activeTab, setActiveTab] = useState("intake"); // "intake" | "volunteers" | "projects"

  return (
    <div className="min-h-screen bg-[#F5F5F7] text-[#1D1D1F] flex flex-col font-sans">
      {/* Top Global Navigation Bar */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-[#E5E5EA]">
        <div className="max-w-6xl mx-auto px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
          {/* Logo & Platform Name */}
          <div className="flex items-center gap-3">
            <LOGO className="w-6 h-6 text-[#1D1D1F]" />
            <div>
              <span className="font-bold text-sm tracking-tight text-[#1D1D1F]">
                CIVIC TECH SAINT JOHN
              </span>
              <span className="hidden sm:inline-block ml-2 text-[10px] bg-[#EBF3FF] text-[#0071E3] font-semibold px-2 py-0.5 rounded-full uppercase tracking-wider">
                Platform
              </span>
            </div>
          </div>

          {/* Navigation Pill Switcher */}
          <nav className="flex items-center bg-[#F2F2F7] p-1 rounded-2xl gap-1">
            <button
              type="button"
              onClick={() => setActiveTab("intake")}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                activeTab === "intake"
                  ? "bg-white text-[#1D1D1F] shadow-xs"
                  : "text-[#86868B] hover:text-[#1D1D1F]"
              }`}
            >
              ✍️ Intake Form
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("volunteers")}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                activeTab === "volunteers"
                  ? "bg-white text-[#1D1D1F] shadow-xs"
                  : "text-[#86868B] hover:text-[#1D1D1F]"
              }`}
            >
              👥 Volunteer Database
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("projects")}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                activeTab === "projects"
                  ? "bg-white text-[#1D1D1F] shadow-xs"
                  : "text-[#86868B] hover:text-[#1D1D1F]"
              }`}
            >
              📁 Projects & Sync Hub
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1">
        {activeTab === "intake" && <VolunteerIntakeForm />}
        {activeTab === "volunteers" && <VolunteerDatabase />}
        {activeTab === "projects" && <ProjectsHub />}
      </main>

      {/* Footer */}
      <footer className="py-6 text-center text-xs text-[#86868B] border-t border-[#E5E5EA] bg-white">
        Civic Tech Saint John &bull; Built with Technology & Social Good &bull; Powered by Google Cloud Firestore
      </footer>
    </div>
  );
}

export default App;
