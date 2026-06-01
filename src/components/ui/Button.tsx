import React from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'success';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  className,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled,
  ...props
}) => {
  const baseStyle = "inline-flex items-center justify-center font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer";
  
  const variants = {
    primary: "bg-neutral-900 hover:bg-neutral-800 text-white focus:ring-neutral-500 dark:bg-neutral-100 dark:hover:bg-neutral-200 dark:text-neutral-900 dark:focus:ring-neutral-400",
    secondary: "bg-neutral-100 hover:bg-neutral-200 text-neutral-950 focus:ring-neutral-300 dark:bg-neutral-800 dark:hover:bg-neutral-700 dark:text-neutral-50 dark:focus:ring-neutral-700",
    outline: "border border-neutral-200 hover:bg-neutral-50 text-neutral-800 focus:ring-neutral-300 dark:border-neutral-800 dark:hover:bg-neutral-900 dark:text-neutral-200 dark:focus:ring-neutral-700",
    ghost: "text-neutral-600 hover:bg-neutral-50 dark:text-neutral-400 dark:hover:bg-neutral-900",
    success: "bg-emerald-600 hover:bg-emerald-700 text-white focus:ring-emerald-500 dark:bg-emerald-500 dark:hover:bg-emerald-600 dark:focus:ring-emerald-400",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base",
  };

  return (
    <motion.button
      whileHover={disabled ? {} : { scale: 1.01 }}
      whileTap={disabled ? {} : { scale: 0.98 }}
      disabled={disabled}
      className={twMerge(
        clsx(
          baseStyle,
          variants[variant],
          sizes[size],
          fullWidth && "w-full",
          className
        )
      )}
      {...props as any}
    >
      {children}
    </motion.button>
  );
};
