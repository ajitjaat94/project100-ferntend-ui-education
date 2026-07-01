import PageHero from "../components/PageHero";
import pyqHeroImage from "../assets/pyq/pyqBanner.webp";
import PyqSearchFilter from "../components/pyq/PyqSearchFilter";
import PyqGridContainer from "../components/pyq/PyqGridContainer";
import pyqBGImage from "../assets/pyq/pyqBgImag.webp";
import { useState } from "react";
//------------------------------------------------------------------------
const PyqPapers = () => {
  const [pyqData, setPyqData] = useState([]);

  return (
    <div>
      {/* Hero section */}
      <PageHero
        title="Previous Year Question Papers"
        subtitle="Access and Practice PYQ papers of all major exams to boost your preparation and score better."
        image={pyqHeroImage}
      />

      {/* Main section */}
      <div className="relative">
        {/* Background */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${pyqBGImage})` }}
        ></div>

        {/* Content */}
        <div className="relative z-10 px-4 sm:px-6 md:px-8 lg:px-12 py-6 sm:py-8 md:py-10">
          {/* Filter and search section */}
          <PyqSearchFilter setPyqData={setPyqData} />

          {/* PYQ Grid Section - sirf yeh scroll karega, poora page nahi */}
          <div className="mt-6 sm:mt-8 max-h-[70vh] sm:max-h-[75vh] overflow-y-auto pr-1 sm:pr-2 scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent">
            <PyqGridContainer pyqData={pyqData} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PyqPapers;
