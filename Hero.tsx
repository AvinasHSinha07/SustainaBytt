
import React, { useState, useEffect } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { HERO_SLIDES } from './constants';
import { Button } from './Button';

export const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
    // Carousel Auto-play
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <section className="relative h-screen min-h-[800px] w-full flex items-center overflow-hidden bg-brand-dark">
      
      {/* 1. Background Carousel */}
      <div className="absolute inset-0 z-0 select-none">
        {HERO_SLIDES.map((slide, index) => (
          <div 
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
          >
             <div className="absolute inset-0 bg-black/40 z-10" /> {/* Overlay for text contrast */}
             <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-brand-dark/30 z-10" />
             
             <img 
                src={slide} 
                alt={`Sustainabylt Project ${index + 1}`} 
                className={`w-full h-full object-cover object-center transform transition-transform duration-[8000ms] ease-linear ${index === currentSlide ? 'scale-110' : 'scale-100'}`}
             />
          </div>
        ))}
      </div>

      {/* 2. Main Content */}
      <div className="relative z-20 w-full max-w-[1400px] mx-auto px-6 lg:px-12 flex flex-col justify-center h-full pt-20">
        <div className="max-w-4xl mx-auto text-center">
          
          {/* Top Tagline */}
          <div className={`flex items-center justify-center gap-4 mb-8 transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <span className="h-[1px] w-8 md:w-16 bg-white/40"></span>
            <span className="text-brand-green font-bold tracking-[0.3em] text-xs md:text-sm uppercase">Commercial Construction</span>
            <span className="h-[1px] w-8 md:w-16 bg-white/40"></span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-black text-white leading-[0.9] tracking-tighter mb-10">
             <div className="overflow-hidden">
               <span className={`block transition-transform duration-1000 delay-300 ${isLoaded ? 'translate-y-0' : 'translate-y-[110%]'}`}>
                 OUR BUSINESS
               </span>
             </div>
             <div className="overflow-hidden">
               <span className={`block transition-transform duration-1000 delay-500 ${isLoaded ? 'translate-y-0' : 'translate-y-[110%]'}`}>
                 IS TO BUILD
               </span>
             </div>
             <div className="overflow-hidden pb-4"> {/* Padding for descenders */}
               <span className={`block text-transparent bg-clip-text bg-gradient-to-r from-brand-green to-emerald-200 transition-transform duration-1000 delay-700 ${isLoaded ? 'translate-y-0' : 'translate-y-[110%]'}`}>
                 YOUR BUSINESS
               </span>
             </div>
          </h1>

          {/* Sub Features */}
          <div className={`flex flex-wrap justify-center gap-6 md:gap-12 mb-12 transition-all duration-1000 delay-1000 ${isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
            {["Design", "Construct", "Develop"].map((item) => (
              <div key={item} className="flex items-center text-white/80 text-sm font-bold tracking-[0.2em] uppercase">
                <span className="w-1.5 h-1.5 bg-brand-green rounded-full mr-3 shadow-[0_0_10px_#10b981]" />
                {item}
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div className={`flex flex-col sm:flex-row items-center justify-center gap-5 transition-all duration-1000 delay-[1200ms] ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <Button href="#contact" variant="primary" className="h-14 px-12 text-sm md:text-base shadow-[0_0_40px_-10px_rgba(16,185,129,0.5)] hover:shadow-[0_0_60px_-10px_rgba(16,185,129,0.7)] group">
              Start Your Project <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button href="#projects" variant="outline" className="h-14 px-12 text-sm md:text-base hover:bg-white hover:text-brand-dark hover:border-white transition-all duration-300">
              View Portfolio
            </Button>
          </div>

        </div>
      </div>
      
      {/* 3. Bottom Controls */}
      <div className="absolute bottom-0 left-0 w-full z-20 px-6 lg:px-12 pb-8 flex justify-between items-end">
        
        {/* Carousel Dots */}
        <div className="flex gap-3">
          {HERO_SLIDES.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`h-1 transition-all duration-500 rounded-full ${index === currentSlide ? 'w-12 bg-brand-green' : 'w-4 bg-white/20 hover:bg-white/60'}`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Scroll Indicator */}
        <div 
          onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
          className="hidden md:flex items-center gap-4 text-white/40 hover:text-white transition-colors cursor-pointer group"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold group-hover:text-brand-green transition-colors">Scroll</span>
          <div className="w-[1px] h-12 bg-white/20 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1/2 bg-brand-green animate-slide-down" />
          </div>
        </div>

      </div>

      <style>{`
        @keyframes slide-down {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(200%); }
        }
        .animate-slide-down {
          animation: slide-down 2s cubic-bezier(0.76, 0, 0.24, 1) infinite;
        }
      `}</style>
    </section>
  );
};
