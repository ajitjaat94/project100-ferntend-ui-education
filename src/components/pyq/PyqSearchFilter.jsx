import axios from "axios";
import SearchFilterBar from "../SearchFilterBar";
import { useState, useEffect } from "react";

const PyqSearchFilter = ({ setPyqData }) => {
  const [category, setCategory] = useState("All");
  const [difficulty, setDifficulty] = useState("All");
  const [year, setYear] = useState("");

  //Apply filter
  const handleApplyFilter = async () => {
    const res = await axios.get(
      `https://project100-backend-education-software.onrender.com/api/v1/pdf/pdfs?exam=${category}&year=${year}`,
    );
    setPyqData(res.data.data);
    console.log(res.data);
  };
  // Default filter
  useEffect(() => {
    const fetchDefaultData = async () => {
      const res = await axios.get(
        `https://project100-backend-education-software.onrender.com/api/v1/pdf/pdfs`,
      );
      setPyqData(res.data.data);
    };
    fetchDefaultData();
  }, []);
  return (
    <>
      <div className="">
        <SearchFilterBar
          category={category}
          setCategory={setCategory}
          difficulty={difficulty}
          setDifficulty={setDifficulty}
          year={year}
          setYear={setYear}
          onApply={handleApplyFilter}
        />
      </div>
    </>
  );
};

export default PyqSearchFilter;
