
import React, { useState, useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight, ArrowUpRight, Maximize2 } from 'lucide-react';
import { ACTIVE_IMAGES } from './constants';

export const Projects = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  const openModal = (index: number) => {
    setActiveIndex(index);
    setModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setModalOpen(false);
    document.body.style.overflow = 'unset';
  };

  const nextImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setActiveIndex((prev) => (prev + 1) % ACTIVE_IMAGES.projects.length);
  };

  const prevImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setActiveIndex((prev) => (prev - 1 + ACTIVE_IMAGES.projects.length) % ACTIVE_IMAGES.projects.length);
  };

  // Keyboard navigation for modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!modalOpen) return;
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalOpen]);

  // Determine grid span based on index for a "Masonry" feel
  const getGridClasses = (index: number) => {
    // Pattern: Big, Small, Small, Wide, Small, Small...
    const patternIndex = index % 6;
    if (patternIndex === 0) return "md:col-span-2 md:row-span-2"; // Big Square
    if (patternIndex === 3) return "md:col-span-2 md:row-span-1"; // Wide Rectangle
    return "md:col-span-1 md:row-span-1"; // Standard Square
  };

  return (
    <section 
        id="projects" 
        ref={sectionRef}
        className="py-32 bg-[#0a0a0a] relative"
    >
      <div className="max-w-[1600px] mx-auto px-6">
        
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-end mb-20 pb-8 border-b border-white/10 gap-8">
            <div className="space-y-4">
                <div className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-brand-green animate-pulse"></span>
                    <span className="text-brand-green font-bold tracking-[0.2em] uppercase text-xs">Our Work</span>
                </div>
                <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-none">
                    Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-500 to-white">Projects</span>
                </h2>
            </div>
            
            <div className="flex items-center gap-12 text-white/40">
                <div className="hidden md:block">
                   <p className="text-2xl font-bold text-white">100+</p>
                   <p className="text-xs uppercase tracking-wider">Completed Builds</p>
                </div>
                <div className="hidden md:block">
                   <p className="text-2xl font-bold text-white">18</p>
                   <p className="text-xs uppercase tracking-wider">Years Experience</p>
                </div>
            </div>
        </div>

        {/* 
            Premium Masonry Grid 
        */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[300px] md:auto-rows-[250px] lg:auto-rows-[300px]">
             {ACTIVE_IMAGES.projects.slice(0, 10).map((img, i) => (
                <div 
                    key={img.id}
                    className={`
                        group relative overflow-hidden bg-gray-900 cursor-none-target
                        ${getGridClasses(i)}
                    `}
                    onClick={() => openModal(i)}
                >
                    {/* Image Layer */}
                    <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105">
                         <img 
                            src={img.src} 
                            alt={img.title} 
                            className="w-full h-full object-cover filter brightness-[0.8] grayscale-[0.2] group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700"
                            loading="lazy"
                         />
                    </div>

                    {/* Overlay Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
                    
                    {/* Hover Reveal Content */}
                    <div className="absolute inset-0 p-6 flex flex-col justify-end translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                        <div className="overflow-hidden">
                             <p className="text-brand-green text-[10px] font-bold uppercase tracking-widest mb-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 translate-y-full group-hover:translate-y-0">
                                Commercial
                             </p>
                        </div>
                        <div className="flex justify-between items-end border-t border-white/20 pt-4 mt-2 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-150">
                            <h3 className="text-white text-lg md:text-xl font-bold leading-tight max-w-[80%]">
                                {img.title}
                            </h3>
                            <div className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white group-hover:bg-brand-green group-hover:text-white transition-colors duration-300">
                                <ArrowUpRight size={14} />
                            </div>
                        </div>
                    </div>

                    {/* Hover Outline */}
                    <div className="absolute inset-0 border-2 border-brand-green/0 group-hover:border-brand-green/100 transition-colors duration-500 pointer-events-none" />
                </div>
             ))}
             
             {/* "View More" Tile */}
             <div className="col-span-1 md:col-span-1 md:row-span-1 relative bg-brand-dark border border-white/10 flex flex-col items-center justify-center group cursor-pointer hover:bg-brand-green transition-colors duration-500">
                 <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center mb-4 group-hover:bg-white group-hover:text-brand-green transition-all duration-500">
                     <ArrowUpRight size={24} className="text-white group-hover:text-brand-green" />
                 </div>
                 <span className="text-white text-xs font-bold uppercase tracking-widest">View All Works</span>
             </div>
        </div>

      </div>

      {/* Immersive Modal (Lightbox) */}
      {modalOpen && (
        <div 
          className="fixed inset-0 z-[110] bg-[#050505]/98 backdrop-blur-xl flex flex-col animate-fade-in"
          onClick={closeModal}
        >
            {/* Modal Controls */}
            <div className="absolute top-0 w-full p-6 flex justify-between items-center z-50 pointer-events-none">
                 <div className="pointer-events-auto flex items-center gap-2">
                    <span className="text-brand-green font-mono text-sm">0{activeIndex + 1}</span>
                    <div className="w-12 h-[1px] bg-white/20"></div>
                    <span className="text-white/40 font-mono text-sm">0{ACTIVE_IMAGES.projects.length}</span>
                 </div>
                 <button 
                    onClick={closeModal} 
                    className="pointer-events-auto w-10 h-10 rounded-full bg-white/10 hover:bg-brand-green hover:text-white text-white/60 flex items-center justify-center transition-all duration-300"
                 >
                    <X size={20} />
                 </button>
            </div>

            {/* Content */}
            <div className="flex-1 flex items-center justify-center p-4 md:p-12 h-full w-full">
                
                {/* Arrow Left */}
                <button 
                    onClick={prevImage} 
                    className="hidden md:flex absolute left-8 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full border border-white/10 hover:border-brand-green hover:bg-brand-green/10 text-white/50 hover:text-brand-green items-center justify-center transition-all duration-300 z-50"
                >
                    <ChevronLeft size={24} />
                </button>

                <div 
                    className="relative max-w-7xl w-full h-[70vh] flex flex-col items-center justify-center"
                    onClick={(e) => e.stopPropagation()}
                >
                    <div className="relative w-full h-full">
                        <img 
                            key={activeIndex}
                            src={ACTIVE_IMAGES.projects[activeIndex].src} 
                            alt={ACTIVE_IMAGES.projects[activeIndex].title} 
                            className="w-full h-full object-contain animate-fade-in" 
                        />
                    </div>
                    
                    <div className="absolute -bottom-16 left-0 text-left animate-fade-in-up">
                        <p className="text-brand-green text-xs font-bold uppercase tracking-widest mb-1">Commercial Construction</p>
                        <h3 className="text-2xl md:text-4xl font-bold text-white">
                            {ACTIVE_IMAGES.projects[activeIndex].title}
                        </h3>
                    </div>
                </div>

                {/* Arrow Right */}
                <button 
                    onClick={nextImage} 
                    className="hidden md:flex absolute right-8 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full border border-white/10 hover:border-brand-green hover:bg-brand-green/10 text-white/50 hover:text-brand-green items-center justify-center transition-all duration-300 z-50"
                >
                    <ChevronRight size={24} />
                </button>
            </div>
            
             {/* Mobile Controls */}
             <div className="md:hidden absolute bottom-0 w-full p-6 flex justify-between z-50 pointer-events-none">
                 <button onClick={prevImage} className="pointer-events-auto w-12 h-12 bg-gray-800 text-white flex items-center justify-center rounded-full"><ChevronLeft/></button>
                 <button onClick={nextImage} className="pointer-events-auto w-12 h-12 bg-gray-800 text-white flex items-center justify-center rounded-full"><ChevronRight/></button>
            </div>
        </div>
      )}
    </section>
  );
};
