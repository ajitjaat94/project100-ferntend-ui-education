import Image from "../../assets/profile/profile-bg-image.webp";
import HeroSection from "./HeroSection";
import type { user } from "./types";

// Profile layout component
const ProfileLayout = ({ userName, email }: user) => {
  return (
    <section className="relative min-h-screen">
      {/* Background image */}
      <div
        className="fixed inset-0 w-full h-full bg-cover bg-center bg-no-repeat -z-10"
        style={{ backgroundImage: `url(${Image})` }}
      />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10">
        <HeroSection userName={userName} email={email} />
      </div>
    </section>
  );
};

export default ProfileLayout;
