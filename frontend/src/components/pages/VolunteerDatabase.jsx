import { useState, useEffect, useMemo, useRef } from "react";
import { getAllVolunteers } from "@/services/retrievalService";

export default function VolunteerDatabase() {
  const [volunteers, setVolunteers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCity, setSelectedCity] = useState("All");
  const [selectedSkillFilter, setSelectedSkillFilter] = useState("All");
  const [selectedIds, setSelectedIds] = useState(new Set());

  const headerCheckboxRef = useRef(null);

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      const data = await getAllVolunteers();
      setVolunteers(data);
      setLoading(false);
    }
    loadData();
  }, []);

  // Compute unique cities and skills for filter dropdowns
  const allCities = useMemo(() => {
    const set = new Set();
    volunteers.forEach((v) => {
      if (v.city) set.add(v.city);
    });
    return Array.from(set).sort();
  }, [volunteers]);

  const allSkills = useMemo(() => {
    const set = new Set();
    volunteers.forEach((v) => {
      (v.skills || []).forEach((s) => set.add(s));
    });
    return Array.from(set).sort();
  }, [volunteers]);

  // Filter volunteers based on search and dropdowns
  const filteredVolunteers = useMemo(() => {
    return volunteers.filter((v) => {
      const q = searchQuery.toLowerCase().trim();
      const name = `${v.firstName || ""} ${v.lastName || ""}`.toLowerCase();
      const email = (v.email || "").toLowerCase();
      const skillsStr = (v.skills || []).join(" ").toLowerCase();

      const matchesSearch =
        !q || name.includes(q) || email.includes(q) || skillsStr.includes(q);

      const matchesCity = selectedCity === "All" || v.city === selectedCity;
      const matchesSkill =
        selectedSkillFilter === "All" ||
        (v.skills || []).includes(selectedSkillFilter);

      return matchesSearch && matchesCity && matchesSkill;
    });
  }, [volunteers, searchQuery, selectedCity, selectedSkillFilter]);

  // Selection states for filtered rows
  const allFilteredSelected = useMemo(() => {
    return (
      filteredVolunteers.length > 0 &&
      filteredVolunteers.every((v) => selectedIds.has(v.id || v.email))
    );
  }, [filteredVolunteers, selectedIds]);

  const someFilteredSelected = useMemo(() => {
    return (
      filteredVolunteers.some((v) => selectedIds.has(v.id || v.email)) &&
      !allFilteredSelected
    );
  }, [filteredVolunteers, selectedIds, allFilteredSelected]);

  // Update indeterminate state on header checkbox
  useEffect(() => {
    if (headerCheckboxRef.current) {
      headerCheckboxRef.current.indeterminate = someFilteredSelected;
    }
  }, [someFilteredSelected]);

  // Toggle single row selection
  const toggleSelectOne = (id) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  // Toggle select all filtered
  const toggleSelectAllFiltered = () => {
    if (allFilteredSelected) {
      // Deselect filtered
      setSelectedIds((prev) => {
        const next = new Set(prev);
        filteredVolunteers.forEach((v) => next.delete(v.id || v.email));
        return next;
      });
    } else {
      // Select all filtered
      setSelectedIds((prev) => {
        const next = new Set(prev);
        filteredVolunteers.forEach((v) => next.add(v.id || v.email));
        return next;
      });
    }
  };

  const selectAllFiltered = () => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      filteredVolunteers.forEach((v) => next.add(v.id || v.email));
      return next;
    });
  };

  const deselectAll = () => {
    setSelectedIds(new Set());
  };

  // CSV Export logic (supports selected rows or all filtered rows)
  const exportCASLList = () => {
    const targetVolunteers =
      selectedIds.size > 0
        ? volunteers.filter((v) => selectedIds.has(v.id || v.email))
        : filteredVolunteers;

    if (targetVolunteers.length === 0) {
      alert("No volunteers available to export.");
      return;
    }

    const headers = [
      "First Name",
      "Last Name",
      "Email Address",
      "Phone",
      "Role",
      "City",
      "Skills",
      "Availability Days",
      "Availability Slots",
      "Availability Hours",
      "CASL Consent Status",
      "Consent Date",
    ];

    const rows = targetVolunteers.map((v) => [
      `"${v.firstName || ""}"`,
      `"${v.lastName || ""}"`,
      `"${v.email || ""}"`,
      `"${v.tel || ""}"`,
      `"${v.role || "Volunteer"}"`,
      `"${v.city || "Saint John, NB"}"`,
      `"${(v.skills || []).join(", ")}"`,
      `"${(v.availability?.days || []).join(", ") || "Flexible"}"`,
      `"${Object.entries(v.availability?.slots || {})
        .map(([day, slots]) => `${day}: ${slots.join("/")}`)
        .join("; ") || "All times"}"`,
      `"${v.availability?.hoursPerWeek || "1-3 hrs"}"`,
      v.consent?.caslEmailOptIn ? '"Express Opt-In"' : '"Implicit / Pending"',
      `"${v.consent?.consentTimestamp || new Date().toISOString()}"`,
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute(
      "download",
      `ctsj_volunteers_export_${new Date().toISOString().slice(0, 10)}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      {/* Top Header Card */}
      <div className="bg-white border border-[#E5E5EA] rounded-3xl p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xl">👥</span>
            <h1 className="text-xl font-bold text-[#1D1D1F]">
              CTSJ Volunteer Talent Database
            </h1>
          </div>
          <p className="text-xs text-[#86868B] mt-1">
            {volunteers.length} Active Community Volunteers &bull; Live Cloud Firestore
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={exportCASLList}
            className="px-4 py-2.5 bg-[#0071E3] text-white text-xs font-semibold rounded-xl hover:bg-[#0077ED] active:scale-95 transition shadow-sm flex items-center gap-1.5"
          >
            <span>✉️</span>
            {selectedIds.size > 0
              ? `Export Selected (${selectedIds.size}) to CSV`
              : `Export All Filtered (${filteredVolunteers.length}) to CSV`}
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white border border-[#E5E5EA] rounded-2xl p-4 shadow-sm flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex flex-1 min-w-[240px] items-center gap-2 bg-[#FBFBFD] border border-[#E5E5EA] rounded-xl px-3 py-2">
          <span>🔍</span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by volunteer name, email, or skill..."
            className="w-full bg-transparent focus:outline-none text-[#1D1D1F] placeholder-[#86868B]"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="text-[#86868B] hover:text-[#1D1D1F]"
            >
              ✕
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            className="bg-[#FBFBFD] border border-[#E5E5EA] rounded-xl px-3 py-2 text-xs text-[#1D1D1F] focus:outline-none"
          >
            <option value="All">All Cities</option>
            {allCities.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <select
            value={selectedSkillFilter}
            onChange={(e) => setSelectedSkillFilter(e.target.value)}
            className="bg-[#FBFBFD] border border-[#E5E5EA] rounded-xl px-3 py-2 text-xs text-[#1D1D1F] focus:outline-none"
          >
            <option value="All">All Skills</option>
            {allSkills.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <span className="text-xs text-[#86868B] font-medium w-full md:w-auto text-right">
          Showing {filteredVolunteers.length} of {volunteers.length}
        </span>
      </div>

      {/* Selection Action Banner (appears when rows are selected) */}
      {selectedIds.size > 0 && (
        <div className="bg-[#EBF3FF] border border-[#B9E0FF] rounded-2xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs animate-fadeIn">
          <div className="flex items-center gap-2 text-[#0071E3] font-semibold">
            <span>✓</span>
            <span>
              {selectedIds.size} volunteer{selectedIds.size > 1 ? "s" : ""}{" "}
              selected
            </span>
          </div>

          <div className="flex items-center gap-2">
            {!allFilteredSelected && (
              <button
                type="button"
                onClick={selectAllFiltered}
                className="px-2.5 py-1 bg-white border border-[#B9E0FF] text-[#0071E3] font-medium rounded-lg hover:bg-[#F2F7FF] transition"
              >
                Select all {filteredVolunteers.length} filtered
              </button>
            )}
            <button
              type="button"
              onClick={deselectAll}
              className="px-2.5 py-1 bg-white border border-[#E5E5EA] text-[#86868B] hover:text-[#1D1D1F] font-medium rounded-lg transition"
            >
              Clear selection
            </button>
            <button
              type="button"
              onClick={exportCASLList}
              className="px-3 py-1 bg-[#0071E3] text-white font-semibold rounded-lg hover:bg-[#0077ED] transition shadow-xs"
            >
              Export Selected ({selectedIds.size})
            </button>
          </div>
        </div>
      )}

      {/* Table Card */}
      <div className="bg-white border border-[#E5E5EA] rounded-3xl overflow-hidden shadow-sm">
        {loading ? (
          <div className="py-16 text-center text-sm text-[#86868B]">
            Loading volunteers from Cloud Firestore...
          </div>
        ) : filteredVolunteers.length === 0 ? (
          <div className="py-16 text-center text-sm text-[#86868B]">
            No volunteers matched your current filters.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FBFBFD] border-b border-[#E5E5EA] text-[#86868B] uppercase font-semibold text-[11px] tracking-wider">
                <tr>
                  <th className="py-3 px-4">
                    <label className="inline-flex items-center gap-2.5 cursor-pointer text-[#1D1D1F] normal-case font-bold hover:text-[#0071E3] transition">
                      <input
                        ref={headerCheckboxRef}
                        type="checkbox"
                        checked={allFilteredSelected}
                        onChange={toggleSelectAllFiltered}
                        className="w-4 h-4 rounded text-[#0071E3] focus:ring-[#0071E3] border-[#E5E5EA] cursor-pointer"
                      />
                      <span>Select All</span>
                    </label>
                  </th>
                  <th className="py-3 px-4">Role</th>
                  <th className="py-3 px-4">City</th>
                  <th className="py-3 px-4">Skills (Tags)</th>
                  <th className="py-3 px-4">Availability</th>
                  <th className="py-3 px-4">CASL Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F2F2F7]">
                {filteredVolunteers.map((v) => {
                  const rowId = v.id || v.email;
                  const isSelected = selectedIds.has(rowId);
                  return (
                    <tr
                      key={rowId}
                      onClick={() => toggleSelectOne(rowId)}
                      className={`cursor-pointer transition ${
                        isSelected
                          ? "bg-[#F5F9FF] border-l-4 border-l-[#0071E3]"
                          : "hover:bg-[#F9F9FB]"
                      }`}
                    >
                      <td
                        className="py-3.5 px-4"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <label className="flex items-start gap-3 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => toggleSelectOne(rowId)}
                            className="mt-0.5 w-4 h-4 rounded text-[#0071E3] focus:ring-[#0071E3] border-[#E5E5EA] cursor-pointer shrink-0"
                          />
                          <div>
                            <div className="font-semibold text-sm text-[#1D1D1F] hover:text-[#0071E3] transition">
                              {v.firstName || "Contributor"} {v.lastName || ""}
                            </div>
                            <div className="text-xs text-[#86868B] font-mono">
                              {v.email}
                            </div>
                            {v.tel && (
                              <div className="text-[11px] text-[#86868B] font-mono mt-0.5">
                                📞 {v.tel}
                              </div>
                            )}
                          </div>
                        </label>
                      </td>
                      <td className="py-3.5 px-4 text-[#1D1D1F]">
                        <span className="inline-block px-2.5 py-1 bg-[#F2F2F7] text-[#1D1D1F] rounded-lg text-xs font-semibold">
                          {v.role || "Volunteer"}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-[#1D1D1F] font-medium">
                        {v.city || "Saint John, NB"}
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="flex flex-wrap gap-1 max-w-sm">
                          {(v.skills || []).map((skill) => (
                            <span
                              key={skill}
                              className="px-2 py-0.5 bg-[#EBF3FF] text-[#0071E3] rounded-md text-[11px] font-medium"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-[#48484A]">
                        <div className="font-semibold text-xs text-[#1D1D1F]">
                          {(v.availability?.days || []).join(", ") || "Flexible"}
                        </div>
                        {v.availability?.slots &&
                          Object.keys(v.availability.slots).length > 0 && (
                            <div className="text-[11px] text-[#0071E3] mt-0.5">
                              {Object.entries(v.availability.slots)
                                .map(
                                  ([day, slots]) =>
                                    `${day}: ${(slots || []).join("/")}`
                                )
                                .join(" • ")}
                            </div>
                          )}
                        <div className="text-[11px] text-[#86868B] mt-0.5">
                          ⏱ {v.availability?.hoursPerWeek || "1-3 hrs/wk"}
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        {v.consent?.caslEmailOptIn ? (
                          <span className="inline-flex items-center gap-1 text-emerald-600 font-semibold bg-emerald-50 px-2 py-1 rounded-md text-[11px]">
                            ✓ Express Opt-In
                          </span>
                        ) : (
                          <span className="text-[#86868B] text-[11px]">
                            Pending
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
