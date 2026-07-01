import { useState } from "react";
import Input from "../Input";
import Button from "../Button";
//ExamSearchFilterBar component for managing exam, subject, and difficulty filters
const subjects = {
  All: ["All"],
  NEET: ["All", "Biology", "Physics", "Chemistry"],
  JEE: ["All", "Physics", "Chemistry", "Mathematics"],
  SSC: ["All", "Math", "English", "GK", "Reasoning"],
  UPSC: [
    "All",
    "History",
    "Geography",
    "Polity",
    "Economics",
    "Science & Tech",
  ],
  Banking: [
    "All",
    "Quantitative Aptitude",
    "Reasoning",
    "English",
    "GK",
    "Computer",
  ],
};

const exams = [
  { label: "All", count: "222" },
  { label: "NEET", count: "420" },
  { label: "JEE", count: "380" },
  { label: "SSC", count: "210" },
  { label: "UPSC", count: "190" },
  { label: "Banking", count: "160" },
];

const difficulties = [
  { label: "All", pct: 100, color: "bg-white/20" },
  { label: "Easy", pct: 40, color: "bg-green-500" },
  { label: "Medium", pct: 35, color: "bg-yellow-500" },
  { label: "Hard", pct: 25, color: "bg-red-500" },
];

const ExamSearchFilterBar = ({
  exam,
  setExam,
  subject,
  setSubject,
  difficulty,
  setDifficulty,
  onApply,
  loading,
}) => {
  const [filtersOpen, setFiltersOpen] = useState(false);

  const activeCount = [exam, difficulty].filter((v) => v && v !== "All").length;

  return (
    <section className="max-w-7xl mx-auto px-3 sm:px-6">
      <div className="bg-[#0f1535] border border-blue-900/40 rounded-xl sm:rounded-2xl overflow-hidden shadow-xl">
        {/* Search row — always visible */}
        <div className="flex items-center border-b border-blue-900/30">
          <div className="flex flex-1 items-center gap-2 sm:gap-3 px-3 sm:px-5 h-12 sm:h-13">
            <svg
              className="w-4 h-4 sm:w-4.25 sm:h-4.25 text-white/25 shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <Input
              placeholder="Search questions, topics, exams..."
              className="w-full bg-transparent outline-none text-white placeholder:text-white/25 text-xs sm:text-sm"
            />
          </div>

          {/* Filter toggle button */}
          <button
            onClick={() => setFiltersOpen((prev) => !prev)}
            className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-5 h-12 sm:h-13 border-l border-blue-900/30 text-xs sm:text-sm font-medium transition-colors shrink-0 ${
              filtersOpen
                ? "text-orange-400 bg-orange-500/10"
                : "text-white/40 hover:text-white/70"
            }`}
          >
            {filtersOpen ? (
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M4 6h16M7 12h10M10 18h4" />
              </svg>
            )}
            Filters
            {activeCount > 0 && (
              <span className="bg-orange-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full leading-none">
                {activeCount}
              </span>
            )}
          </button>
        </div>

        {/* Collapsible filters */}
        {filtersOpen && (
          <>
            {/* Filter columns - mobile pe stack, tablet+ pe 3 column */}
            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-blue-900/30">
              {/* Exam / Category */}
              <div className="p-4 sm:p-5">
                <p className="text-[10px] font-bold tracking-[1.3px] uppercase text-blue-400/50 mb-3">
                  Exam / Category
                </p>
                {/* Mobile pe 2 column grid, desktop pe list */}
                <div className="grid grid-cols-2 sm:flex sm:flex-col gap-1 sm:gap-0.5">
                  {exams.map(({ label, count }) => (
                    <button
                      key={label}
                      onClick={() => {
                        setExam(label);
                        setSubject("All");
                      }}
                      className={`flex items-center gap-2 sm:gap-2.5 px-2 py-1.5 sm:py-1.25 rounded-lg border text-left transition-all ${
                        exam === label
                          ? "bg-orange-500/10 border-orange-500/30"
                          : "border-transparent hover:bg-white/5"
                      }`}
                    >
                      <span
                        className={`w-1.75 h-1.75 rounded-full shrink-0 ${exam === label ? "bg-orange-500" : "bg-white/20"}`}
                      />
                      <span
                        className={`text-[12px] sm:text-[13px] truncate ${exam === label ? "text-orange-400 font-medium" : "text-white/50"}`}
                      >
                        {label}
                      </span>
                      <span className="ml-auto text-[10px] sm:text-[11px] text-white/25 bg-white/5 px-1.5 py-0.5 rounded-full shrink-0">
                        {count}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Subject — selected exam ke hisaab se change hota hai */}
              <div className="p-4 sm:p-5">
                <p className="text-[10px] font-bold tracking-[1.3px] uppercase text-blue-400/50 mb-3">
                  Subject
                </p>
                {exam ? (
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {(subjects[exam] || []).map((s) => (
                      <button
                        key={s}
                        onClick={() => setSubject(subject === s ? "All" : s)}
                        className={`text-[11px] sm:text-[12px] px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg border transition-all ${
                          subject === s
                            ? "bg-indigo-500/15 border-indigo-500/40 text-indigo-300"
                            : "bg-white/4 border-white/10 text-white/40 hover:bg-white/[0.07]"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="text-[12px] text-white/20 italic">
                    Select an exam first
                  </p>
                )}
              </div>

              {/* Difficulty */}
              <div className="p-4 sm:p-5">
                <p className="text-[10px] font-bold tracking-[1.3px] uppercase text-blue-400/50 mb-3">
                  Difficulty
                </p>
                <div className="grid grid-cols-2 sm:flex sm:flex-col gap-1.5 sm:gap-2">
                  {difficulties.map(({ label, pct, color }) => (
                    <button
                      key={label}
                      onClick={() => setDifficulty(label)}
                      className={`flex items-center gap-2 sm:gap-2.5 px-2 py-1.5 sm:py-1 rounded-lg border transition-all ${
                        difficulty === label
                          ? "bg-orange-500/10 border-orange-500/30"
                          : "border-transparent hover:bg-white/5"
                      }`}
                    >
                      <span
                        className={`text-[12px] sm:text-[12.5px] w-12 sm:w-14 shrink-0 text-left font-medium ${difficulty === label ? "text-orange-400" : "text-white/40"}`}
                      >
                        {label}
                      </span>
                      <div className="flex-1 h-0.75 rounded-full bg-white/10 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${color}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="text-[10px] sm:text-[11px] text-white/25 w-6 sm:w-7 text-right shrink-0">
                        {pct}%
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom row */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-between gap-3 px-4 sm:px-5 py-3.5 border-t border-blue-900/30">
              <p className="text-[12px] sm:text-[12.5px] text-white/30 text-center sm:text-left">
                Showing <span className="text-white/60 font-medium">86</span>{" "}
                questions matching your filters
              </p>
              <div className="flex gap-2">
                {/* Clear all - sab kuch "All" pe reset */}
                <Button
                  text="Clear all"
                  onClick={() => {
                    setExam("All");
                    setSubject("All");
                    setDifficulty("All");
                  }}
                  className="flex-1 sm:flex-none bg-white/5 hover:bg-white/10 border border-white/10 text-white/40 hover:text-white/70 text-xs sm:text-sm font-medium px-4 py-2 rounded-lg transition-all"
                />
                {/* Apply - filter lagao aur band karo */}
                <Button
                  text={loading ? "Loading..." : "Apply"}
                  onClick={() => {
                    onApply?.(exam, difficulty, subject);
                    setFiltersOpen(false);
                  }}
                  disabled={loading}
                  className="flex-1 sm:flex-none bg-orange-500 hover:bg-orange-600 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs sm:text-sm font-medium px-5 py-2 rounded-lg transition-all"
                />
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default ExamSearchFilterBar;
