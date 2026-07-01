import Button from "../Button";
// ExamContentCard component
const ExamContentCard = ({
  title,
  subject,
  exam,
  level,
  year,
  questions,
  duration,
  marks,
  attempts,
  accentColor = "bg-orange-500",
  primaryButton,
  secondaryButton,
}) => {
  // Difficulty ke hisaab se color
  const levelStyle =
    level === "Easy"
      ? "bg-green-500/10 text-green-400"
      : level === "Medium"
        ? "bg-yellow-500/10 text-yellow-400"
        : "bg-red-500/10 text-red-400";

  return (
    <div className="flex flex-col bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-white/20 hover:bg-white/[0.07] transition-all duration-300">
      {/* Top accent bar */}
      <div className={`h-1 w-full ${accentColor}`} />

      {/* Card body */}
      <div className="flex flex-col gap-3 p-4 sm:p-4 flex-1">
        {/* Badges */}
        <div className="flex gap-1.5 flex-wrap">
          <span className="text-[10.5px] font-semibold px-2 py-0.5 rounded-md bg-orange-500/15 text-orange-400">
            {exam}
          </span>
          {level && (
            <span
              className={`text-[10.5px] font-semibold px-2 py-0.5 rounded-md ${levelStyle}`}
            >
              {level}
            </span>
          )}
          {year && (
            <span className="text-[10.5px] font-semibold px-2 py-0.5 rounded-md bg-white/10 text-white/40">
              {year}
            </span>
          )}
        </div>

        {/* Title */}
        <p className="text-sm sm:text-[13px] font-medium text-white/90 leading-snug line-clamp-2">
          {title}
        </p>

        {/* Subject */}
        {subject && (
          <p className="text-[10px] font-semibold tracking-widest uppercase text-white/40">
            {subject}
          </p>
        )}

        <div className="h-px bg-white/7" />

        {/* Stats row */}
        <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] sm:text-[12px] text-white/40">
          {questions && <span>{questions} Questions</span>}
          {duration && <span>{duration} min</span>}
          {marks && <span>{marks} Marks</span>}
          {attempts && <span>{attempts} attempts</span>}
        </div>

        <div className="h-px bg-white/7" />

        {/* Buttons */}
        <div className="flex gap-1.5 sm:gap-2 mt-auto">
          <Button
            text="Practice"
            onClick={primaryButton?.onClick}
            className="flex-1 py-2 text-[11px] md:text-[10px] lg:text-sm px-2 md:px-1.5 lg:px-4 bg-orange-500 hover:bg-orange-600 active:scale-95 transition-all"
          />
          <Button
            text="Exam Mode"
            onClick={secondaryButton?.onClick}
            className="flex-1 py-2 text-[11px] md:text-[10px] lg:text-sm px-2 md:px-1.5 lg:px-4 bg-white/10 hover:bg-white/20 active:scale-95 transition-all whitespace-nowrap"
          />
        </div>
      </div>
    </div>
  );
};

export default ExamContentCard;
