
import React, { useState } from 'react';
import { Phone, MapPin, CheckCircle } from 'lucide-react';
import { Button } from './Button';
import { Reveal } from './Reveal';

export const Contact = () => {
  const [formStatus, setFormStatus] = useState<'idle' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTimeout(() => setFormStatus('success'), 1000);
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <Reveal>
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-black text-gray-900 uppercase leading-tight">
                Let's Start<br/>
                With <span className="text-brand-green">Hello!</span>
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed max-w-md">
                Whether you have an idea on the back of a napkin or plans ready to go… give us a call today and find out how Sustainabylt can build your business.
              </p>
              
              <div className="pt-8 space-y-4">
                <div className="flex items-center gap-4 text-gray-700">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-brand-green">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="font-bold uppercase text-xs text-gray-400">Call Us</p>
                    <p className="font-semibold">0438 122 185</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-gray-700">
                   <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-brand-green">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="font-bold uppercase text-xs text-gray-400">Visit Us</p>
                    <p className="font-semibold">1/330 Kiewa St, Albury NSW 2640</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="bg-gray-50 p-8 md:p-10 rounded-sm shadow-inner border border-gray-100">
              {formStatus === 'success' ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4 min-h-[400px]">
                  <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">Message Sent!</h3>
                  <p className="text-gray-600">Thank you for reaching out. We'll be in touch shortly.</p>
                  <button onClick={() => setFormStatus('idle')} className="text-brand-green font-semibold underline mt-4">Send another message</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-xs font-bold uppercase text-gray-500 tracking-wider">Name</label>
                      <input 
                        required 
                        type="text" 
                        id="name" 
                        className="w-full bg-white border border-gray-300 px-4 py-3 rounded-sm focus:outline-none focus:border-brand-green focus:ring-1 focus:ring-brand-green transition-all"
                        placeholder="Your Name"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-xs font-bold uppercase text-gray-500 tracking-wider">Email</label>
                      <input 
                        required 
                        type="email" 
                        id="email" 
                        className="w-full bg-white border border-gray-300 px-4 py-3 rounded-sm focus:outline-none focus:border-brand-green focus:ring-1 focus:ring-brand-green transition-all"
                        placeholder="email@example.com"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="subject" className="text-xs font-bold uppercase text-gray-500 tracking-wider">Subject</label>
                    <input 
                      required 
                      type="text" 
                      id="subject" 
                      className="w-full bg-white border border-gray-300 px-4 py-3 rounded-sm focus:outline-none focus:border-brand-green focus:ring-1 focus:ring-brand-green transition-all"
                      placeholder="Project Inquiry"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-xs font-bold uppercase text-gray-500 tracking-wider">Message</label>
                    <textarea 
                      required 
                      id="message" 
                      rows={5}
                      className="w-full bg-white border border-gray-300 px-4 py-3 rounded-sm focus:outline-none focus:border-brand-green focus:ring-1 focus:ring-brand-green transition-all resize-none"
                      placeholder="Tell us about your project..."
                    ></textarea>
                  </div>
                  <Button variant="primary" className="w-full">Send Message</Button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
