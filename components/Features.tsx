import React from 'react';
import { FEATURES } from '../constants';

const Features: React.FC = () => {
  return (
    <section className="py-20 bg-cream/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-serif font-bold text-navy">O que está incluso no seu acompanhamento</h3>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((feature, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-sm text-center flex flex-col items-center hover:shadow-md transition-shadow">
              <div className="bg-cream p-4 rounded-full text-navy mb-4">
                <feature.icon size={28} />
              </div>
              <h4 className="font-bold text-navy mb-2">{feature.title}</h4>
              <p className="text-sm text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;