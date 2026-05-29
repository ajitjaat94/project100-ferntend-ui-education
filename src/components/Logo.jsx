import logo from "../assets/logo.png";

const Logo = ({ textClassName, imageClassName }) => {
  return (
    <div className="flex items-center gap-3">
      <img
        src={logo}
        alt="logo"
        className={`w-10 h-10 rounded-xl object-cover ${imageClassName}`}
      />
      <h1 className={`text-xl font-bold tracking-wide ${textClassName}`}>
        Edu<span className="text-orange-500">cation</span>
      </h1>
    </div>
  );
};

export default Logo;
