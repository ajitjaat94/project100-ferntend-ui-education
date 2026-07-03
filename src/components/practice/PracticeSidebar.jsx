import { useState } from "react";

const PracticeSidebar = ({ onSaveNote }) => {
  const [marked, setMarked] = useState(false);
  const [note, setNote] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex">
      {/* Sidebar */}
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen
            ? "w-full sm:w-36 md:w-40 lg:w-55 opacity-100"
            : "w-0 opacity-0"
        }`}
      >
        <div className="relative w-full sm:w-36 md:w-40 lg:w-55 min-h-[70vh] bg-white/20 border-l border-white/15 flex flex-col gap-4 p-3 sm:p-4">
          {/* Toggle button - sidebar ke apne header corner me, kabhi crop nahi hoga */}
          <button
            onClick={() => setIsOpen(false)}
            className="self-end flex items-center gap-1 bg-white/10 hover:bg-white/20 border border-white/15 rounded-lg px-2 py-1 transition-all active:scale-95"
          >
            <span className="text-[10px] text-white/70">Close</span>
            <svg
              className="w-3 h-3 text-white/70"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>

          {/* Mark for Review */}
          <div
            onClick={() => setMarked((prev) => !prev)}
            className={`flex items-center gap-2 sm:gap-3 px-3 py-2 sm:py-2.5 rounded-xl border cursor-pointer transition-all ${
              marked
                ? "border-purple-400/30 bg-purple-400/10"
                : "border-white/10 bg-white/5"
            }`}
          >
            {/* Checkbox */}
            <div
              className={`w-[16px] h-[16px] sm:w-[18px] sm:h-[18px] rounded-md border-[1.5px] flex items-center justify-center shrink-0 transition-all ${
                marked ? "border-white bg-blue-600" : "border-white/80"
              }`}
            >
              {marked && (
                <svg
                  className="w-2 h-2 sm:w-2.5 sm:h-2.5"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="3"
                  viewBox="0 0 24 24"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              )}
            </div>
            <span
              className={`text-[11px] sm:text-[12px] lg:text-[13px] transition-colors ${
                marked ? "text-orange-500/80" : "text-white/90"
              }`}
            >
              Mark for Review
            </span>
          </div>

          {/* Divider */}
          <div className="h-px bg-white/10" />

          {/* Note section */}
          <div className="flex flex-col gap-2">
            <p className="text-[10px] font-bold tracking-[1.2px] uppercase text-white/25">
              Note
            </p>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Write your note here..."
              className="w-full bg-white/5 border border-white/10 rounded-xl p-2.5 sm:p-3 text-[11px] sm:text-[12px] lg:text-[13px] text-white/60 placeholder:text-white/20 outline-none resize-none min-h-[80px] sm:min-h-[90px] leading-relaxed"
            />
            <button
              onClick={() => onSaveNote?.(note)}
              className="w-full bg-orange-500 hover:bg-orange-600 active:scale-95 text-white text-[11px] sm:text-[12px] lg:text-[12.5px] font-medium py-1.5 sm:py-2 rounded-lg transition-all"
            >
              Save Note
            </button>
          </div>
        </div>
      </div>

      {/* Reopen button - sirf tab dikhta hai jab sidebar closed hai */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-1 bg-white/10 hover:bg-white/20 border border-white/15 rounded-lg px-2 py-1 h-fit mt-3 transition-all active:scale-95"
        >
          <svg
            className="w-3 h-3 text-white/70"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            viewBox="0 0 24 24"
          >
            <polyline points="15 18 9 12 15 6" />
          </svg>
          <span className="text-[10px] text-white/70">Open</span>
        </button>
      )}
    </div>
  );
};

export default PracticeSidebar;