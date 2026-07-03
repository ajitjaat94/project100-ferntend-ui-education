const ActionButtons = ({ text, onClick, className = "" }) => {
  return (
    <button
      onClick={onClick}
      className={`bg-blue-600/90 hover:bg-blue-600 border border-white/10 text-white/90 text-sm font-medium px-5 py-2 rounded-xl transition-all duration-200 active:scale-95 hover:shadow-lg ${className}`}
    >
      {text}
    </button>
  );
};

export default ActionButtons;
