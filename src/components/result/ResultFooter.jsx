const ResultFooter = ({ onExit, onDashboard }) => {
  return (
    <div className="bg-[#0f1535] border-t border-white/10 px-4 sm:px-6 py-2.5 sm:py-3 flex items-center justify-end gap-2">
      <button
        onClick={onExit}
        className="bg-white/5 hover:bg-white/10 border border-white/15 text-white/70 hover:text-white text-xs sm:text-sm font-medium px-3 sm:px-5 py-1.5 sm:py-2 rounded-lg transition-all active:scale-95"
      >
        Exit
      </button>
      <button
        onClick={onDashboard}
        className="bg-orange-500 hover:bg-orange-600 text-white text-xs sm:text-sm font-medium px-3 sm:px-5 py-1.5 sm:py-2 rounded-lg transition-all active:scale-95"
      >
        Go to Dashboard
      </button>
    </div>
  );
};

export default ResultFooter;
