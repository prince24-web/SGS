import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full p-12 bg-swiss-black text-white">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
        <div className="col-span-2 md:col-span-1">
          <h3 className="text-2xl font-bold tracking-tighter mb-4">SWISS GRID STUDIO</h3>
          <p className="text-xs text-gray-400">Est. 2024</p>
        </div>
        
        <div className="flex flex-col gap-2">
            <h4 className="text-xs font-bold uppercase tracking-widest text-swiss-red mb-2">Index</h4>
            <a href="#" className="text-sm hover:text-swiss-red transition-colors">Home</a>
            <a href="#" className="text-sm hover:text-swiss-red transition-colors">Work</a>
            <a href="#" className="text-sm hover:text-swiss-red transition-colors">Studio</a>
        </div>

        <div className="flex flex-col gap-2">
            <h4 className="text-xs font-bold uppercase tracking-widest text-swiss-red mb-2">Social</h4>
            <a href="#" className="text-sm hover:text-swiss-red transition-colors">Instagram</a>
            <a href="#" className="text-sm hover:text-swiss-red transition-colors">Twitter</a>
            <a href="#" className="text-sm hover:text-swiss-red transition-colors">Email</a>
        </div>

        <div className="col-span-2 md:col-span-1 md:text-right mt-8 md:mt-0">
             <p className="text-[10px] uppercase tracking-widest text-gray-500">
                Typeset in Inter<br/>
                Grid System Active<br/>
                © 2024
             </p>
        </div>
      </div>
    </footer>
  );
};