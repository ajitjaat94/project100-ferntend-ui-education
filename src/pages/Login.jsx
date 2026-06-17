import Input from "../components/Input";
import Button from "../components/Button";
import Logo from "../components/Logo";
import loginBg from "../assets/baground-imagel.webp";
import { useState } from "react";
import axiosInstance from "../services/axiosInstance";
import { useNavigate } from "react-router-dom";
//---------------------------------------------------------------------------------------

const Login = () => {
  //Navigate system
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState([]);
  //callect data
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError([]);
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      //Login Api
      const response = await axiosInstance.post("/auth/login", formData, {
        withCredentials: true,
      });
      console.log(response.data);
      console.log("full Response -", response);
      console.log("DATA-", response.data);
      console.log("token = ", response.data.accessToken);

      setMessage(response.data.message);
      setIsSuccess(true);
      //logic
      if (response.data.success) {
        localStorage.setItem("accessToken", response.data.accessToken);
        setTimeout(() => {
          navigate("/");
        }, 1000);
        console.log("accessToken", localStorage.getItem("accessToken"));
      }
    } catch (error) {
      console.log("FullERROR", error);
      console.log("ERROR REsponse", error.response);

      console.log("Backend Error", error.response?.data);
      setMessage(error.response?.data?.message);
      setError(error.response?.data?.error || []);
      setIsSuccess(false);
    }
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: `url(${loginBg})` }}
    >
      <div className=" flex flex-col gap-5 w-[90%] max-w-100 mx-auto mt-20 bg-white/50 p-8 rounded-2xl shadow-lg border border-white/20">
        <div className="flex flex-col items-center ">
          <Logo />
          <h2 className="text-2xl font-bold">Welcom Back</h2>
          <p>Log in to your account</p>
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
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
          />
          {error.find((err) => err.path === "password") && (
            <p className="text-red-500 text-sm">
              {error.find((err) => err.path === "password").msg}{" "}
            </p>
          )}

          <Button
            type="submit "
            text="Log In"
            className=" bg-orange-500/80 hover:bg-orange-600 border py-2 border-orange-700/30"
          />
        </form>
      </div>
    </div>
  );
};

export default Login;
