const ResultFooter = ({ onExit, onDashboard }) => {
  return (
    <div className="bg-[#0f1535] border-t border-white/[0.08] px-6 py-3 flex items-center justify-end gap-2">
      <button
        onClick={onExit}
        className="bg-white/5 hover:bg-white/10 border border-white/10 text-white/40 hover:text-white/70 text-sm font-medium px-5 py-2 rounded-lg transition-all active:scale-95"
      >
        Exit
      </button>
      <button
        onClick={onDashboard}
        className="bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium px-5 py-2 rounded-lg transition-all active:scale-95"
      >
        Go to Dashboard
      </button>
    </div>
  );
};

export default ResultFooter;
