import React from 'react';
import { METHOD_STEPS } from '../constants';
import { Leaf } from 'lucide-react';

const Method: React.FC = () => {
  return (
    <section id="metodo" className="py-24 bg-navy text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-cream font-sans font-bold uppercase tracking-wider text-sm mb-3">O Caminho para a Saúde</h2>
          <h3 className="text-3xl md:text-5xl font-serif font-bold text-white mb-6">
            Método RESULTA
          </h3>
          <p className="text-gray-300 max-w-2xl mx-auto text-lg font-light leading-relaxed">
            Te ouvir é muito importante para mim. Por isso, desenvolvi um protocolo estruturado em 3 fases essenciais para garantir que você não apenas atinja seus objetivos, mas mantenha-os para sempre.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {METHOD_STEPS.map((step) => (
            <div key={step.number} className="relative group">
              <div className="bg-[#1f4b8f] rounded-2xl p-8 h-full border border-[#2d5ca8] transition-all duration-300 hover:-translate-y-2 hover:bg-[#26559e] hover:shadow-2xl flex flex-col">
                <div className="absolute -top-6 left-8 bg-softPurple text-white w-12 h-12 flex items-center justify-center rounded-full text-xl font-bold shadow-lg ring-4 ring-navy font-serif">
                  {step.number}
                </div>
                <h4 className="mt-6 text-2xl font-serif font-bold text-cream mb-4">{step.title}</h4>
                <p className="text-gray-200 leading-relaxed font-sans text-sm md:text-base flex-grow">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Diferencial Técnico: Saúde Intestinal */}
        <div className="bg-cream rounded-2xl p-8 md:p-12 shadow-xl border-l-8 border-softPurple">
          <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">
            <div className="bg-white p-4 rounded-full text-navy shadow-md shrink-0">
               <Leaf size={40} />
            </div>
            <div>
              <h4 className="text-2xl font-serif font-bold text-navy mb-3">
                Por que focar na Saúde Intestinal?
              </h4>
              <p className="text-gray-700 leading-relaxed font-sans text-lg">
                Diferente de dietas restritivas que agridem o corpo, meu acompanhamento foca na <strong>modulação intestinal</strong>. 
                Cuidar do intestino é o segredo para acelerar o metabolismo, melhorar a imunidade e garantir absorção real de nutrientes. 
                Tratamos a raiz da inflamação para que seu emagrecimento seja uma consequência natural da sua saúde.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Method;