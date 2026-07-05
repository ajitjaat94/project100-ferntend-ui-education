import type { HeroSectionProps } from "./types";
import profileImage from "../../assets/profile/profile-defoult-image.webp";

// Profile hero section component
const HeroSection = ({ userName, email }: HeroSectionProps) => {
  return (
    <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 bg-white/10 backdrop-blur-sm border border-white/10 p-4 sm:p-6 rounded-2xl shadow-lg">
      {/* Profile image */}
      <img
        src={profileImage}
        alt="Profile"
        className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-white/30 shrink-0 object-cover"
      />

      {/* User info */}
      <div className="flex flex-col items-center sm:items-start gap-1 text-center sm:text-left">
        <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-white">
          {userName}
        </h2>
        <p className="text-sm sm:text-base text-white/60">{email}</p>
      </div>
    </div>
  );
};

export default HeroSection;
