const Button = ({ text, className , onClick }) => {
  return (
    <button
      onClick={onClick}
      type="submit"
      className={`flex items-center justify-center gap-2 whitespace-nowrap py-2.5 rounded-xl active:scale-95
    text-white font-semibold text-sm tracking-wide
    transition-all duration-200 shadow-md ${className}`}
    >
      {text}
    </button>
  );
};

export default Button;
