import ProfileLayout from "../components/profile/ProfileLayout";
import { useState, useEffect } from "react";
import axiosInstance from "../services/axiosInstance";
//-----------------------------------------------------------------------
// Profile page component
const Profile = () => {
  // integrating api to fetch user data and set it in state
  const [userData, setUserData] = useState({
    usernamer: "",
    email: "",
  });
  // Function to fetch user data from the API
  const fetchUserData = async () => {
    try {
      const response = await axiosInstance.get("/profile/profile");
      setUserData(response.data);
      console.log(response.data);
    } catch (error) {
      console.error("Error fetching user data:", error);
    }
  };
  // Fetch user data when the component mounts
  useEffect(() => {
    fetchUserData();
  }, []);

  return <ProfileLayout userName={userData.usernamer} email={userData.email} />;
};

export default Profile;
