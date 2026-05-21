import React from 'react';
import { Loader2 } from 'lucide-react';

const Button = ({ children, variant = 'primary', className = '', loading = false, ...props }) => {
  const baseStyle = "font-semibold py-2.5 px-6 rounded-lg transition-all duration-200 active:scale-95 flex justify-center items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-corp-accent-blue hover:bg-blue-700 text-white shadow-md hover:shadow-lg",
    secondary: "bg-gray-200 hover:bg-gray-300 text-corp-blue-900 dark:bg-dark-border dark:hover:bg-dark-border/80 dark:text-gray-100",
    outline: "border-2 border-corp-accent-blue text-corp-accent-blue hover:bg-corp-accent-blue/10",
    danger: "bg-error hover:bg-red-600 text-white shadow-md hover:shadow-lg",
    ghost: "hover:bg-gray-100 dark:hover:bg-dark-surface text-corp-blue-900 dark:text-gray-100",
  };

  return (
    <button 
      className={`${baseStyle} ${variants[variant]} ${className}`}
      disabled={loading || props.disabled}
      {...props}
    >
      {loading && <Loader2 size={18} className="animate-spin" />}
      {children}
    </button>
  );
};

export default Button;

