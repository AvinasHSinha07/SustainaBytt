
import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Phone, ArrowRight } from 'lucide-react';
import { NAV_LINKS, ACTIVE_IMAGES } from './constants';
import { Button } from './Button';

export const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Design State Logic
  const navClasses = isScrolled 
    ? 'bg-white/90 backdrop-blur-xl shadow-md py-3 border-b border-gray-100' 
    : 'bg-transparent py-8 border-b border-white/5';
    
  const textClasses = isScrolled 
    ? 'text-gray-800' 
    : 'text-white';

  // Logo Logic
  const logoClasses = isScrolled
    ? '' 
    : 'brightness-0 invert'; 

  return (
    <>
      <nav className={`fixed top-0 w-full z-[100] transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${navClasses}`}>
        <div className="max-w-[1600px] mx-auto px-6 lg:px-12 flex justify-between items-center relative">
          
          {/* 1. Brand Logo */}
          <a href="#" className="relative z-50 flex items-center gap-2 group">
            <img 
              src={ACTIVE_IMAGES.logo_raw} 
              alt="Sustainabylt" 
              className={`h-8 md:h-10 w-auto object-contain transition-all duration-500 ${logoClasses}`}
            />
          </a>

          {/* 2. Centered Navigation (Desktop) */}
          <div className="hidden lg:flex items-center absolute left-1/2 transform -translate-x-1/2 gap-12">
            {NAV_LINKS.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className={`text-[11px] font-bold uppercase tracking-[0.2em] transition-all duration-300 relative group py-2 ${textClasses} hover:text-brand-green`}
              >
                {link.name}
                <span className={`absolute -bottom-1 left-1/2 w-0 h-[2px] bg-brand-green transition-all duration-300 group-hover:w-full group-hover:left-0`} />
              </a>
            ))}
             {/* Simple dropdown trigger */}
             <div className="relative group cursor-pointer py-2">
                <span className={`flex items-center text-[11px] font-bold uppercase tracking-[0.2em] transition-colors ${textClasses} hover:text-brand-green`}>
                  More <ChevronDown className="w-3 h-3 ml-1 opacity-70" />
                </span>
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-8 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                  <div className="w-48 bg-white shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] rounded-sm py-3 border-t-2 border-brand-green ring-1 ring-black/5">
                    {['Careers', 'News', 'Safety', 'FAQ'].map(item => (
                      <a key={item} href="#" className="block px-6 py-3 text-xs font-bold uppercase tracking-wider text-gray-500 hover:bg-gray-50 hover:text-brand-green transition-colors">
                        {item}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
          </div>

          {/* 3. Right Actions */}
          <div className="hidden lg:flex items-center gap-8">
            <a 
              href="tel:0438122185" 
              className={`flex items-center gap-3 group ${textClasses}`}
            >
              <div className={`w-9 h-9 rounded-full flex items-center justify-center border transition-all duration-300 ${isScrolled ? 'border-gray-200 text-brand-green group-hover:border-brand-green' : 'border-white/20 text-white group-hover:bg-white/10'}`}>
                <Phone size={14} />
              </div>
              <div className="flex flex-col text-right">
                <span className="text-[9px] uppercase tracking-widest opacity-60 font-bold">Project Enquiry</span>
                <span className="text-xs font-bold font-mono tracking-tighter">0438 122 185</span>
              </div>
            </a>

            <a 
              href="#contact" 
              className={`
                relative overflow-hidden rounded-full px-8 py-3 text-xs font-bold uppercase tracking-widest transition-all duration-300 group
                ${isScrolled 
                  ? 'bg-brand-dark text-white shadow-lg hover:shadow-xl hover:bg-brand-green' 
                  : 'bg-white text-brand-dark hover:bg-brand-green hover:text-white shadow-[0_0_20px_rgba(255,255,255,0.3)]'
                }
              `}
            >
              <span className="relative z-10 flex items-center gap-2">
                Get Quote
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </span>
            </a>
          </div>

          {/* Mobile Toggle */}
          <button 
            className={`lg:hidden z-50 p-2 transition-colors ${isScrolled || mobileMenuOpen ? 'text-gray-900' : 'text-white'}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Full Screen Mobile Menu */}
      <div className={`fixed inset-0 bg-brand-dark z-40 transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${mobileMenuOpen ? 'opacity-100 visible clip-path-full' : 'opacity-0 invisible clip-path-circle'} lg:hidden`}>
        {/* Background Texture */}
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')]" />
        
        <div className="flex flex-col h-full justify-center p-8 relative z-10">
          <div className="flex flex-col space-y-6">
            {NAV_LINKS.map((link, idx) => (
              <a 
                key={link.name} 
                href={link.href} 
                className={`text-5xl md:text-6xl font-black uppercase text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500 hover:to-brand-green transition-all duration-300 ${mobileMenuOpen ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'}`}
                style={{ transitionDelay: `${100 + idx * 50}ms`, WebkitTextStroke: '1px rgba(255,255,255,0.1)' }}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className={`mt-12 space-y-8 transition-all duration-500 delay-300 ${mobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
             <div className="w-24 h-1 bg-brand-green" />
             <div className="text-gray-400 space-y-1">
                <p className="text-sm uppercase tracking-widest font-bold text-white mb-2">Contact</p>
                <p className="text-xl text-white">0438 122 185</p>
                <p>1/330 Kiewa St, Albury, NSW 2640</p>
             </div>
             <Button href="#contact" onClick={() => setMobileMenuOpen(false)} className="w-full justify-between group bg-white text-brand-dark">
               Start Project <ArrowRight className="group-hover:translate-x-1 transition-transform"/>
             </Button>
          </div>
        </div>
      </div>
    </>
  );
};
