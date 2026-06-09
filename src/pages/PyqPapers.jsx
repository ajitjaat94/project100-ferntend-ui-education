import PageHero from "../components/PageHero";
import pyqHeroImage from "../assets/pyq/pyqBanner.webp";
import PyqSearchFilter from "../components/pyq/PyqSearchFilter";
import PyqGridContainer from "../components/pyq/PyqGridContainer";
import pyqBGImage from "../assets/pyq/pyqBgImag.webp";
import { useState } from "react";

const PyqPapers = () => {
  const [pyqData, setPyqData] = useState([]);
  return (
    <div className="">
      <div className=" z-10">
        {/* Hero section */}
        <PageHero
          title="Previous Year Question Papers"
          subtitle="Access and Practice PYQ papers of all major exams to boost your preparation and score better."
          image={pyqHeroImage}
        />
      </div>
      {/* main section */}
      <div className="relative min-h-screen">
        {/*Modile Background*/}
        <div
          className="absolute inset-0 bg-cover bg-center md:hidden"
          style={{ backgroundImage: `url(${pyqHeroImage})` }}
        ></div>
        {/*Desktop Background */}
        <div
          className="absolute inset-0 bg-cover bg-center hidden md:block"
          style={{ backgroundImage: `url(${pyqBGImage})` }}
        ></div>
        {/*Overlay  */}
        {/* <div className="absolute inset-0 bg-black/10 bg-opacity-50/10"></div> */}

        <div className="relative z-10">
          {/* Filter and search section */}
          <PyqSearchFilter setPyqData={setPyqData} />
          {/* Pyq Gried Section */}
          <PyqGridContainer pyqData={pyqData} />
        </div>
      </div>
    </div>
  );
};

export default PyqPapers;
