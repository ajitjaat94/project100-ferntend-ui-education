import ContentCard from "../pyq/ContentCard";

const PyqGridContainer = ({ pyqData }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto px-6 m-10 ">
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
