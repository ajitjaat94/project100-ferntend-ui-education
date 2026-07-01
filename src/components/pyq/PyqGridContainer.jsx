import ContentCard from "../pyq/ContentCard";
// showing the grid of pyq papers based on the filters applied in PyqSearchFilter.jsx
const PyqGridContainer = ({ pyqData }) => {
  if (!pyqData || pyqData.length === 0) {
    return (
      <div className="flex items-center justify-center py-16 px-6">
        <p className="text-white/50 text-sm sm:text-base">
          No papers found. Try changing your filters.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 max-w-7xl mx-auto px-6 py-10">
      {pyqData.map((item) => (
        <ContentCard
          key={item._id}
          exam={item.exam}
          title={item.title}
          description={item.year}
          image={item.thumbnailUrl}
          primaryButton={item.pdfUrl}
        />
      ))}
    </div>
  );
};

export default PyqGridContainer;
