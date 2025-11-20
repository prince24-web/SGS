import React from 'react';

const features = [
  {
    id: '01',
    title: "The Grid",
    description: "A framework for organizing information. It is not a limitation, but a liberation."
  },
  {
    id: '02',
    title: "Typography",
    description: "Sans-serif typefaces express the spirit of a more progressive age."
  },
  {
    id: '03',
    title: "Asymmetry",
    description: "Dynamic balance over static symmetry. Movement through white space."
  }
];

export const Features: React.FC = () => {
  return (
    <section className="w-full border-b-2 border-swiss-black">
      <div className="grid grid-cols-1 md:grid-cols-3 divide-y-2 md:divide-y-0 md:divide-x-2 divide-swiss-black">
        {features.map((feature) => (
          <div key={feature.id} className="p-12 flex flex-col h-full hover:bg-swiss-gray transition-colors duration-300 group">
            <div className="mb-12 flex justify-between items-start">
              <span className="text-xs font-bold tracking-widest border border-swiss-black px-2 py-1 rounded-none group-hover:bg-swiss-red group-hover:text-white group-hover:border-swiss-red transition-colors">
                {feature.id}
              </span>
              <div className="w-4 h-4 bg-swiss-black rounded-none group-hover:bg-swiss-red transition-colors" />
            </div>
            <h3 className="text-3xl font-bold uppercase tracking-tight mb-4">{feature.title}</h3>
            <p className="text-sm text-gray-600 leading-relaxed mt-auto">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};