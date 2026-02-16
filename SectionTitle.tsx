
import React from 'react';

export const SectionTitle = ({ 
  title, 
  subtitle, 
  light = false,
  align = 'center'
}: { 
  title: string; 
  subtitle?: boolean; 
  light?: boolean;
  align?: 'left' | 'center' | 'right';
}) => (
  <div className={`mb-12 ${align === 'center' ? 'text-center' : align === 'right' ? 'text-right' : 'text-left'}`}>
    <h2 className={`text-3xl md:text-5xl font-bold uppercase tracking-tight mb-4 ${light ? 'text-white' : 'text-gray-900'}`}>
      {title}
    </h2>
    {subtitle && (
      <div className={`h-1 w-24 bg-brand-green ${align === 'center' ? 'mx-auto' : ''}`} />
    )}
  </div>
);
