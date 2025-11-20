import React from 'react';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { Showcase } from './components/Showcase';
import { About } from './components/About';
import { Footer } from './components/Footer';

function App() {
  return (
    <main className="min-h-screen w-full flex flex-col border-x-2 border-swiss-black max-w-[1920px] mx-auto bg-white shadow-2xl my-0 md:my-8">
        {/* Header / Nav Bar - Ultra Minimal */}
        <nav className="w-full p-6 md:p-8 border-b-2 border-swiss-black flex justify-between items-center bg-white sticky top-0 z-50">
            <div className="text-xl font-black tracking-tighter text-swiss-red">SGS.</div>
            <div className="hidden md:flex gap-8">
                <button className="text-xs font-bold uppercase tracking-widest hover:text-swiss-red transition-colors">Manifesto</button>
                <button className="text-xs font-bold uppercase tracking-widest hover:text-swiss-red transition-colors">Projects</button>
                <button className="text-xs font-bold uppercase tracking-widest hover:text-swiss-red transition-colors">Contact</button>
            </div>
            <div className="md:hidden">
                <div className="w-6 h-0.5 bg-black mb-1"></div>
                <div className="w-6 h-0.5 bg-black mb-1"></div>
                <div className="w-6 h-0.5 bg-black"></div>
            </div>
        </nav>

        <Hero />
        <Features />
        <Showcase />
        <About />
        <Footer />
    </main>
  );
}

export default App;