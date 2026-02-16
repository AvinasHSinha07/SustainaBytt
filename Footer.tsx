
import React from 'react';
import { Instagram, Facebook } from 'lucide-react';
import { ACTIVE_IMAGES } from './constants';

export const Footer = () => {
  return (
    <footer id="company" className="bg-brand-dark text-white pt-20 pb-10 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between gap-12 mb-16">
          
          {/* Brand Col */}
          <div className="md:w-1/3 space-y-6">
            <h4 className="text-2xl font-bold uppercase tracking-wider mb-6 border-b-2 border-brand-green inline-block pb-2">Our Company</h4>
            <div className="flex items-start gap-4">
               <img src={ACTIVE_IMAGES.badge_raw} alt="Certification" className="w-20 h-auto opacity-90" />
               <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                 Based in Albury/Wodonga, a family-owned company since 2006. Construction is in our DNA — third generation builders & plumbers.
               </p>
            </div>
            <div className="flex gap-4 mt-4">
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-brand-green transition-colors text-white">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-brand-green transition-colors text-white">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          {/* Info Cols */}
          <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-3 gap-8 text-sm">
             <div>
               <h5 className="font-bold text-gray-200 uppercase mb-4">Head Office</h5>
               <p className="text-brand-green mb-2 text-xs font-bold uppercase tracking-widest">By Appointment Only</p>
               <address className="not-italic text-gray-400 space-y-1">
                 <p>1/330 Kiewa St,</p>
                 <p>Albury, NSW 2640</p>
               </address>
             </div>
             <div>
               <h5 className="font-bold text-gray-200 uppercase mb-4">Workshop</h5>
               <address className="not-italic text-gray-400 space-y-1">
                 <p>1/330 Kiewa St,</p>
                 <p>Albury, NSW 2640</p>
               </address>
             </div>
             <div>
               <h5 className="font-bold text-gray-200 uppercase mb-4">Contact</h5>
               <div className="text-gray-400 space-y-2">
                 <p><span className="text-gray-500">Alex:</span> <a href="tel:0438122185" className="hover:text-white transition-colors">0438 122 185</a></p>
                 <p><span className="text-gray-500">David:</span> <a href="tel:0417474040" className="hover:text-white transition-colors">0417 474 040</a></p>
               </div>
             </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 gap-4">
          <p>© {new Date().getFullYear()} Sustainabylt PTY LTD. All Rights Reserved.</p>
          <div className="flex gap-6">
            <span>ABN: XX XXX XXX XXX</span>
            <span>Licence: XXXXXX</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
