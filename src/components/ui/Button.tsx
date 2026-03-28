import React from 'react';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export default function Button({ variant = 'primary', size = 'medium', className = '', children, ...props }: ButtonProps) {
  const base = 'inline-flex items-center justify-center tracking-widest transition-colors font-light';
  const variants = {
    primary: 'bg-[var(--ocean)] text-[var(--sand)] hover:bg-[var(--ocean-soft)]',
    secondary: 'border border-[var(--ocean)] text-[var(--ocean)] hover:bg-[var(--ocean)] hover:text-[var(--sand)]',
    ghost: 'text-[var(--ocean)] hover:underline',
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
