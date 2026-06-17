import Input from "../components/Input";
import Button from "../components/Button";
import Logo from "../components/Logo";
import loginBg from "../assets/baground-imagel.webp";
import { useState } from "react";
import axiosInstance from "../services/axiosInstance";
import { useNavigate } from "react-router-dom";
//-------------------------------------------------------------------------------------------------------------

const Signup = () => {
  //Navigate system
  const navigate = useNavigate();
  //UseStates
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState([]);
  // callect form date
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError([]);
  };
  //handle page
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      //Signup Api
      const response = await axiosInstance.post("/auth/signup", formData, {
        withCredentials: true,
      });
      console.log(response.data);
      setMessage(response.data.message);
      setIsSuccess(true);
      if (response.data.success) {
        setTimeout(() => {
          navigate("/login");
        }, 3000);
      }
    } catch (error) {
      console.log("Backend Error", error.response?.data);
      setMessage(error.response?.data?.message);
      setError(error.response?.data?.error || []);
      setIsSuccess(false);
    }
  };

  //Return jsx
  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: `url(${loginBg})` }}
    >
      <div className="flex flex-col gap-5 w-[90%] max-w-100 mx-auto mt-20 bg-white/50 p-8 rounded-2xl shadow-lg border border-white/20 ">
        <div className="flex flex-col items-center ">
          <Logo />

          <h2 className="text-2xl font-bold">Create Account</h2>
          <p>Sign up to start your journey</p>
          {message && (
            <p
              className={`text-center font-medium ${isSuccess ? "text-green-600" : "text-red-600"}`}
            >
              {message}
            </p>
          )}
        </div>
        <form onSubmit={handleSubmit} className=" flex flex-col gap-4">
          <Input
            type="text"
            name="username"
            placeholder="Enter username"
            value={formData.username}
            onChange={handleChange}
          />
          {error.find((err) => err.path === "username") && (
            <p className="text-red-500 text-sm">
              {error.find((err) => err.path === "username").msg}{" "}
            </p>
          )}
          <Input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
          />
          {error.find((err) => err.path === "email") && (
            <p className="text-red-500 text-sm">
              {error.find((err) => err.path === "email").msg}{" "}
            </p>
          )}
          <Input
            type="password"
            name="password"
            placeholder="Enter password"
            value={formData.password}
            onChange={handleChange}
          />
          {error.find((err) => err.path === "password") && (
            <p className="text-red-500 text-sm">
              {error.find((err) => err.path === "password").msg}{" "}
            </p>
          )}

          <Button
            text="Sign Up"
            className=" bg-orange-500/80 hover:bg-orange-600 border py-2 border-orange-700/60"
          />
        </form>
      </div>
    </div>
  );
};

export default Signup;
