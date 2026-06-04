import Button from "./Button";

const FeaturedCard = ({
  title,
  description,
  image,
  buttonText,
  isRecommended,
  isTrnding,
  news,
}) => {
  return (
    <section className="bg-white rounded-lg shadow-md overflow-hidden max-w-2xl mx-auto h-full">
      <div className="flex flex-row h-40 md:h-50">
        
        {/* Card Content */}
        <div className="flex-1 p-3 flex flex-col justify-center items-start gap-2">
          <h1 className="text-lg md:text-[22px] font-bold tracking-tight leading-snug text-blue-950 m-0">
            {title}
          </h1>

          <p className="font-[DM_Sans] text-[13px] text-zinc-400 leading-relaxed m-0 line-clamp-2">
            {description}
          </p>

          <Button
            text={buttonText}
            className="bg-blue-500  pt-1 px-4 text-xs md:text-sm md:pt-2 transition-all duration-200 hover:bg-blue-600 hover:scale-105 active:scale-95"
          />
        </div>

        {/* Card Image */}
        <div className="relative w-[40%] min-w-35">
          <img src={image} alt={title} className="w-full h-full object-cover" />

          {isRecommended && (
            <span className="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full">
              Recommended
            </span>
          )}

          {isTrnding && (
            <span className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
              Trending
            </span>
          )}
          {news && (
            <span className="absolute bottom-2 left-2 bg-blue-500 text-white text-xs font-bold px-2 py-1 rounded-full">
              News
            </span>
          )}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCard;
