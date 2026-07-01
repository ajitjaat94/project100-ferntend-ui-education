import Input from "../components/Input";
import Button from "../components/Button";
import Logo from "../components/Logo";
import loginBg from "../assets/baground-imagel.webp";
import { useState } from "react";
import axiosInstance from "../services/axiosInstance";
import { useNavigate, Link } from "react-router-dom";
//---------------------------------------------------------------------
// Signup component for user registration

const Signup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });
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
    e.preventDefault();
    try {
      setLoading(true);
      const response = await axiosInstance.post("/auth/signup", formData, {
        withCredentials: true,
      });
      setMessage(response.data.message);
      setIsSuccess(true);

      if (response.data.success) {
        // 3 second baad login pe redirect
        setTimeout(() => navigate("/login"), 3000);
      }
    } catch (error) {
      console.error("Signup error:", error.response?.data);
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
            Create Account
          </h2>
          <p className="text-sm text-zinc-600">Sign up to start your journey</p>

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
          {/* Username */}
          <div className="flex flex-col gap-1">
            <Input
              type="text"
              name="username"
              placeholder="Enter username"
              value={formData.username}
              onChange={handleChange}
            />
            {fieldError("username") && (
              <p className="text-red-500 text-xs pl-1">
                {fieldError("username")}
              </p>
            )}
          </div>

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
              placeholder="Enter password"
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
            text={loading ? "Creating account..." : "Sign Up"}
            disabled={loading}
            className="bg-orange-500 hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed border py-2.5 border-orange-700/30 transition-all mt-1"
          />
        </form>

        {/* Login redirect */}
        <p className="text-center text-sm text-zinc-600">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-orange-500 font-semibold hover:text-orange-600 transition-colors"
          >
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
