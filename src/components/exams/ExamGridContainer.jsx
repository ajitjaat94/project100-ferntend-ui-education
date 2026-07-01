import ExamContentCard from "./ExamContentCard";
import "../../styles/scrollbar.css";
// ExamGridContainer component
const ExamGridContainer = ({ question, startPractice, loading }) => {
  // Loading state
  if (loading) {
    return (
      <div className="flex items-center justify-center py-16 px-6">
        <p className="text-white/50 text-sm sm:text-base animate-pulse">
          Loading questions...
        </p>
      </div>
    );
  }

  // Empty state
  if (!question || question.length === 0) {
    return (
      <div className="flex items-center justify-center py-16 px-6">
        <p className="text-white/50 text-sm sm:text-base">
          No questions found. Try changing your filters.
        </p>
      </div>
    );
  }

  return (
    <section className="hide-scrollbar">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 max-w-7xl mx-auto px-6 py-10">
        {question.map((item) => (
          <ExamContentCard
            key={item._id}
            title={item.title}
            subject={item.subject}
            exam={item.category}
            level={item.difficulty}
            questions={item.totalQuestions}
            marks={item.marks}
            attempts="2.4k"
            duration="60"
            accentColor="bg-orange-500"
            iconColor="text-orange-400"
            iconBg="bg-orange-500/10"
            primaryButton={{ onClick: () => startPractice(item) }}
            secondaryButton={{ onClick: () => startPractice(item) }}
          />
        ))}
      </div>
    </section>
  );
};

export default ExamGridContainer;
