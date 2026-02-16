
import React from 'react';
import { Navigation } from './Navigation';
import { Hero } from './Hero';
import { Services } from './Services';
import { Projects } from './Projects';
import { Contact } from './Contact';
import { Footer } from './Footer';
import { ScrollToTop } from './ScrollToTop';

/**
 * MAIN APP
 */
export default function App() {
  return (
    <div className="font-sans antialiased text-gray-900 bg-white min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-grow">
        <Hero />
        <Services />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
