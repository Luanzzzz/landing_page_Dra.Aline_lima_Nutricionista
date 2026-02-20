import React from 'react';
import { WHATSAPP_NUMBER, WHATSAPP_MESSAGE } from '../constants';

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  fullWidth?: boolean;
  className?: string;
  onClick?: () => void;
  children: React.ReactNode;
  href?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  fullWidth = false,
  className = '',
  onClick,
  children,
  href,
  type = 'button',
  disabled = false,
}) => {
  const whatsappFallback = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

  const base = 'inline-flex items-center justify-center gap-2 font-sans font-semibold rounded-full transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

  const variants = {
    primary: 'bg-navy hover:bg-[#0d2a5a] text-white shadow-md hover:shadow-lg hover:-translate-y-0.5 focus:ring-navy px-7 py-3.5',
    secondary: 'bg-purple hover:bg-[#6a648a] text-white shadow-md hover:shadow-lg hover:-translate-y-0.5 focus:ring-purple px-7 py-3.5',
    outline: 'border-2 border-navy text-navy hover:bg-navy hover:text-white focus:ring-navy px-7 py-3.5',
    ghost: 'text-navy hover:text-purple hover:bg-lightGray px-5 py-2.5',
  };

  const classes = `${base} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`;

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick ?? (() => window.open(whatsappFallback, '_blank'))}
      disabled={disabled}
      className={classes}
    >
      {children}
    </button>
  );
};

export default Button;