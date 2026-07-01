import Button from "../Button";
//Showing pyq paper cards
const ContentCard = ({
  title,
  description,
  image,
  primaryButton,
  secondaryButton,
  exam,
}) => {
  return (
    <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-2xl overflow-hidden flex flex-col w-full max-w-sm md:max-w-none mx-auto transition-all duration-300 hover:border-white/20 hover:shadow-xl hover:-translate-y-1">
      {/* Image */}
      <div className="relative w-full h-36 sm:h-40 md:h-32 lg:h-44 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />

        {/* Gradient overlay - badge readable rehne ke liye */}
        <div className="absolute inset-0 bg-linear-to-t from-black/50 via-black/10 to-transparent" />

        {/* Exam badge */}
        {exam && (
          <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3">
            <span className="bg-orange-500 text-white text-[10px] sm:text-xs font-semibold px-2.5 py-1 rounded-full shadow-sm">
              {exam}
            </span>
          </div>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-4 sm:p-5 md:p-3 lg:p-5 gap-1.5 sm:gap-2 md:gap-1">
        <h3 className="text-white font-semibold text-sm sm:text-base md:text-sm lg:text-base leading-snug line-clamp-2">
          {title}
        </h3>
        <p className="text-white/50 text-xs sm:text-sm md:text-[11px] lg:text-sm leading-relaxed flex-1 line-clamp-2 sm:line-clamp-3">
          {description}
        </p>
      </div>

      {/* Footer buttons */}
      <div className="flex flex-col xs:flex-row gap-2 px-4 sm:px-5 md:px-3 lg:px-5 pb-4 sm:pb-5 md:pb-3 lg:pb-5">
        {primaryButton && (
          <a
            href={primaryButton}
            target="_blank"
            rel="noreferrer"
            className="flex-1"
          >
            <Button
              text="Download PDF"
              className="w-full px-3 py-2 md:px-2 md:py-1.5 text-xs sm:text-sm md:text-[11px]"
            />
          </a>
        )}
        {secondaryButton && (
          <a
            href={secondaryButton}
            target="_blank"
            rel="noreferrer"
            className="flex-1"
          >
            <Button
              text="Start Practice"
              className="w-full px-3 py-2 md:px-2 md:py-1.5 text-xs sm:text-sm md:text-[11px] bg-orange-500 hover:bg-orange-600"
            />
          </a>
        )}
      </div>
    </div>
  );
};

export default ContentCard;
