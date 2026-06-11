import ExamContentCard from "./ExamContentCard";
const examGridContainer = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto px-6 m-10 ">
      <ExamContentCard
        title="Laws of Motion & Thermodynamics"
        subject="Physics"
        exam="NEET"
        level="Medium"
        year="2024"
        questions={50}
        duration={40}
        marks={120}
        attempts="2.4k"
        accentColor="bg-orange-500"
        iconColor="text-orange-400"
        iconBg="bg-orange-500/10"
        primaryButton={{ onClick: () => console.log("practice") }}
        secondaryButton={{ onClick: () => console.log("exam") }}
      />
    </div>
  );
};

export default examGridContainer;
