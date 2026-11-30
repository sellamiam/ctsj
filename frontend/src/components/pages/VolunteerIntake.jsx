import { useState, useEffect, useRef, useMemo, useCallback } from "react";
import {
  SKILL_TAXONOMY,
  parseSkillsFromText,
  searchSkills,
} from "./skills_parser";
import LOGO from "../Logo";
import { createSubmission } from "@/services/submissionService";
import { getVolunteersByEmail } from "@/services/retrievalService";
import { getEmailDomainSuggestions } from "@/constants/emailDomains";
import SubmittedPage from "./SubmittedPage";

/**
 * Civic Tech Saint John (CTSJ) - Clean Minimalist Intake Form
 * Designed with clean, minimalist UI principles:
 * - Neutral soft background (#F5F5F7), pure white elevated card (#FFFFFF)
 * - San Francisco / Inter typography, hairline 1px borders (#E5E5EA)
 * - Interactive Skill Autocomplete with individual '✕' deletion chips
 * - Understated, non-tacky availability toggles and inputs
 */

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const SLOTS = ["Morning", "Afternoon", "Evening"];
const CITIES = [
  "Saint John, NB",
  "Rothesay, NB",
  "Quispamsis, NB",
  "Grand Bay-Westfield, NB",
  "Hampton, NB",
  "Fredericton, NB",
  "Moncton, NB",
  "Other / Remote",
];

export function formatPhoneNumber(value, previousValue = "") {
  if (!value) return "";
  const isDeleting = previousValue && value.length < previousValue.length;
  const digits = value.replace(/\D/g, "");
  if (!digits) return "";

  // If user enters leading 1 (North American country code)
  if (digits.length > 10 && digits.startsWith("1")) {
    const trimmed = digits.slice(1, 11);
    if (trimmed.length < 3) return "1-" + trimmed;
    if (trimmed.length === 3) return isDeleting ? "1-" + trimmed : "1-" + trimmed + "-";
    if (trimmed.length < 6) return "1-" + trimmed.slice(0, 3) + "-" + trimmed.slice(3);
    if (trimmed.length === 6) return isDeleting ? "1-" + trimmed.slice(0, 3) + "-" + trimmed.slice(3) : "1-" + trimmed.slice(0, 3) + "-" + trimmed.slice(3) + "-";
    return "1-" + trimmed.slice(0, 3) + "-" + trimmed.slice(3, 6) + "-" + trimmed.slice(6, 10);
  }

  // 10 digits or fewer
  const trimmed = digits.slice(0, 10);
  if (trimmed.length < 3) return trimmed;
  if (trimmed.length === 3) return isDeleting ? trimmed : trimmed + "-";
  if (trimmed.length < 6) return trimmed.slice(0, 3) + "-" + trimmed.slice(3);
  if (trimmed.length === 6) return isDeleting ? trimmed.slice(0, 3) + "-" + trimmed.slice(3) : trimmed.slice(0, 3) + "-" + trimmed.slice(3) + "-";
  return trimmed.slice(0, 3) + "-" + trimmed.slice(3, 6) + "-" + trimmed.slice(6, 10);
}

export default function VolunteerIntakeForm({ kioskMode = false }) {
  // Mandatory fields
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(false);

  // Optional fields
  const [tel, setTel] = useState("");
  const [role, setRole] = useState("Volunteer");
  const [city, setCity] = useState("Saint John, NB");
  const [selectedSkills, setSelectedSkills] = useState(["Community Outreach"]);
  const [availability, setAvailability] = useState({
    days: ["Tue"],
    slots: { Tue: ["Evening"] },
    hoursPerWeek: "1-3 hrs",
  });
  const [caslEmailOptIn, setCaslEmailOptIn] = useState(false);

  // UI state
  const [isExistingUser, setIsExistingUser] = useState(false);
  const [isEmailDropdownOpen, setIsEmailDropdownOpen] = useState(false);
  const [emailHighlightedIdx, setEmailHighlightedIdx] = useState(0);
  const [skillQuery, setSkillQuery] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [showBioModal, setShowBioModal] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState(false);
  const [bioText, setBioText] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [kioskCountdown, setKioskCountdown] = useState(10);

  const autocompleteRef = useRef(null);
  const emailContainerRef = useRef(null);
  const skillInputRef = useRef(null);
  const phoneInputRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (
        autocompleteRef.current &&
        !autocompleteRef.current.contains(event.target)
      ) {
        setIsDropdownOpen(false);
      }
      if (
        emailContainerRef.current &&
        !emailContainerRef.current.contains(event.target)
      ) {
        setIsEmailDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, []);

  // Compute email domain suggestions
  const emailDomainSuggestions = useMemo(() => {
    return getEmailDomainSuggestions(email, 10);
  }, [email]);

  // Handle skill search autocomplete
  const skillSuggestions = useMemo(() => {
    if (skillQuery.trim().length === 0) return [];
    return searchSkills(skillQuery).filter(
      (s) => !selectedSkills.includes(s.label),
    );
  }, [skillQuery, selectedSkills]);

  // Email profile lookup helper
  const lookupEmailProfile = async (targetEmail) => {
    const clean = (targetEmail || "").toLowerCase().trim();
    if (!clean || !clean.includes("@")) return;

    try {
      const profiles = await getVolunteersByEmail(clean);
      if (profiles && profiles.length > 0) {
        const profile = profiles[0];
        setIsExistingUser(true);
        if (profile.firstName) setFirstName(profile.firstName);
        if (profile.lastName) setLastName(profile.lastName);
        if (profile.tel) setTel(formatPhoneNumber(profile.tel));
        if (profile.role) setRole(profile.role);
        if (profile.city) setCity(profile.city);
        if (profile.skills?.length) setSelectedSkills(profile.skills);
        if (profile.availability) setAvailability(profile.availability);
      } else {
        setIsExistingUser(false);
      }
    } catch (err) {
      console.log("Email check notice:", err);
    }
  };

  // Handle on-blur email lookup
  const handleEmailBlur = async () => {
    lookupEmailProfile(email);
  };

  // Handle autocomplete domain selection
  const handleSelectEmailDomain = (domain) => {
    const { prefix } = getEmailDomainSuggestions(email);
    const fullEmail = `${prefix}@${domain}`;
    setEmail(fullEmail);
    setIsEmailDropdownOpen(false);
    setEmailHighlightedIdx(0);
    lookupEmailProfile(fullEmail);

    // Smoothly focus and scroll phone input into view
    setTimeout(() => {
      if (phoneInputRef.current) {
        phoneInputRef.current.focus();
        phoneInputRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }, 15);
  };

  // Keyboard navigation for email autocomplete
  const handleEmailKeyDown = (e) => {
    if (!isEmailDropdownOpen || emailDomainSuggestions.matches.length === 0) {
      if (e.key === "@") {
        setIsEmailDropdownOpen(true);
      }
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setEmailHighlightedIdx((prev) =>
        prev < emailDomainSuggestions.matches.length - 1 ? prev + 1 : 0
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setEmailHighlightedIdx((prev) =>
        prev > 0 ? prev - 1 : emailDomainSuggestions.matches.length - 1
      );
    } else if (e.key === "Enter" || e.key === "Tab") {
      if (emailDomainSuggestions.matches[emailHighlightedIdx]) {
        e.preventDefault();
        handleSelectEmailDomain(emailDomainSuggestions.matches[emailHighlightedIdx]);
      }
    } else if (e.key === "Escape") {
      setIsEmailDropdownOpen(false);
    }
  };

  // Phone Number Formatter
  const handlePhoneChange = (e) => {
    let input = e.target.value;
    const isDeleting = tel && input.length < tel.length;

    // If user hit backspace on a trailing dash, also drop the preceding digit
    if (isDeleting && tel.endsWith("-") && input === tel.slice(0, -1)) {
      input = input.slice(0, -1);
    }

    setTel(formatPhoneNumber(input, tel));
  };

  // Add / Remove Skills
  const addSkill = (skillLabel) => {
    const trimmed = (skillLabel || "").trim();
    if (!trimmed) return;
    if (!selectedSkills.includes(trimmed)) {
      setSelectedSkills([...selectedSkills, trimmed]);
    }
    setSkillQuery("");
    setIsDropdownOpen(false);

    // Keep cursor on the skill field so user can continuously enter the next skill
    setTimeout(() => {
      skillInputRef.current?.focus();
    }, 10);
  };

  const removeSkill = (skillLabel) => {
    setSelectedSkills(selectedSkills.filter((s) => s !== skillLabel));
  };

  // Extract from bio
  const handleBioExtract = () => {
    const extracted = parseSkillsFromText(bioText);
    const newLabels = extracted.map((k) => (SKILL_TAXONOMY[k]?.label || k));
    const merged = Array.from(new Set([...selectedSkills, ...newLabels]));
    setSelectedSkills(merged);
    setShowBioModal(false);
    setBioText("");
  };

  // Toggle Day / Slot
  const toggleDay = (day) => {
    const days = availability.days.includes(day)
      ? availability.days.filter((d) => d !== day)
      : [...availability.days, day];
    setAvailability({ ...availability, days });
  };

  const toggleSlot = (slot) => {
    const allHaveSlot = availability.days.every((day) =>
      (availability.slots[day] || []).includes(slot),
    );
    const slots = { ...availability.slots };
    availability.days.forEach((day) => {
      const current = slots[day] || [];
      slots[day] = allHaveSlot
        ? current.filter((s) => s !== slot)
        : Array.from(new Set([...current, slot]));
    });
    setAvailability({ ...availability, slots });
  };

  // Submit Handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !firstName || !lastName || !termsAccepted) return;

    const data = {
      email: email.toLowerCase().trim(),
      firstName,
      lastName,
      termsAccepted,
      tel,
      role,
      city,
      availability,
      skills: selectedSkills,
      caslEmailOptIn,
      bioRawText: bioText,
    };

    console.log(data);

    setSubmitError("");
    setSubmitting(true);
    try {
      await createSubmission(data);
      setSubmitted(true);
    } catch (err) {
      setSubmitError(err.message || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = useCallback(() => {
    setEmail("");
    setFirstName("");
    setLastName("");
    setTel("");
    setRole("Volunteer");
    setCity("Saint John, NB");
    setSelectedSkills([]);
    setAvailability({ days: [], slots: {}, hoursPerWeek: "" });
    setTermsAccepted(false);
    setCaslEmailOptIn(false);
    setIsExistingUser(false);
    setSkillQuery("");
    setBioText("");
    setShowBioModal(false);
    setSubmitError("");
    setSubmitted(false);
    setKioskCountdown(10);
  }, []);

  // Kiosk Auto-Reset
  useEffect(() => {
    if (!submitted || !kioskMode) return;
    const timeout = setTimeout(() => {
      if (kioskCountdown <= 1) {
        handleReset();
      } else {
        setKioskCountdown(kioskCountdown - 1);
      }
    }, 1000);
    return () => clearTimeout(timeout);
  }, [submitted, kioskMode, kioskCountdown, handleReset]);

  if (submitted) {
    return (
      <SubmittedPage
        firstName={firstName}
        isExistingUser={isExistingUser}
        kioskMode={kioskMode}
        kioskCountdown={kioskCountdown}
        onReset={handleReset}
      />
    );
    //     firstName = "",
    // isExistingUser = false,
    // kioskMode = false,
    // kioskCountdown = 10,
    // onReset = () => {},
  }

  return (
    <div className="min-h-screen bg-[#F5F5F7] py-12 px-4 sm:px-6 font-sans antialiased text-[#1D1D1F]">
      <div className="max-w-3xl mx-auto">
        {/* Minimalist header with Official CTSJ Logo */}
        <LOGO />
        {/* Existing User Notification */}
        {isExistingUser && (
          <div className="mb-6 p-4 bg-white rounded-2xl border border-[#0071E3]/20 shadow-sm flex items-start gap-3 transition-all animate-fadeIn">
            <span className="text-[#0071E3] text-lg mt-0.5">ℹ</span>
            <div className="text-sm">
              <p className="font-medium text-[#1D1D1F]">
                Existing profile recognized
              </p>
              <p className="text-[#86868B] text-xs mt-0.5">
                We've loaded your current skills and availability. Review or
                update anything below, then submit to save.
              </p>
            </div>
          </div>
        )}

        {/* Main Form Card */}
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl p-6 sm:p-10 border border-[#E5E5EA] shadow-sm space-y-8"
        >
          {/* SECTION 1: Identity & Contact */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#86868B] mb-4">
              Your Information
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Email Address with Domain Autocomplete */}
              <div className="relative" ref={emailContainerRef}>
                <label className="block text-xs font-medium text-[#1D1D1F] mb-1.5">
                  Email Address <span className="text-[#0071E3]">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    const val = e.target.value;
                    setEmail(val);
                    setEmailHighlightedIdx(0);
                    // Open dropdown if user has typed @ or at least 2 chars
                    if (val.includes("@") || val.length >= 2) {
                      setIsEmailDropdownOpen(true);
                    } else {
                      setIsEmailDropdownOpen(false);
                    }
                  }}
                  onFocus={() => {
                    if (email.includes("@") || email.length >= 2) {
                      setIsEmailDropdownOpen(true);
                    }
                  }}
                  onKeyDown={handleEmailKeyDown}
                  onBlur={() => {
                    // Small delay to allow click/tap on dropdown item to register
                    setTimeout(() => {
                      setIsEmailDropdownOpen(false);
                    }, 200);
                    handleEmailBlur();
                  }}
                  placeholder="name@example.com"
                  autoComplete="email"
                  className="w-full px-3.5 py-2.5 bg-[#FBFBFD] border border-[#E5E5EA] rounded-xl text-sm text-[#1D1D1F] placeholder-[#86868B]/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0071E3]/30 focus:border-[#0071E3] transition"
                />

                {/* Autocomplete Dropdown */}
                {isEmailDropdownOpen && emailDomainSuggestions.matches.length > 0 && (
                  <div
                    className="absolute z-40 left-0 right-0 mt-1.5 bg-white border border-[#E5E5EA] rounded-2xl shadow-xl overflow-hidden max-h-60 overflow-y-auto animate-fadeIn"
                    onMouseDown={(e) => e.preventDefault()} // Prevents premature input blur
                  >
                    <div className="px-3 py-1.5 bg-[#FBFBFD] border-b border-[#E5E5EA] text-[10px] font-semibold uppercase tracking-wider text-[#86868B] flex items-center justify-between">
                      <span>Suggested Domains</span>
                      <span className="text-[9px] font-normal text-[#86868B]">Click or ↵ to complete</span>
                    </div>
                    {emailDomainSuggestions.matches.map((domain, idx) => {
                      const isHighlighted = idx === emailHighlightedIdx;
                      const completedAddr = `${emailDomainSuggestions.prefix}@${domain}`;
                      return (
                        <button
                          key={domain}
                          type="button"
                          onMouseDown={(e) => {
                            e.preventDefault();
                            handleSelectEmailDomain(domain);
                          }}
                          className={`w-full px-3.5 py-2.5 text-left text-xs flex items-center justify-between transition ${
                            isHighlighted
                              ? "bg-[#F2F7FF] text-[#0071E3] font-medium"
                              : "text-[#1D1D1F] hover:bg-[#F9F9FB]"
                          }`}
                        >
                          <div className="flex items-center gap-1.5 truncate">
                            <span className="text-[#86868B]">@</span>
                            <span className="font-semibold">{domain}</span>
                            <span className="text-[11px] text-[#86868B]/70 ml-1 hidden sm:inline truncate">
                              ({completedAddr})
                            </span>
                          </div>
                          <span className="text-[10px] text-[#0071E3] font-mono shrink-0 flex items-center gap-0.5">
                            <span>Next: Tel</span>
                            <span>→</span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-medium text-[#1D1D1F] mb-1.5">
                  Phone Number{" "}
                  <span className="text-xs text-[#86868B] font-normal">
                    (Optional)
                  </span>
                </label>
                <input
                  ref={phoneInputRef}
                  type="tel"
                  value={tel}
                  onChange={handlePhoneChange}
                  placeholder="506-555-0199"
                  maxLength={14}
                  className="w-full px-3.5 py-2.5 bg-[#FBFBFD] border border-[#E5E5EA] rounded-xl text-sm text-[#1D1D1F] placeholder-[#86868B]/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0071E3]/30 focus:border-[#0071E3] transition"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#1D1D1F] mb-1.5">
                  First Name <span className="text-[#0071E3]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="Jane"
                  className="w-full px-3.5 py-2.5 bg-[#FBFBFD] border border-[#E5E5EA] rounded-xl text-sm text-[#1D1D1F] placeholder-[#86868B]/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0071E3]/30 focus:border-[#0071E3] transition"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#1D1D1F] mb-1.5">
                  Last Name <span className="text-[#0071E3]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Doe"
                  className="w-full px-3.5 py-2.5 bg-[#FBFBFD] border border-[#E5E5EA] rounded-xl text-sm text-[#1D1D1F] placeholder-[#86868B]/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0071E3]/30 focus:border-[#0071E3] transition"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#1D1D1F] mb-1.5">
                  Community Role{" "}
                  <span className="text-xs text-[#86868B] font-normal">
                    (Optional)
                  </span>
                </label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#FBFBFD] border border-[#E5E5EA] rounded-xl text-sm text-[#1D1D1F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0071E3]/30 focus:border-[#0071E3] transition"
                >
                  <option value="Volunteer">Volunteer</option>
                  <option value="Advocate">Community Advocate</option>
                  <option value="Ambassador">Ambassador</option>
                  <option value="Project Lead">Project Lead</option>
                  <option value="General Member">Attendee / Member</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#1D1D1F] mb-1.5">
                  Municipality / City{" "}
                  <span className="text-xs text-[#86868B] font-normal">
                    (Optional)
                  </span>
                </label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#FBFBFD] border border-[#E5E5EA] rounded-xl text-sm text-[#1D1D1F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0071E3]/30 focus:border-[#0071E3] transition"
                >
                  {CITIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <hr className="border-[#F2F2F7]" />

          {/* SECTION 2: Skills with Autocomplete & 'X' Delete Chips */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[#86868B]">
                Skills & Experience{" "}
                <span className="text-xs font-normal lowercase">
                  (optional)
                </span>
              </h2>
              <button
                type="button"
                onClick={() => setShowBioModal(true)}
                className="text-xs font-medium text-[#0071E3] hover:underline cursor-pointer"
              >
                Paste bio to extract skills
              </button>
            </div>

            {/* Selected Chips */}
            <div className="flex flex-wrap gap-2 mb-3 min-h-[38px] p-2 bg-[#FBFBFD] border border-[#E5E5EA] rounded-2xl">
              {selectedSkills.length === 0 ? (
                <span className="text-xs text-[#86868B]/70 py-1 px-2 font-normal">
                  No skills selected yet. Type below to search or paste your
                  summary.
                </span>
              ) : (
                selectedSkills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1.5 px-3 py-1 bg-white border border-[#E5E5EA] text-[#1D1D1F] text-xs font-medium rounded-full shadow-2xs group"
                  >
                    {skill}
                    <button
                      type="button"
                      onClick={() => removeSkill(skill)}
                      className="w-3.5 h-3.5 rounded-full flex items-center justify-center text-[#86868B] hover:text-[#1D1D1F] hover:bg-[#F2F2F7] transition"
                      title="Remove skill"
                    >
                      ✕
                    </button>
                  </span>
                ))
              )}
            </div>

            {/* Autocomplete Search Input */}
            <div className="relative" ref={autocompleteRef}>
              <div className="flex gap-2">
                <input
                  ref={skillInputRef}
                  type="text"
                  value={skillQuery}
                  onFocus={() => setIsDropdownOpen(true)}
                  onChange={(e) => {
                    setSkillQuery(e.target.value);
                    setIsDropdownOpen(true);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      const trimmed = skillQuery.trim();
                      if (trimmed.length > 0) {
                        const topMatch = skillSuggestions[0];
                        if (
                          topMatch &&
                          topMatch.label.toLowerCase() === trimmed.toLowerCase()
                        ) {
                          addSkill(topMatch.label);
                        } else {
                          addSkill(trimmed);
                        }
                      }
                    }
                  }}
                  placeholder="Type a skill or role (e.g. Consulting, Accounting, Hairdressing, Coding)..."
                  className="flex-1 px-3.5 py-2.5 bg-[#FBFBFD] border border-[#E5E5EA] rounded-xl text-sm text-[#1D1D1F] placeholder-[#86868B]/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0071E3]/30 focus:border-[#0071E3] transition"
                />
                {skillQuery.trim().length > 0 && (
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => {
                      const trimmed = skillQuery.trim();
                      if (trimmed.length > 0) {
                        const topMatch = skillSuggestions[0];
                        if (
                          topMatch &&
                          topMatch.label.toLowerCase() === trimmed.toLowerCase()
                        ) {
                          addSkill(topMatch.label);
                        } else {
                          addSkill(trimmed);
                        }
                      }
                    }}
                    className="px-4 py-2.5 bg-[#0071E3] text-white rounded-xl text-sm font-semibold hover:bg-[#0077ED] active:scale-95 transition shrink-0 shadow-sm"
                  >
                    Add
                  </button>
                )}
              </div>

              {/* Floating Dropdown */}
              {isDropdownOpen && skillQuery.trim().length > 0 && (
                <div className="absolute left-0 right-0 mt-1.5 bg-white border border-[#E5E5EA] rounded-2xl shadow-xl z-50 overflow-hidden max-h-64 overflow-y-auto divide-y divide-[#F2F2F7]">
                  {/* Option to add custom skill if not already selected */}
                  {!selectedSkills.includes(skillQuery.trim()) && (
                    <button
                      type="button"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => addSkill(skillQuery.trim())}
                      className="w-full px-4 py-3 text-left text-sm bg-[#F5F9FF] hover:bg-[#EBF3FF] flex items-center justify-between text-[#0071E3] font-medium transition"
                    >
                      <span className="flex items-center gap-1.5">
                        <span className="text-base font-bold">+</span> Add &ldquo;{skillQuery.trim()}&rdquo;
                      </span>
                      <span className="text-xs text-[#0071E3] bg-white border border-[#B8D7FF] px-2 py-0.5 rounded-md font-medium">
                        Custom Skill
                      </span>
                    </button>
                  )}

                  {/* Taxonomy matches */}
                  {skillSuggestions.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => addSkill(item.label)}
                      className="w-full px-4 py-2.5 text-left text-sm hover:bg-[#F5F5F7] flex items-center justify-between text-[#1D1D1F] transition"
                    >
                      <span className="font-medium">{item.label}</span>
                      <span className="text-xs text-[#86868B] bg-[#F2F2F7] px-2 py-0.5 rounded-md font-normal">
                        {item.category}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <hr className="border-[#F2F2F7]" />

          {/* SECTION 3: Minimalist Availability Selector */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#86868B] mb-3">
              Availability{" "}
              <span className="text-xs font-normal lowercase">(optional)</span>
            </h2>

            {/* Day Segmented Controls */}
            <div className="flex flex-wrap gap-1.5 mb-4">
              {DAYS.map((day) => {
                const selected = availability.days.includes(day);
                return (
                  <button
                    key={day}
                    type="button"
                    onClick={() => toggleDay(day)}
                    className={`px-3.5 py-1.5 text-xs font-medium rounded-xl transition-all ${
                      selected
                        ? "bg-[#1D1D1F] text-white shadow-2xs"
                        : "bg-[#FBFBFD] text-[#86868B] border border-[#E5E5EA] hover:text-[#1D1D1F]"
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>

            {/* Time Slot Toggle for active days */}
            {availability.days.length > 0 && (
              <div className="p-4 bg-[#FBFBFD] border border-[#E5E5EA] rounded-2xl space-y-3">
                <span className="text-xs text-[#86868B] block font-medium">
                  Select preferred time slots for chosen days:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {SLOTS.map((slot) => {
                    const isSelected = availability.days.some((day) =>
                      (availability.slots[day] || []).includes(slot),
                    );
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => toggleSlot(slot)}
                        className={`py-2 px-3 rounded-xl text-xs font-medium border text-center transition ${
                          isSelected
                            ? "bg-[#0071E3] border-[#0071E3] text-white"
                            : "bg-white border-[#E5E5EA] text-[#1D1D1F] hover:bg-[#F5F5F7]"
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <hr className="border-[#F2F2F7]" />

          {/* SECTION 4: Consent & Submission */}
          <div className="space-y-4">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                required
                checked={termsAccepted}
                onChange={(e) => setTermsAccepted(e.target.checked)}
                className="mt-0.5 w-4 h-4 rounded text-[#0071E3] focus:ring-[#0071E3] border-[#E5E5EA]"
              />
              <span className="text-xs text-[#86868B] leading-relaxed">
                I agree to the{" "}
                <button
                  type="button"
                  onClick={() => setShowTermsModal(true)}
                  className="text-[#0071E3] hover:text-[#0077ED] font-medium underline inline p-0 bg-transparent border-0 cursor-pointer text-xs"
                >
                  Volunteer Terms & Community Guidelines
                </button>{" "}
                <span className="text-[#0071E3]">*</span>
              </span>
            </label>

            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={caslEmailOptIn}
                onChange={(e) => setCaslEmailOptIn(e.target.checked)}
                className="mt-0.5 w-4 h-4 rounded text-[#0071E3] focus:ring-[#0071E3] border-[#E5E5EA]"
              />
              <span className="text-xs text-[#86868B] leading-relaxed">
                I consent to receive occasional emails regarding project calls,
                meetups, and workshops (CASL compliant, unsubscribe anytime).
              </span>
            </label>

            {/* Submit Button anchored at the bottom (Full Width on Mobile & Desktop) */}
            <div className="pt-4 border-t border-[#F2F2F7]">
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 px-8 bg-[#0071E3] hover:bg-[#0077ED] text-white text-base font-medium rounded-2xl shadow-sm hover:shadow transition-all active:scale-[0.99] disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
              >
                {submitting ? (
                  <span>Saving to Roster...</span>
                ) : isExistingUser ? (
                  <span>Update Profile</span>
                ) : (
                  <span>Submit Profile</span>
                )}
              </button>
              {submitError && (
                <p className="text-center text-xs text-[#C62828] mt-2.5 font-medium">
                  {submitError}
                </p>
              )}
              <p className="text-center text-xs text-[#86868B] mt-2.5 font-normal">
                Your contact details are encrypted and will never be shared
                publicly.
              </p>
            </div>
          </div>
        </form>

        {/* Bio Extraction Modal */}
        {showBioModal && (
          <div className="fixed inset-0 bg-black/30 backdrop-blur-xs flex items-center justify-center p-4 z-50">
            <div className="bg-white max-w-lg w-full rounded-3xl p-6 border border-[#E5E5EA] shadow-xl space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold text-[#1D1D1F]">
                  Paste Bio or Resume
                </h3>
                <button
                  onClick={() => setShowBioModal(false)}
                  className="text-sm text-[#86868B] hover:text-[#1D1D1F]"
                >
                  ✕
                </button>
              </div>
              <p className="text-xs text-[#86868B]">
                Paste a short bio, LinkedIn summary, or bullet points. We’ll
                automatically extract relevant technical and community skills.
              </p>
              <textarea
                rows={5}
                value={bioText}
                onChange={(e) => setBioText(e.target.value)}
                placeholder="e.g. Front-end developer with React, Python, and UI/UX design experience. Passionate about community mapping..."
                className="w-full p-3.5 bg-[#FBFBFD] border border-[#E5E5EA] rounded-xl text-xs text-[#1D1D1F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0071E3]/30"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowBioModal(false)}
                  className="px-4 py-2 text-xs font-medium text-[#86868B] hover:text-[#1D1D1F]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleBioExtract}
                  className="px-5 py-2 bg-[#1D1D1F] text-white text-xs font-medium rounded-xl hover:bg-black transition"
                >
                  Extract Skills
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Volunteer Terms & Community Guidelines Modal */}
        {showTermsModal && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
            <div className="bg-white max-w-xl w-full max-h-[85vh] rounded-3xl p-6 border border-[#E5E5EA] shadow-2xl flex flex-col space-y-4">
              <div className="flex items-center justify-between border-b border-[#F2F2F7] pb-3">
                <h3 className="text-base sm:text-lg font-semibold text-[#1D1D1F]">
                  Volunteer Terms & Community Guidelines
                </h3>
                <button
                  type="button"
                  onClick={() => setShowTermsModal(false)}
                  className="text-sm text-[#86868B] hover:text-[#1D1D1F] p-1.5 rounded-lg hover:bg-[#F2F2F7] transition"
                >
                  ✕
                </button>
              </div>

              <div className="overflow-y-auto space-y-4 text-xs text-[#48484A] leading-relaxed pr-1">
                <div className="bg-[#F5F9FF] p-3.5 rounded-2xl border border-[#D0E2FF] text-[#0071E3] font-medium">
                  Civic Tech Saint John (CTSJ) is a volunteer-driven grassroots collective. We build open-source tools and digital solutions for Greater Saint John non-profits, public services, and community members.
                </div>

                <div>
                  <h4 className="font-semibold text-sm text-[#1D1D1F] mb-1">
                    1. Inclusive Code of Conduct
                  </h4>
                  <p>
                    We provide a safe, respectful, harassment-free environment for everyone regardless of gender, sexual orientation, disability, physical appearance, race, ethnicity, or technical skill level. We prioritize empathy, active listening, and constructive collaboration.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-sm text-[#1D1D1F] mb-1">
                    2. Open Source & Public Benefit
                  </h4>
                  <p>
                    Code, designs, and materials created within CTSJ projects are generally developed under open-source licenses (such as MIT or Apache 2.0) to maximize public accessibility and civic benefit for our community.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-sm text-[#1D1D1F] mb-1">
                    3. Volunteer Autonomy & Commitment
                  </h4>
                  <p>
                    Volunteering is flexible and self-directed. You choose the projects you join and the hours you contribute. You are free to pause, scale back, or transition your contributions at any time by communicating with your project lead.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-sm text-[#1D1D1F] mb-1">
                    4. Privacy & Ethical Data Stewardship
                  </h4>
                  <p>
                    We handle community and partner data responsibly. You agree to protect confidential non-profit data and adhere to Canadian privacy guidelines (PIPEDA / CASL). CTSJ never sells your personal contact information to third parties.
                  </p>
                </div>
              </div>

              <div className="border-t border-[#F2F2F7] pt-3 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setShowTermsModal(false)}
                  className="px-4 py-2 text-xs font-medium text-[#86868B] hover:text-[#1D1D1F] transition"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTermsAccepted(true);
                    setShowTermsModal(false);
                  }}
                  className="px-5 py-2.5 bg-[#0071E3] text-white text-xs font-semibold rounded-xl hover:bg-[#0077ED] active:scale-95 transition shadow-sm"
                >
                  I Understand & Accept Guidelines
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
