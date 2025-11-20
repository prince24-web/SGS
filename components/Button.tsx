import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'outline' | 'solid';
  disabled?: boolean;
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  onClick, 
  variant = 'outline', 
  disabled = false,
  className = ''
}) => {
  const baseStyles = "rounded-none uppercase tracking-widest text-xs font-bold py-4 px-8 transition-colors duration-200 border-2 disabled:opacity-50 disabled:cursor-not-allowed";
  const variants = {
    outline: "border-swiss-black text-swiss-black hover:bg-swiss-red hover:border-swiss-red hover:text-white",
    solid: "bg-swiss-red border-swiss-red text-white hover:bg-white hover:text-swiss-red"
  };

  return (
    <button 
      onClick={onClick} 
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};