import React from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  to?: string;
  href?: string;
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  to, 
  href,
  className = '', 
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center font-bold tracking-wide transition-all duration-200 rounded transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0";
  
  const variants = {
    primary: "bg-brand-500 text-dark-950 hover:bg-brand-400 shadow-lg shadow-brand-500/20",
    secondary: "bg-white text-dark-950 hover:bg-slate-200",
    outline: "border-2 border-brand-500 text-brand-500 hover:bg-brand-500 hover:text-dark-950",
    ghost: "text-slate-300 hover:text-white hover:bg-white/5",
  };

  const sizes = {
    sm: "text-xs px-4 py-2",
    md: "text-sm px-6 py-3",
    lg: "text-base px-8 py-4",
  };

  const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

  if (to) return <Link to={to} className={classes}>{children}</Link>;
  if (href) return <a href={href} className={classes}>{children}</a>;
  return <button className={classes} {...props}>{children}</button>;
};

export const SectionHeader: React.FC<{ title: string; subtitle?: string; align?: 'left' | 'center' }> = ({ 
  title, 
  subtitle, 
  align = 'center' 
}) => (
  <div className={`mb-12 ${align === 'center' ? 'text-center' : 'text-left'}`}>
    {subtitle && (
      <span className="text-brand-500 font-semibold tracking-wider uppercase text-sm mb-3 block">
        {subtitle}
      </span>
    )}
    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
      {title}
    </h2>
    <div className={`h-1.5 w-20 bg-brand-500 mt-6 rounded-full ${align === 'center' ? 'mx-auto' : ''}`} />
  </div>
);

export const CheckList: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="space-y-3">
    {items.map((item, idx) => (
      <li key={idx} className="flex items-start gap-3 text-slate-300 text-sm">
        <Check className="text-brand-500 shrink-0 mt-0.5" size={18} />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);
