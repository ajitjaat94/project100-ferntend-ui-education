const Input = ({ type, name, placeholder, value, onChange, className = "" }) => {
  return (
    <input
      className={`border border-gray-500 p-2 rounded-lg outline-none w-full focus:border-orange-500 ${className}`}
      type={type}
      name={name}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
    />
  );
};

export default Input;
