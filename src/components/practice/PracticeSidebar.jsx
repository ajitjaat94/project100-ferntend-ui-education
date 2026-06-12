import { useState } from "react";

const PracticeSidebar = ({ onSaveNote }) => {
  const [marked, setMarked] = useState(false);
  const [note, setNote] = useState("");

  return (
    <div className="w-55 min-h-[70vh] bg-white/20 border-l border-white/15    flex flex-col gap-4 p-4">
      {/* Mark for Review */}
      <div
        onClick={() => setMarked((prev) => !prev)}
        className={`flex items-center gap-3 px-3 py-2.5 rounded-xl border cursor-pointer transition-all ${
          marked
            ? "border-purple-400/35 bg-purple-400/8"
            : "border-white/8 bg-white/[0.03]"
        }`}
      >
        <div
          className={`w-[18px] h-[18px] rounded-md border-[1.5px] flex items-center justify-center shrink-0 transition-all ${
            marked ? "border-white bg-blue-600" : "border-white/80"
          }`}
        >
          {marked && (
            <svg
              className="w-2.5 h-2.5"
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
          className={`text-[13px] transition-colors ${
            marked ? "text-orange-500/80" : "text-white/90"
          }`}
        >
          Mark for Review
        </span>
      </div>

      {/* Divider */}
      <div className="h-px bg-white/[0.07]" />

      {/* Note */}
      <div className="flex flex-col gap-2">
        <p className="text-[10px] font-bold tracking-[1.2px] uppercase text-white/25">
          Note
        </p>
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Write your note here..."
          className="w-full bg-white/[0.03] border border-white/8 rounded-xl p-3 text-[13px] text-white/60 placeholder:text-white/20 outline-none resize-none min-h-[90px] leading-relaxed"
        />
        <button
          onClick={() => onSaveNote?.(note)}
          className="w-full bg-orange-500 hover:bg-orange-600 active:scale-95 text-white text-[12.5px] font-medium py-2 rounded-lg transition-all"
        >
          Save Note
        </button>
      </div>
    </div>
  );
};

export default PracticeSidebar;
