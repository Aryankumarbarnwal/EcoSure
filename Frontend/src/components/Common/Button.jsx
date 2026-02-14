const Button = ({ 
  text, 
  variant = 'primary', 
  onClick, 
  className = '',
  icon,
  disabled = false 
}) => {
  const baseStyles = "px-8 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2";
  
  const variants = {
    primary: "bg-emerald-600 text-white hover:bg-emerald-700 focus:ring-emerald-500",
    outline: "border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-50 focus:ring-emerald-500",
    secondary: "bg-gray-800 text-white hover:bg-gray-900 focus:ring-gray-700",
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${className} ${
        disabled ? 'opacity-50 cursor-not-allowed' : ''
      }`}
    >
      <div className="flex items-center justify-center gap-2">
        {icon && <span>{icon}</span>}
        {text}
      </div>
    </button>
  );
};

export default Button;