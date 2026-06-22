const ResultHeader = ({ title, subtitle, total }) => {
  return (
    <section className=" border-b border-white/8 bg-blue-500 sticky top-0 z-50">
      <div className="flex items-center justify-between px-4 sm:px-6 h-14">
        {/* Title */}
        <div className="flex flex-col min-w-0">
          <span className="text-[14px] font-medium text-white/88 truncate">
            {title}
          </span>
          <span className="text-[11px] text-white/30 hidden sm:block truncate">
            {subtitle} · {total} Questions
          </span>
        </div>
        {/* share button */}
        <button className="">Share</button>
      </div>
    </section>
  );
};
export default ResultHeader;
