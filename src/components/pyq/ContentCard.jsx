import Button from "../Button";

const ContentCard = ({
  title,
  description,
  image,
  primaryButton,
  secondaryButton,
  exam,
}) => {
  return (
    <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-2xl overflow-hidden flex flex-col w-full max-w-sm">
      {/* Image */}
      <div className="relative w-full h-44 overflow-hidden">
        <img src={image} alt={title} className="w-full h-full object-cover" />
        <div className=" absolute inset-0 left-5 top-1.5 ">
          <p className=" md:font-bold text-white">{exam}</p>
        </div>
        {/* overlay */}
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-5 gap-2">
        <h3 className="text-white font-semibold text-base leading-snug">
          {title}
        </h3>
        <p className="text-white/50 text-sm leading-relaxed flex-1">
          {description}
        </p>
      </div>

      {/* Footer buttons */}
      <div className="flex gap-2 px-5 pb-5">
        {primaryButton && (
          <a
            href={primaryButton}
            target="_blank"
            rel="noreferrer"
            className="flex-1"
          >
            <Button text="Download PDF" className="px-3 "/>
          </a>
        )}
        {secondaryButton && (
          <a
            href={secondaryButton}
            target="_blank"
            rel="noreferrer"
            className="flex-1"
          >
            <Button text="Start Practice" />
          </a>
        )}
      </div>
    </div>
  );
};

export default ContentCard;
