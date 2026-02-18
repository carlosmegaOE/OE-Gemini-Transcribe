import React from 'react';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean;
  variant?: 'primary' | 'secondary' | 'ghost';
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  isLoading, 
  variant = 'primary', 
  className = '', 
  disabled,
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center px-8 py-4 rounded-full font-medium tracking-wide transition-all duration-300 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed active:scale-95";
  
  const variants = {
    primary: "bg-ink-light dark:bg-ink-dark text-paper-light dark:text-paper-dark hover:opacity-90 shadow-xl shadow-black/10 dark:shadow-purple-500/10",
    secondary: "bg-white dark:bg-zinc-900 text-ink-light dark:text-ink-dark border border-gray-200 dark:border-zinc-800 hover:border-accent-purple/50 shadow-sm",
    ghost: "text-ink-light dark:text-ink-dark hover:bg-black/5 dark:hover:bg-white/5"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading && <Loader2 className="w-5 h-5 mr-2 animate-spin" />}
      {children}
    </button>
  );
};