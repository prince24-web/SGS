import React from 'react';
import { Button } from './Button';

export const Hero: React.FC = () => {
  return (
    <section className="w-full border-b-2 border-swiss-black min-h-[80vh] flex flex-col justify-between p-6 md:p-12 lg:p-24 relative overflow-hidden">
      {/* Abstract Background Grid Line */}
      <div className="absolute top-0 right-[20%] h-full w-[1px] bg-gray-200 -z-10 hidden md:block" />
      <div className="absolute top-[40%] left-0 w-full h-[1px] bg-gray-200 -z-10" />

      <div className="max-w-7xl w-full mx-auto h-full flex flex-col justify-center flex-grow mt-12 md:mt-0">
        <h1 className="text-[12vw] leading-[0.8] font-black tracking-tighter text-swiss-black uppercase mix-blend-multiply">
          Design<br />
          Is<br />
          <span className="text-swiss-red">Order</span>
        </h1>
      </div>

      <div className="max-w-7xl w-full mx-auto flex flex-col md:flex-row items-start md:items-end justify-between mt-12 gap-8">
        <div className="max-w-sm">
          <h2 className="text-lg font-bold mb-4 border-l-4 border-swiss-red pl-4">
            International Typographic Style
          </h2>
          <p className="text-sm leading-relaxed text-gray-600">
            Objective photography and text. Asymmetric layout. 
            Mathematical grids. We bring structure to chaos.
          </p>
        </div>
        <Button variant="solid" onClick={() => document.getElementById('showcase')?.scrollIntoView({behavior: 'smooth'})}>
          Explore System
        </Button>
      </div>
    </section>
  );
};