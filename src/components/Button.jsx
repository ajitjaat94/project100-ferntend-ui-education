const Button = ({ text, className = "", onClick, type = "button", active = false }) => {
  const activeClass = active ? "bg-orange-500 text-slate-900" : "bg-blue-500 ";
  return (
    <button
      onClick={onClick}
      type={type}
      className={`flex items-center justify-center gap-2 whitespace-nowrap py-2.5 rounded-xl active:scale-95
    text-white font-semibold text-sm tracking-wide
    transition-all duration-200 shadow-md ${activeClass} ${className}`}
    >
      {text}
    </button>
  );
};

export default Button;
