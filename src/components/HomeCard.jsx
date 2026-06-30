import Button from "./Button";

const HomeCard = ({ title, description, image, buttonText, onLink }) => {
  return (
    <div
      className="w-full max-w-[320px] sm:max-w-[90vw] md:max-w-[210px] lg:max-w-[320px] bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 ease-in-out hover:shadow-2xl hover:-translate-y-1 hover:scale-[1.02]
  max-sm:flex max-sm:flex-row max-sm:max-w-full max-sm:rounded-xl max-sm:shadow-md"
    >
      {/* Image section */}
      <div className="relative overflow-hidden max-sm:w-28 max-sm:shrink-0">
        {/* Heading on top */}
        <div className="absolute top-2 left-2 right-2 z-10 max-sm:hidden">
          <h1 className="text-lg md:text-sm lg:text-[22px] font-bold tracking-tight leading-snug text-blue-950 m-0">
            {title}
          </h1>
        </div>

        <img
          src={image}
          alt={title}
          className="w-full object-cover h-auto mx-auto transition-transform duration-500 ease-in-out hover:scale-110
      max-sm:h-full max-sm:w-full"
        />

        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 max-sm:hidden">
          <Button
            onClick={onLink}
            text={buttonText}
            className="bg-blue-500 px-4 py-2 sm:px-3 sm:text-[12px] md:px-2.5 md:py-1.5 md:text-[11px] lg:px-4 lg:text-sm transition-all duration-200 hover:bg-blue-600 hover:scale-105 active:scale-95 whitespace-nowrap"
          />
        </div>
      </div>

      {/* Text section */}
      <div className="px-4 sm:px-3 md:px-2 pt-2 text-center max-sm:flex max-sm:flex-col max-sm:justify-center max-sm:text-left max-sm:px-3 max-sm:py-3 max-sm:flex-1 max-sm:min-w-0">
        {/* Mobile heading */}
        <h1 className="hidden max-sm:block text-[15px] font-bold tracking-tight leading-snug text-zinc-900 mb-1">
          {title}
        </h1>

        <p
          className="font-[DM_Sans] text-[13px] sm:text-[12px] md:text-[10px] lg:text-[13px] text-zinc-400 dark:text-zinc-500 leading-relaxed m-0 line-clamp-2
      max-sm:text-[11px] max-sm:line-clamp-2 max-sm:mb-2"
        >
          {description}
        </p>

        {/* Button visible only on mobile */}
        <div className="hidden max-sm:block">
          <Button
            onClick={onLink}
            text={buttonText}
            className="bg-blue-500 px-3 py-1.5 text-[11px] transition-all duration-200 hover:bg-blue-600 hover:scale-105 active:scale-95"
          />
        </div>
      </div>
    </div>
  );
};

export default HomeCard;
