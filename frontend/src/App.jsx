import { useState, useEffect } from "react";
import VolunteerIntakeForm from "./components/pages/VolunteerIntake";
import VolunteerDatabase from "./components/pages/VolunteerDatabase";
import ProjectsHub from "./components/pages/ProjectsHub";
import AdminAuthGuard from "./components/auth/AdminAuthGuard";
import LOGO from "./components/Logo";

function App() {
  // Determine view based on URL pathname or query parameters
  const getViewFromUrl = () => {
    const path = window.location.pathname.toLowerCase();
    const params = new URLSearchParams(window.location.search);
    const viewParam = (params.get("view") || params.get("page") || "").toLowerCase();

    if (
      path.includes("volunteer") ||
      viewParam === "volunteers" ||
      viewParam === "database"
    ) {
      return "volunteers";
    }
    if (
      path.includes("project") ||
      viewParam === "projects" ||
      viewParam === "sync"
    ) {
      return "projects";
    }
    return "intake";
  };

  const [currentView, setCurrentView] = useState(getViewFromUrl);

  const navigateTo = (view, path) => {
    window.history.pushState({}, "", path);
    setCurrentView(view);
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    const handlePopState = () => {
      setCurrentView(getViewFromUrl());
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  // 1. PUBLIC INTAKE FORM (Clean, standalone, zero admin presence)
  if (currentView === "intake") {
    return <VolunteerIntakeForm />;
  }

  // 2. ORGANIZER ADMIN CONSOLE (Guarded by Firebase Owner Authentication)
  return (
    <AdminAuthGuard>
      <div className="min-h-screen bg-[#F5F5F7] text-[#1D1D1F] flex flex-col font-sans">
        {/* Discreet Organizer Header */}
        <header className="bg-white border-b border-[#E5E5EA] sticky top-0 z-40 shadow-xs">
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="font-bold text-sm tracking-tight text-[#1D1D1F]">
                CTSJ Organizer Console
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => navigateTo("volunteers", "/admin/volunteers")}
                className={`px-3 py-1.5 rounded-xl font-medium transition ${
                  currentView === "volunteers"
                    ? "bg-[#1D1D1F] text-white shadow-xs"
                    : "text-[#86868B] hover:text-[#1D1D1F]"
                }`}
              >
                👥 Volunteers Database
              </button>
              <button
                type="button"
                onClick={() => navigateTo("projects", "/admin/projects")}
                className={`px-3 py-1.5 rounded-xl font-medium transition ${
                  currentView === "projects"
                    ? "bg-[#1D1D1F] text-white shadow-xs"
                    : "text-[#86868B] hover:text-[#1D1D1F]"
                }`}
              >
                📁 Projects Hub
              </button>
              <button
                type="button"
                onClick={() => navigateTo("intake", "/")}
                className="ml-2 px-3 py-1.5 bg-[#F2F2F7] hover:bg-[#E5E5EA] text-[#1D1D1F] rounded-xl font-semibold transition"
              >
                ↗ Public Form
              </button>
            </div>
          </div>
        </header>

        {/* Organizer Views */}
        <main className="flex-1">
          {currentView === "volunteers" && <VolunteerDatabase />}
          {currentView === "projects" && <ProjectsHub />}
        </main>

        {/* Admin Footer */}
        <footer className="py-6 text-center text-xs text-[#86868B] border-t border-[#E5E5EA] bg-white">
          Civic Tech Saint John &bull; Organizer Console &bull; Connected to Cloud Firestore
        </footer>
      </div>
    </AdminAuthGuard>
  );
}

export default App;
