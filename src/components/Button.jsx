const Button = ({
  text,
  className,
  onClick,
  type = "button",
  active = false,
  disabled = false,
  icon = null,
  badge = null,
}) => {
  const activeClass = active ? "bg-orange-500 text-slate-900" : "bg-blue-500";

  return (
    <button
      onClick={onClick}
      type={type}
      disabled={disabled}
      className={`flex items-center justify-center gap-2 whitespace-nowrap rounded-xl active:scale-95
        text-white font-semibold text-sm tracking-wide
        transition-all duration-200 shadow-md
        disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100
        ${activeClass} ${className}`}
    >
      {/* Left icon */}
      {icon && <span className="shrink-0">{icon}</span>}

      {/* Button text */}
      {text}

      {/* Badge - active filter count ke liye */}
      {badge > 0 && (
        <span className="flex items-center justify-center min-w-[16px] h-4 px-1 rounded-full bg-white/20 text-white text-[10px] font-bold leading-none">
          {badge}
        </span>
      )}
    </button>
  );
};

export default Button;
