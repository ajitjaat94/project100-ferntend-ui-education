import { useState } from "react";
import Input from "../Input";
import Button from "../Button";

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
}) => {
  const [filtersOpen, setFiltersOpen] = useState(false);

  const activeCount = [exam, difficulty].filter((v) => v && v !== "All").length;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6">
      <div className="bg-[#0f1535] border border-blue-900/40 rounded-2xl overflow-hidden shadow-xl">
        {/* Search row — always visible */}
        <div className="flex items-center border-b border-blue-900/30">
          <div className="flex flex-1 items-center gap-3 px-5 h-[52px]">
            <svg
              className="w-[17px] h-[17px] text-white/25 shrink-0"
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
              className="w-full bg-transparent outline-none text-white placeholder:text-white/25 text-sm"
            />
          </div>

          {/* Filter toggle — plain button (has badge, global Button nahi le sakta) */}
          <button
            onClick={() => setFiltersOpen((prev) => !prev)}
            className={`flex items-center gap-2 px-5 h-[52px] border-l border-blue-900/30 text-sm font-medium transition-colors shrink-0 ${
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
            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-blue-900/30">
              {/* Exam / Category */}
              <div className="p-4 sm:p-5">
                <p className="text-[10px] font-bold tracking-[1.3px] uppercase text-blue-400/50 mb-3">
                  Exam / Category
                </p>
                <div className="flex flex-col gap-0.5">
                  {exams.map(({ label, count }) => (
                    <button
                      key={label}
                      onClick={() => {
                        setExam(label);
                        setSubject("All");
                      }}
                      className={`flex items-center gap-2.5 px-2 py-[5px] rounded-lg border text-left transition-all ${
                        exam === label
                          ? "bg-orange-500/10 border-orange-500/30"
                          : "border-transparent hover:bg-white/5"
                      }`}
                    >
                      <span
                        className={`w-[7px] h-[7px] rounded-full shrink-0 ${
                          exam === label ? "bg-orange-500" : "bg-white/20"
                        }`}
                      />
                      <span
                        className={`text-[13px] ${
                          exam === label
                            ? "text-orange-400 font-medium"
                            : "text-white/50"
                        }`}
                      >
                        {label}
                      </span>
                      <span className="ml-auto text-[11px] text-white/25 bg-white/5 px-2 py-0.5 rounded-full">
                        {count}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Subject — changes based on selected exam */}
              <div className="p-4 sm:p-5">
                <p className="text-[10px] font-bold tracking-[1.3px] uppercase text-blue-400/50 mb-3">
                  Subject
                </p>
                {exam ? (
                  <div className="flex flex-wrap gap-2">
                    {(subjects[exam] || []).map((s) => (
                      <button
                        key={s}
                        onClick={() => setSubject(subject === s ? null : s)}
                        className={`text-[12px] px-3 py-1.5 rounded-lg border transition-all ${
                          subject === s
                            ? "bg-indigo-500/15 border-indigo-500/40 text-indigo-300"
                            : "bg-white/[0.04] border-white/10 text-white/40 hover:bg-white/[0.07]"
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
                <div className="flex flex-col gap-2">
                  {difficulties.map(({ label, pct, color }) => (
                    <button
                      key={label}
                      onClick={() => setDifficulty(label)}
                      className={`flex items-center gap-2.5 px-2 py-1 rounded-lg border transition-all ${
                        difficulty === label
                          ? "bg-orange-500/10 border-orange-500/30"
                          : "border-transparent hover:bg-white/5"
                      }`}
                    >
                      <span
                        className={`text-[12.5px] w-14 shrink-0 text-left font-medium ${
                          difficulty === label
                            ? "text-orange-400"
                            : "text-white/40"
                        }`}
                      >
                        {label}
                      </span>
                      <div className="flex-1 h-[3px] rounded-full bg-white/10 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${color}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="text-[11px] text-white/25 w-7 text-right">
                        {pct}%
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom row */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-t border-blue-900/30">
              <p className="text-[12.5px] text-white/30">
                Showing <span className="text-white/60 font-medium">86</span>{" "}
                questions matching your filters
              </p>
              <div className="flex gap-2">
                <Button
                  text="Clear all"
                  onClick={() => {
                    setExam(null);
                    setSubject(null);
                    setDifficulty("All");
                  }}
                />
                <Button
                  text="Apply"
                  onClick={() => {
                    onApply?.(exam, difficulty, subject);
                    setFiltersOpen(false);
                  }}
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
