
import React from 'react';
import { CheckCircle } from 'lucide-react';
import { ACTIVE_IMAGES } from './constants';
import { Reveal } from './Reveal';

export const Services = () => {
  return (
    <div id="services">
      {/* Feature 1: Design (White) */}
      <section className="py-20 md:py-32 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-16 lg:gap-24">
            <div className="w-full md:w-1/2 order-2 md:order-1">
              <Reveal>
                <h2 className="text-5xl md:text-7xl font-bold text-gray-100 uppercase mb-[-2rem] md:mb-[-3rem] select-none pointer-events-none">
                  Vision
                </h2>
                <div className="relative z-10 pl-2">
                  <h3 className="text-4xl font-bold text-gray-900 uppercase mb-6">Design</h3>
                  <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                    <p className="font-semibold text-brand-green">In-house design team — one point of contact.</p>
                    <p>We capture your vision and create possibilities beyond imagination <br/><span className="italic text-gray-400">...but not beyond your budget.</span></p>
                    <div className="flex flex-col gap-4 border-l-2 border-gray-200 pl-4 mt-6">
                      <div className="flex items-center gap-3">
                        <CheckCircle className="text-brand-green w-5 h-5 flex-shrink-0" />
                        <span>Your builder sits next to your designer</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <CheckCircle className="text-brand-green w-5 h-5 flex-shrink-0" />
                        <span>Your designer is next to your project manager</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
            <div className="w-full md:w-1/2 order-1 md:order-2">
              <Reveal delay={200}>
                <div className="relative group">
                  <div className="absolute -inset-4 bg-brand-green/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <img 
                    src={ACTIVE_IMAGES.design_raw} 
                    alt="Design Team" 
                    className="relative w-full h-[400px] md:h-[500px] object-cover shadow-2xl rounded-sm"
                  />
                  <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-brand-green hidden md:flex items-center justify-center text-white font-bold p-2 text-center text-xs leading-tight rounded-sm shadow-lg">
                    CREATIVE<br/>SOLUTIONS
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Feature 2: Advice (Charcoal) */}
      <section className="py-20 md:py-32 bg-brand-dark text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-16 lg:gap-24">
            <div className="w-full md:w-1/2">
              <Reveal>
                <div className="relative">
                  <div className="absolute inset-0 border-2 border-brand-green transform translate-x-4 translate-y-4" />
                  <img 
                    src={ACTIVE_IMAGES.advice_raw} 
                    alt="Expert Advice" 
                    className="relative w-full h-[400px] md:h-[500px] object-cover shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
                  />
                </div>
              </Reveal>
            </div>
            <div className="w-full md:w-1/2">
              <Reveal delay={200}>
                <h2 className="text-5xl md:text-7xl font-bold text-gray-800 uppercase mb-[-2rem] md:mb-[-3rem] select-none pointer-events-none text-right">
                  Guide
                </h2>
                <div className="relative z-10 pr-2 md:text-right">
                  <h3 className="text-4xl font-bold text-white uppercase mb-6">Advice</h3>
                  <div className="space-y-6 text-lg text-gray-300 leading-relaxed">
                    <div className="md:ml-auto inline-block text-left md:text-right">
                      <p className="text-2xl font-light text-white mb-2">You know your business.</p>
                      <p className="text-2xl font-bold text-brand-green mb-6">We know construction.</p>
                    </div>
                    <p>
                      Let our team of experts guide you as you start your construction journey.
                      From greenfield developments or tenancy procurement to open-day advertising and all the trades in between.
                    </p>
                    <p className="font-medium text-white">
                      Whatever stage you’re at, we have the expertise to help.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Feature 3: Construct (White) */}
      <section className="py-20 md:py-32 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-16 lg:gap-24">
            <div className="w-full md:w-1/2 order-2 md:order-1">
              <Reveal>
                 <h2 className="text-5xl md:text-7xl font-bold text-gray-100 uppercase mb-[-2rem] md:mb-[-3rem] select-none pointer-events-none">
                  Build
                </h2>
                <div className="relative z-10 pl-2">
                  <h3 className="text-4xl font-bold text-gray-900 uppercase mb-6">Construct</h3>
                  <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                    <p className="uppercase tracking-widest text-sm font-bold text-gray-400">Nothing substitutes for quality</p>
                    <p className="text-xl text-gray-800">
                      Turn to the team with more than <br/>
                      <span className="text-brand-green font-bold text-3xl">100 years experience</span> <br/>
                      in the construction industry.
                    </p>
                    <p>
                      Drawing from local and national trades and suppliers, our team is available whether you are a sole-trader or a national brand, the little corner shop or the whole shopping mall.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
            <div className="w-full md:w-1/2 order-1 md:order-2">
              <Reveal delay={200}>
                <div className="relative overflow-hidden rounded-sm group">
                  <img 
                    src={ACTIVE_IMAGES.construct_raw} 
                    alt="Construction Site" 
                    className="w-full h-[400px] md:h-[500px] object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-80" />
                  <div className="absolute bottom-6 left-6 text-white">
                    <p className="font-bold text-xl">On Site</p>
                    <p className="text-sm opacity-80">Managing every detail</p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
