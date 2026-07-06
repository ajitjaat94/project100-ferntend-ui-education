import Button from "./Button";
import Logo from "./Logo";
import { FiMenu } from "react-icons/fi";
import { AiOutlineUser } from "react-icons/ai";
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  AiOutlineHome,
  AiOutlineFileText,
  AiOutlineTrophy,
  AiOutlineRead,
} from "react-icons/ai";
import { useNavigate } from "react-router-dom";
//--------------------------------------------------------------------------------------------------------

const Navbar = () => {
  //states
  const [isOpen, setIsOpen] = useState(false);
  //navigation
  const navigate = useNavigate();
  // Login check - localStorage me token hai to logged in
  const isLoggedIn = !!localStorage.getItem("accessToken");
  //NavLinks array
  const navLinks = [
    { label: "Home", icon: <AiOutlineHome />, href: "/" },
    { label: "PYQ Papers", icon: <AiOutlineFileText />, href: "/pyq" },
    { label: "Exam Prep", icon: <AiOutlineTrophy />, href: "/exams" },
    { label: "News", icon: <AiOutlineRead />, href: "/news" },
  ];

  return (
    // Navbar
    <nav className="relative z-50 flex items-center justify-between px-4 md:px-6 py-3 gap-0.5 bg-white/2 backdrop-blur-sm border border-white/20 rounded-2xl">
      <Logo textClassName="text-white text-lg" imageClassName="w-10 md:w-12" />
      <div className="hidden md:flex items-center gap-1">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            to={link.href}
            className="flex items-center gap-1.5 px-3 lg:px-4 py-2 rounded-xl
    text-white/70 font-medium text-sm lg:text-base tracking-wide
    hover:text-white hover:bg-white/10
    transition-all duration-200"
          >
            <span className="text-base">{link.icon}</span>
            {link.label}
          </Link>
        ))}
      </div>

      {/* Desktop - login/signup ya profile */}
      <div className="hidden md:flex gap-3">
        {isLoggedIn ? (
          // Login hone par profile button
          <Button
            text="Profile"
            icon={<AiOutlineUser className="text-base" />}
            onClick={() => navigate("/profile")}
            className="px-3 py-1 text-sm md:px-5 md:py-2 md:text-base bg-orange-500/80 hover:bg-orange-600 border border-orange-700/30"
          />
        ) : (
          // Login nahi hone par login/signup buttons
          <>
            <Button
              text="Login"
              onClick={() => navigate("/login")}
              className="px-3 py-1 text-sm md:px-5 md:py-2 md:text-base bg-blue-600/80 hover:bg-blue-700 border border-blue-700/30"
            />
            <Button
              text="Signup"
              onClick={() => navigate("/signup")}
              className="md:hidden lg:block px-3 py-1 text-sm md:px-5 md:py-2 md:text-base bg-orange-500/80 hover:bg-orange-600 border border-orange-700/30"
            />
          </>
        )}
      </div>

      {/* Mobile - login/signup ya profile */}
      <div className="flex items-center gap-3 md:hidden">
        {isLoggedIn ? (
          // Login hone par profile button
          <Button
            text="Profile"
            onClick={() => navigate("/profile")}
            className="px-3 py-1 text-sm bg-orange-500/80 hover:bg-orange-600 border border-orange-700/30"
          />
        ) : (
          // Login nahi hone par login button
          <Button
            text="Login"
            onClick={() => navigate("/login")}
            className="px-3 py-1 text-sm bg-orange-500/80 hover:bg-orange-600 border border-orange-700/30"
          />
        )}
        <FiMenu
          size={36}
          onClick={() => {
            setIsOpen(!isOpen);
          }}
        />
      </div>

      {isOpen && (
        <div
          className="absolute top-full right-2 md:hidden mt-2 w-56
      bg-white/10 backdrop-blur-md border border-white/20
      rounded-2xl p-2.5 flex flex-col gap-1.5 shadow-xl z-100"
        >
          {navLinks.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className="flex items-center gap-3 px-4 py-3 rounded-xl
          text-white font-medium text-sm cursor-pointer bg-orange-500
          backdrop-blur-sm transition-all duration-150"
            >
              <span className="text-lg opacity-85">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
