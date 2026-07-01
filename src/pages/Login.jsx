import Input from "../components/Input";
import Button from "../components/Button";
import Logo from "../components/Logo";
import loginBg from "../assets/baground-imagel.webp";
import { useState } from "react";
import axiosInstance from "../services/axiosInstance";
import { useNavigate, Link } from "react-router-dom";
//---------------------------------------------------------------------
// Login component for user authentication
const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState([]);
  const [loading, setLoading] = useState(false);

  // Input change handle karna
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError([]);
    setMessage("");
  };

  // Form submit handle karna
  const handleSubmit = async (e) => {
    //Page reload ko rokna
    e.preventDefault();
    try {
      setLoading(true);
      const response = await axiosInstance.post("/auth/login", formData, {
        withCredentials: true,
      });
      setMessage(response.data.message);
      setIsSuccess(true);
      //Login successful hone par accessToken ko localStorage me store karna aur 1 second baad home page pe redirect karna
      if (response.data.success) {
        localStorage.setItem("accessToken", response.data.accessToken);
        // 1 second baad home pe redirect
        setTimeout(() => navigate("/"), 1000);
      }
    } catch (error) {
      setMessage(error.response?.data?.message || "Something went wrong");
      setError(error.response?.data?.error || []);
      setIsSuccess(false);
    } finally {
      setLoading(false);
    }
  };

  // Field error dhundhna
  const fieldError = (path) => error.find((err) => err.path === path)?.msg;

  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center px-4"
      style={{ backgroundImage: `url(${loginBg})` }}
    >
      <div className="flex flex-col gap-5 w-full max-w-sm sm:max-w-md mx-auto bg-white/50 backdrop-blur-sm p-6 sm:p-8 rounded-2xl shadow-lg border border-white/20">
        {/* Header */}
        <div className="flex flex-col items-center gap-1">
          <Logo />
          <h2 className="text-xl sm:text-2xl font-bold text-blue-950 mt-1">
            Welcome Back
          </h2>
          <p className="text-sm text-zinc-600">Log in to your account</p>

          {/* Success / Error message */}
          {message && (
            <p
              className={`text-center text-sm font-medium mt-1 ${isSuccess ? "text-green-600" : "text-red-600"}`}
            >
              {message}
            </p>
          )}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* Email */}
          <div className="flex flex-col gap-1">
            <Input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
            />
            {fieldError("email") && (
              <p className="text-red-500 text-xs pl-1">{fieldError("email")}</p>
            )}
          </div>

          {/* Password */}
          <div className="flex flex-col gap-1">
            <Input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
            />
            {fieldError("password") && (
              <p className="text-red-500 text-xs pl-1">
                {fieldError("password")}
              </p>
            )}
          </div>

          {/* Submit button */}
          <Button
            type="submit"
            text={loading ? "Logging in..." : "Log In"}
            disabled={loading}
            className="bg-orange-500 hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed border py-2.5 border-orange-700/30 transition-all mt-1"
          />
        </form>

        {/* Signup redirect */}
        <p className="text-center text-sm text-zinc-600">
          Don't have an account?{" "}
          <Link
            to="/signup"
            className="text-orange-500 font-semibold hover:text-orange-600 transition-colors"
          >
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
