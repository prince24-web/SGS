import React from 'react';

export const About: React.FC = () => {
  return (
    <section className="w-full border-b-2 border-swiss-black p-12 md:p-24 grid grid-cols-1 md:grid-cols-12 gap-8">
      <div className="md:col-span-4">
        <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-8 leading-none">
          Less<br/>
          But<br/>
          Better
        </h2>
        <div className="w-12 h-2 bg-swiss-red mb-8"></div>
      </div>
      
      <div className="md:col-span-4 md:col-start-6 flex flex-col gap-8">
        <p className="text-lg font-bold leading-tight">
            We adhere to the principles of objective graphic design. Clarity, legibility, and objectivity are not just aesthetic choices—they are functional requirements.
        </p>
        <p className="text-sm text-gray-600 leading-relaxed">
            The grid system is an aid, not a guarantee. It permits a number of possible uses and each designer can look for a solution appropriate to his personal style. But one must learn how to use the grid; it is an art that requires practice.
        </p>
        
        <ul className="mt-8 space-y-4 border-t-2 border-gray-100 pt-8">
            {['Grid Systems', 'Universal Communication', 'Objective Photography'].map((item) => (
                <li key={item} className="flex items-center gap-4 text-sm font-bold uppercase tracking-widest">
                    <span className="w-2 h-2 bg-swiss-red"></span>
                    {item}
                </li>
            ))}
        </ul>
      </div>
    </section>
  );
};