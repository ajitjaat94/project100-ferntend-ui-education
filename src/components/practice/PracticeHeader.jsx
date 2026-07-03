import { useState, useEffect } from "react";

const PracticeHeader = ({ title, subtitle, total }) => {
  const [seconds, setSeconds] = useState(59 * 60 + 50);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((prev) => (prev <= 0 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const minutes = String(Math.floor(seconds / 60)).padStart(2, "0");
  const secs = String(seconds % 60).padStart(2, "0");
  const isWarning = seconds < 300;

  return (
    <section className="w-full border-b border-white/10 top-0 z-50 bg-white/5 backdrop-blur-md shrink-0">
      <div className="flex items-center justify-between px-4 sm:px-6 h-[56px] min-h-[56px] w-full">
        {/* Title */}
        <div className="flex flex-col min-w-0 shrink-0">
          <span className="text-[14px] font-medium text-white/90 truncate">
            {title}
          </span>
          <span className="text-[11px] text-white/30 block truncate">
            {subtitle} · {total} Questions
          </span>
        </div>

        {/* Timer */}
        <div
          className={`flex items-center gap-2 border rounded-xl px-3 sm:px-4 py-1.5 shrink-0 transition-colors ${
            isWarning
              ? "bg-red-500/10 border-red-500/30"
              : "bg-white/5 border-white/10"
          }`}
        >
          <svg
            className={`w-4 h-4 shrink-0 ${isWarning ? "text-red-400" : "text-orange-400"}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M12 6v6l4 2" />
          </svg>
          <span
            className={`text-[15px] font-medium tabular-nums tracking-wide shrink-0 ${
              isWarning ? "text-red-400" : "text-white"
            }`}
          >
            {minutes}:{secs}
          </span>
        </div>
      </div>
    </section>
  );
};

export default PracticeHeader;