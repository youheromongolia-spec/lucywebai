import React from 'react';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export default function Button({ variant = 'primary', size = 'medium', className = '', children, ...props }: ButtonProps) {
  const base = 'inline-flex items-center justify-center tracking-widest transition-colors font-light';
  const variants = {
    primary: 'bg-[#243949] text-[#FDFCF8] hover:bg-[#2C3E50]',
    secondary: 'border border-[#243949] text-[#243949] hover:bg-[#243949] hover:text-[#FDFCF8]',
    ghost: 'text-[#243949] hover:underline',
  };
  const sizes = {
    small: 'px-4 py-2 text-xs',
    medium: 'px-6 py-3 text-sm',
    large: 'px-8 py-4 text-base',
  };

  return (
    <button className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...props}>
      {children}
    </button>
  );
}
