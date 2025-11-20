import React, { useState } from 'react';
import { Button } from './Button';
import { generatePosterConcept } from '../services/geminiService';
import { PosterData } from '../types';

export const Showcase: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [loading, setLoading] = useState(false);
  const [poster, setPoster] = useState<PosterData | null>(null);

  const handleGenerate = async () => {
    if (!topic.trim()) return;
    setLoading(true);
    const data = await generatePosterConcept(topic);
    setPoster(data);
    setLoading(false);
  };

  return (
    <section id="showcase" className="w-full border-b-2 border-swiss-black min-h-screen flex flex-col md:flex-row">
      {/* Left: Controls */}
      <div className="w-full md:w-1/3 p-12 border-b-2 md:border-b-0 md:border-r-2 border-swiss-black flex flex-col justify-center bg-swiss-gray">
        <div className="mb-12">
          <h2 className="text-5xl font-black uppercase mb-6 leading-none tracking-tighter">
            Generative<br />Systems
          </h2>
          <p className="text-sm text-gray-600 mb-8">
            Input a subject to generate a Swiss International Style typographic composition concept.
          </p>
        </div>

        <div className="space-y-6">
          <div className="relative">
            <label className="block text-xs font-bold uppercase tracking-widest mb-2">Subject</label>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. Architecture, Jazz, Zurich"
              className="w-full bg-white border-2 border-swiss-black p-4 text-lg font-bold focus:outline-none focus:border-swiss-red rounded-none placeholder-gray-300"
              onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
            />
          </div>
          <Button 
            variant="solid" 
            onClick={handleGenerate} 
            disabled={loading || !topic} 
            className="w-full"
          >
            {loading ? "Calculating..." : "Generate Concept"}
          </Button>
        </div>
      </div>

      {/* Right: The Poster Canvas */}
      <div className="w-full md:w-2/3 p-12 md:p-24 flex items-center justify-center bg-white relative overflow-hidden group">
        {/* Grid Lines for decoration */}
        <div className="absolute inset-0 pointer-events-none opacity-10">
            <div className="w-full h-full grid grid-cols-6 grid-rows-6">
                {[...Array(36)].map((_, i) => (
                    <div key={i} className="border-[0.5px] border-black"></div>
                ))}
            </div>
        </div>

        {poster ? (
          <div className="w-full aspect-[3/4] max-w-md border-4 border-swiss-black p-8 relative flex flex-col justify-between shadow-none transition-all duration-500 bg-white z-10">
            {/* Header */}
            <div className="border-b-4 border-swiss-black pb-4 mb-8">
              <span className="block text-xs font-bold uppercase tracking-widest mb-1">Exhibition 2024</span>
              <span className="block text-xs font-bold uppercase tracking-widest text-swiss-red">Kunsthalle Zürich</span>
            </div>

            {/* Dynamic Content */}
            <div className="relative z-10 mix-blend-multiply">
               <h3 className="text-6xl font-black uppercase leading-[0.85] tracking-tighter break-words">
                {poster.headline}
              </h3>
            </div>

            {/* Geometric Shape */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 -z-0 opacity-20 group-hover:opacity-40 transition-opacity duration-500">
                {poster.visualElement === 'circle' && <div className="w-64 h-64 bg-swiss-red rounded-full" />}
                {poster.visualElement === 'square' && <div className="w-64 h-64 bg-swiss-red transform rotate-12" />}
                {poster.visualElement === 'triangle' && (
                    <div className="w-0 h-0 border-l-[128px] border-r-[128px] border-b-[256px] border-l-transparent border-r-transparent border-b-swiss-red" />
                )}
            </div>

            {/* Footer Text */}
            <div className="mt-8 pt-4 border-t-4 border-swiss-black">
              <p className="text-sm font-medium leading-tight max-w-[80%]">
                {poster.subtext}
              </p>
            </div>
          </div>
        ) : (
          <div className="text-center opacity-20">
            <h4 className="text-9xl font-black text-gray-300 uppercase">Null</h4>
            <p className="text-sm font-bold tracking-widest mt-4 text-black">Waiting for input</p>
          </div>
        )}
      </div>
    </section>
  );
};