import { useState } from "react";
import Input from "../Input";
import Button from "../Button";

const SearchFilterBar = ({ category, setCategory, year, setYear, onApply }) => {
  const [filtersOpen, setFiltersOpen] = useState(false);

  const categories = [
    { label: "All", count: "1.2k" },
    { label: "NEET", count: "420" },
    { label: "JEE", count: "380" },
    { label: "SSC", count: "210" },
    { label: "UPSC", count: "190" },
  ];

  const years = [
    { label: "All", count: "1.2k" },
    { label: "2026", count: "86" },
    { label: "2025", count: "204" },
    { label: "2024", count: "198" },
    { label: "2023", count: "176" },
    { label: "2022", count: "162" },
  ];

  const activeCount = [category, year].filter((v) => v !== "All").length;

  const HamburgerIcon = (
    <svg
      className="w-4 h-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path d="M4 6h16M7 12h10M10 18h4" />
    </svg>
  );

  const CloseIcon = (
    <svg
      className="w-4 h-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path d="M6 18L18 6M6 6l12 12" />
    </svg>
  );

  return (
    <section className="max-w-7xl mx-auto px-3 sm:px-6">
      <div className="bg-[#0f1535] border border-blue-900/40 rounded-xl sm:rounded-2xl overflow-hidden shadow-xl">
        {/* Search row — always visible */}
        <div className="flex items-center border-b border-blue-900/30">
          <div className="flex flex-1 items-center gap-2 sm:gap-3 px-3 sm:px-5 h-12 sm:h-13">
            <svg
              className="w-4 h-4 sm:w-4.25 sm:h-4.25 text-white/30 shrink-0"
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

          {/* Filter toggle */}
          <Button
            text="Filters"
            onClick={() => setFiltersOpen((prev) => !prev)}
            icon={filtersOpen ? CloseIcon : HamburgerIcon}
            active={filtersOpen}
            badge={activeCount}
            className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-5 h-12 sm:h-13 border-l border-blue-900/30 text-xs sm:text-sm font-medium transition-colors shrink-0 ${
              filtersOpen
                ? "text-orange-400 bg-orange-500/10"
                : "text-white/40 hover:text-white/70"
            }`}
          />
        </div>

        {/* Collapsible filters */}
        {filtersOpen && (
          <>
            {/* Filter columns */}
            <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-blue-900/30">
              {/* Category */}
              <div className="p-4 sm:p-5">
                <p className="text-[10px] font-bold tracking-[1.3px] uppercase text-blue-400/50 mb-3">
                  Category
                </p>
                <div className="grid grid-cols-2 sm:flex sm:flex-col gap-1 sm:gap-0.5">
                  {categories.map(({ label, count }) => (
                    <button
                      key={label}
                      onClick={() => setCategory(label)}
                      className={`flex items-center gap-2 sm:gap-2.5 px-2 py-[6px] sm:py-[5px] rounded-lg border text-left transition-all ${
                        category === label
                          ? "bg-orange-500/10 border-orange-500/30"
                          : "border-transparent hover:bg-white/5"
                      }`}
                    >
                      <span
                        className={`w-[7px] h-[7px] rounded-full shrink-0 transition-colors ${
                          category === label ? "bg-orange-500" : "bg-white/20"
                        }`}
                      />
                      <span
                        className={`text-[12.5px] sm:text-[13px] transition-colors truncate ${
                          category === label
                            ? "text-orange-400 font-medium"
                            : "text-white/50"
                        }`}
                      >
                        {label}
                      </span>
                      <span className="ml-auto text-[10px] sm:text-[11px] text-white/25 bg-white/5 px-1.5 sm:px-2 py-0.5 rounded-full shrink-0">
                        {count}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Year */}
              <div className="p-4 sm:p-5">
                <p className="text-[10px] font-bold tracking-[1.3px] uppercase text-blue-400/50 mb-3">
                  Year
                </p>
                <div className="grid grid-cols-2 sm:flex sm:flex-col gap-1 sm:gap-0.5">
                  {years.map(({ label, count }) => (
                    <button
                      key={label}
                      onClick={() => setYear(label)}
                      className={`flex items-center gap-2 sm:gap-2.5 px-2 py-[6px] sm:py-[5px] rounded-lg border text-left transition-all ${
                        year === label
                          ? "bg-orange-500/10 border-orange-500/30"
                          : "border-transparent hover:bg-white/5"
                      }`}
                    >
                      <span
                        className={`w-[7px] h-[7px] rounded-full shrink-0 transition-colors ${
                          year === label ? "bg-orange-500" : "bg-white/20"
                        }`}
                      />
                      <span
                        className={`text-[12.5px] sm:text-[13px] transition-colors truncate ${
                          year === label
                            ? "text-orange-400 font-medium"
                            : "text-white/50"
                        }`}
                      >
                        {label}
                      </span>
                      <span className="ml-auto text-[10px] sm:text-[11px] text-white/25 bg-white/5 px-1.5 sm:px-2 py-0.5 rounded-full shrink-0">
                        {count}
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
                <Button
                  text="Clear all"
                  onClick={() => {
                    setCategory("All");
                    setYear("All");
                  }}
                  className="flex-1 sm:flex-none bg-white/5 hover:bg-white/10 border border-white/10 text-white/40 hover:text-white/70 text-xs sm:text-sm font-medium px-4 py-2 rounded-lg transition-all"
                />
                <Button
                  text="Apply"
                  onClick={() => {
                    onApply();
                    setFiltersOpen(false);
                  }}
                  className="flex-1 sm:flex-none bg-orange-500 hover:bg-orange-600 active:scale-95 text-white text-xs sm:text-sm font-medium px-5 py-2 rounded-lg transition-all"
                />
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default SearchFilterBar;
