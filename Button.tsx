
import React from 'react';

export const Button = ({ 
  children, 
  variant = 'primary', 
  onClick, 
  href,
  className = '' 
}: { 
  children?: React.ReactNode; 
  variant?: 'primary' | 'secondary' | 'outline' | 'white'; 
  onClick?: () => void; 
  href?: string;
  className?: string;
}) => {
  const baseStyles = "inline-flex items-center justify-center px-8 py-3 text-sm font-bold tracking-wider uppercase transition-all duration-300 transform hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-offset-2";
  
  const variants = {
    primary: "bg-brand-green text-white hover:bg-emerald-600 hover:shadow-lg focus:ring-emerald-500",
    secondary: "bg-white text-gray-900 hover:bg-gray-100 hover:shadow-lg focus:ring-gray-200",
    outline: "border-2 border-white text-white hover:bg-white hover:text-gray-900 focus:ring-white",
    white: "bg-white text-brand-dark hover:bg-gray-100 shadow-md"
  };

  const Component = href ? 'a' : 'button';
  const props = href ? { href } : { onClick };

  return (
    // @ts-ignore
    <Component className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </Component>
  );
};
