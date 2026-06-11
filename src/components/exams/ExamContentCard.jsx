import Button from "../Button";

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
  return (
    <section>
      {/* Desktop — Card 3 (sm and above) */}
      <div className="hidden sm:flex flex-col bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
        <div className={`h-1 w-full ${accentColor}`} />
        <div className="flex flex-col gap-3 p-4">
          <p className="text-[10px] font-semibold tracking-widest uppercase text-white/30">
            {subject}
          </p>
          <p className="text-sm font-medium text-white/88 leading-snug">
            {title}
          </p>

          <div className="flex gap-1.5 flex-wrap">
            <span className="text-[10.5px] font-semibold px-2 py-0.5 rounded-md bg-orange-500/15 text-orange-400">
              {exam}
            </span>
            <span
              className={`text-[10.5px] font-semibold px-2 py-0.5 rounded-md ${
                level === "Easy"
                  ? "bg-green-500/10 text-green-400"
                  : level === "Medium"
                    ? "bg-yellow-500/10 text-yellow-400"
                    : "bg-red-500/10 text-red-400"
              }`}
            >
              {level}
            </span>
            <span className="text-[10.5px] font-semibold px-2 py-0.5 rounded-md bg-white/10 text-white/40">
              {year}
            </span>
          </div>

          <div className="h-px bg-white/7" />

          <div className="flex flex-col gap-1.5">
            <span className="text-[12px] text-white/40">
              {questions} Questions
            </span>
            <span className="text-[12px] text-white/40">{duration} min</span>
            <span className="text-[12px] text-white/40">{marks} Marks</span>
            <span className="text-[12px] text-white/40">
              {attempts} attempts
            </span>
          </div>

          <div className="h-px bg-white/7" />

          <div className="flex flex-col gap-2">
            <Button text="Practice" onClick={primaryButton?.onClick} />
            <Button text="Exam Mode" onClick={secondaryButton?.onClick} />
          </div>
        </div>
      </div>

      {/* Mobile — Card 4 (below sm) */}
      <div className="flex sm:hidden bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
        <div className={`w-1 flex-shrink-0 ${accentColor}`} />
        <div className="flex-1 flex flex-col gap-2 px-4 py-3">
          <div className="flex gap-1.5 flex-wrap">
            <span className="text-[10.5px] font-semibold px-2 py-0.5 rounded-md bg-orange-500/15 text-orange-400">
              {exam}
            </span>
            <span
              className={`text-[10.5px] font-semibold px-2 py-0.5 rounded-md ${
                level === "Easy"
                  ? "bg-green-500/10 text-green-400"
                  : level === "Medium"
                    ? "bg-yellow-500/10 text-yellow-400"
                    : "bg-red-500/10 text-red-400"
              }`}
            >
              {level}
            </span>
            <span className="text-[10.5px] font-semibold px-2 py-0.5 rounded-md bg-white/10 text-white/40">
              {year}
            </span>
          </div>

          <p className="text-[13px] font-medium text-white/88 leading-snug">
            {title}
          </p>

          <div className="h-px bg-white/7" />

          <div className="flex items-center justify-between gap-3">
            <div className="flex gap-3">
              <span className="text-[12px] text-white/35">{questions} Qs</span>
              <span className="text-[12px] text-white/35">{duration} min</span>
              <span className="text-[12px] text-white/35">{attempts}</span>
            </div>
            <div className="flex gap-2 flex-shrink-0">
              <Button text="Practice" onClick={primaryButton?.onClick} />

              <Button text="Exam" onClick={secondaryButton?.onClick} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExamContentCard;
