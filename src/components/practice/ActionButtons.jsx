const ActionButtons = ({ text, onClick, className = "" }) => {
  return (
    <button
      onClick={onClick}
      className={`bg-blue-600/90  border border-white/10 text-white/90  text-sm font-medium px-5 py-2 rounded-lg transition-all active:scale-95 ${className}`}
    >
      {text}
    </button>
  );
};

export default ActionButtons;
