import { useState, useEffect } from "react";

const PracticeHeader = ({
  title = "SSC CGL",
  subtitle = "Gk",
  totalQuestions = "25",
}) => {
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
    <section className=" border-b border-white/8  sticky top-0 z-50">
      <div className="flex items-center justify-between px-4 sm:px-6 h-[56px]">
        {/* Title */}
        <div className="flex flex-col min-w-0">
          <span className="text-[14px] font-medium text-white/88 truncate">
            {title}
          </span>
          <span className="text-[11px] text-white/30 hidden sm:block truncate">
            {subtitle} · {totalQuestions} Questions
          </span>
        </div>

        {/* Timer */}
        <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-3 sm:px-4 py-1.5 shrink-0">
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
            className={`text-[15px] font-medium tabular-nums tracking-wide ${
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
