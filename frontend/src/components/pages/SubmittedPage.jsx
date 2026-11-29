function SubmittedPage({
  firstName = "",
  isExistingUser = false,
  kioskMode = false,
  kioskCountdown = 10,
  onReset = () => {},
}) {
  const displayName = firstName.trim() || "there";
  const secondsRemaining = Math.max(0, kioskCountdown);

  return (
    <main
      className="min-h-screen bg-[#F5F5F7] flex items-center justify-center p-6 font-sans antialiased text-[#1D1D1F]"
      role="status"
      aria-live="polite"
    >
      <div className="bg-white max-w-md w-full rounded-3xl p-8 border border-[#E5E5EA] shadow-sm text-center">
        <div className="w-14 h-14 bg-[#E8F5E9] text-[#2E7D32] rounded-full flex items-center justify-center mx-auto mb-5 text-2xl">
          <span aria-hidden="true">✓</span>
        </div>
        <h2 className="text-2xl font-semibold tracking-tight mb-2">
          {isExistingUser ? "Profile Updated" : "Welcome to Civic Tech"}
        </h2>
        <p className="text-[#86868B] text-sm mb-6 leading-relaxed">
          Thank you, {displayName}. Your profile has been securely saved to our
          community roster.
        </p>
        {kioskMode ? (
          <div className="space-y-4">
            <p className="text-xs text-[#86868B]">
              Screen will clear in{" "}
              <span className="font-semibold text-[#1D1D1F]">
                {secondsRemaining}s
              </span>{" "}
              for the next volunteer.
            </p>
            <button
              type="button"
              onClick={onReset}
              className="w-full py-3 bg-[#1D1D1F] text-white rounded-xl text-sm font-medium hover:bg-black transition-colors cursor-pointer"
            >
              Register Next Volunteer
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={onReset}
            className="text-sm font-medium text-[#0071E3] hover:underline cursor-pointer"
          >
            Submit another response
          </button>
        )}
      </div>
    </main>
  );
}

export default SubmittedPage;
