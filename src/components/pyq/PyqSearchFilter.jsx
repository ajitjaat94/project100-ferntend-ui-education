import axiosInstance from "../../services/axiosInstance";
import SearchFilterBar from "./SearchFilterBar";
import { useState, useEffect } from "react";
//------------------------------------------------------------------------
// Component to handle the search and filter functionality for PYQ papers
const PyqSearchFilter = ({ setPyqData }) => {
  const [category, setCategory] = useState("All");
  const [difficulty, setDifficulty] = useState("All");
  const [year, setYear] = useState("");
  const [loading, setLoading] = useState(false);

  // Apply filter
  const handleApplyFilter = async () => {
    try {
      setLoading(true);
      const res = await axiosInstance.get("/pdf/pdfs", {
        params: { exam: category, year },
      });
      setPyqData(res.data.data);
    } catch (error) {
      console.error("Failed to fetch filtered PYQs:", error);
      setPyqData([]);
    } finally {
      setLoading(false);
    }
  };

  // Default data on mount
  useEffect(() => {
    const fetchDefaultData = async () => {
      try {
        setLoading(true);
        const res = await axiosInstance.get("/pdf/pdfs");
        setPyqData(res.data.data);
      } catch (error) {
        console.error("Failed to fetch default PYQs:", error);
        setPyqData([]);
      } finally {
        setLoading(false);
      }
    };
    fetchDefaultData();
  }, []);

  return (
    <SearchFilterBar
      category={category}
      setCategory={setCategory}
      difficulty={difficulty}
      setDifficulty={setDifficulty}
      year={year}
      setYear={setYear}
      onApply={handleApplyFilter}
      loading={loading}
    />
  );
};

export default PyqSearchFilter;
