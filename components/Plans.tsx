import React from 'react';
import { PLANS } from '../constants';
import Button from './Button';
import { Check } from 'lucide-react';

const Plans: React.FC = () => {
  return (
    <section id="planos" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-softPurple font-sans font-bold uppercase tracking-wider text-sm mb-3">Investimento</h2>
          <h3 className="text-3xl md:text-5xl font-serif font-bold text-navy mb-6">
            Escolha seu plano de transformação
          </h3>
          <p className="text-gray-600 max-w-xl mx-auto break-words">
            Planos desenhados para diferentes necessidades e velocidades de resultado, com foco na sua saúde integral.
          </p>
        </div>

        {/* Alterado items-start para items-stretch (padrão do grid) para garantir mesma altura */}
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
          {PLANS.map((plan) => (
            <div 
              key={plan.id} 
              className={`relative bg-white rounded-[12px] overflow-hidden transition-all duration-300 flex flex-col h-full
                ${plan.recommended 
                  ? 'border-2 border-softPurple shadow-2xl scale-105 z-10' 
                  : 'border border-gray-100 shadow-lg hover:shadow-xl hover:-translate-y-1'
                }
              `}
            >
              {plan.recommended && (
                <div className="bg-softPurple text-white text-center text-xs font-bold uppercase tracking-wider py-2 font-sans">
                  Recomendado
                </div>
              )}
              
              <div className="p-6 md:p-8 flex-grow flex flex-col">
                <h4 className="text-xl font-bold text-navy mb-2 font-serif">{plan.name}</h4>
                <div className="text-sm text-gray-500 mb-6 font-medium font-sans">{plan.duration}</div>
                
                <div className="mb-6">
                  <span className="text-sm text-gray-400 font-sans">R$</span>
                  <span className="text-4xl font-serif font-bold text-navy">{plan.price.toLocaleString('pt-BR', { minimumFractionDigits: 0 })}</span>
                </div>

                <ul className="space-y-4 mb-8 flex-grow">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-gray-600 break-words">
                      <Check size={16} className="text-softPurple mt-0.5 flex-shrink-0" />
                      <span className="leading-tight">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 md:p-8 pt-0 mt-auto">
                 <Button 
                   variant={plan.recommended ? 'primary' : 'outline'} 
                   fullWidth
                   className={plan.recommended ? 'bg-navy hover:bg-[#0f2b5a] shadow-md' : 'border-gray-300 text-gray-600 hover:border-navy hover:text-navy'}
                 >
                   Escolher Plano
                 </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Plans;