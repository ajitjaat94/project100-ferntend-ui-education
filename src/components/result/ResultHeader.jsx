const ResultHeader = ({ title, subtitle, total }) => {
  return (
    <section className="border-b border-white/10 bg-white/60 backdrop-blur-sm sticky top-0 z-50">
      <div className="flex items-center justify-between px-3 sm:px-6 h-12 sm:h-14">
        {/* Title */}
        <div className="flex flex-col min-w-0">
          <span className="text-[14px] sm:text-[16px] font-bold text-orange-500 truncate">
            {title}
          </span>
          <span className="text-[11px] sm:text-[12px] text-gray-500 hidden sm:block truncate">
            {subtitle} · {total} Questions
          </span>
        </div>

        {/* Share button */}
        <button className="bg-amber-500 hover:bg-amber-600 active:scale-95 transition-all duration-200 px-3 sm:px-5 py-1.5 sm:py-2 text-xs sm:text-sm text-white font-semibold rounded-full shrink-0">
          Share
        </button>
      </div>
    </section>
  );
};

export default ResultHeader;
