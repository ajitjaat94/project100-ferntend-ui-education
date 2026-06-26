const ResultHeader = ({ title, subtitle, total }) => {
  return (
    <section className=" border-b border-white/8 bg-white/70 sticky top-0 z-50">
      <div className="flex items-center justify-between px-4 sm:px-6 h-14">
        {/* Title */}
        <div className="flex flex-col min-w-0">
          <span className="text-[16px] font-bold  text-orange-500  truncate">
            {title}
          </span>
          <span className="text-[12px] text-gray-500 hidden sm:block truncate">
            {subtitle} · {total} Questions
          </span>
        </div>
        {/* share button */}
        <button className=" bg-amber-500 hover:bg-amber-600 active:scale-95 transition-all duration-200 px-5 py-2  rounded-full">Share</button>
      </div>
    </section>
  );
};
export default ResultHeader;
