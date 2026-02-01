import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost' | 'icon';
  size?: 'sm' | 'md' | 'lg';
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  ...props 
}) => {
  const baseStyle = "inline-flex items-center justify-center font-bold transition-all duration-200 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed rounded-2xl active:scale-95 no-select";
  
  const variants = {
    primary: "bg-gradient-to-r from-pink-500 to-rose-500 text-white hover:shadow-lg hover:shadow-pink-500/30 border border-transparent",
    secondary: "bg-white text-slate-600 border-2 border-slate-100 hover:border-pink-200 hover:text-pink-600 hover:shadow-md",
    danger: "bg-red-50 text-red-600 hover:bg-red-100",
    ghost: "bg-transparent text-slate-500 hover:bg-white/50 hover:text-pink-600",
    icon: "p-2 rounded-full hover:bg-black/5 text-slate-400 hover:text-slate-600",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-5 py-2.5 text-base",
    lg: "px-6 py-4 text-xl",
  };

  const sizeStyle = variant === 'icon' ? '' : sizes[size];

  return (
    <button 
      className={`${baseStyle} ${variants[variant]} ${sizeStyle} ${className}`} 
      {...props}
    >
      {children}
    </button>
  );
};