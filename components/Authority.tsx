import React from 'react';
import { GraduationCap, Award, Stethoscope } from 'lucide-react';

const Authority: React.FC = () => {
  return (
    <section id="sobre" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 gap-16 items-center">
          
          <div className="relative order-2 lg:order-1">
             {/* Main Image Container */}
             <div className="aspect-[4/5] rounded-[12px] overflow-hidden shadow-2xl bg-gray-100 relative">
               <img 
                 src="https://picsum.photos/seed/doctor/600/750" 
                 alt="Dra. Aline Lima - Nutricionista Clínica Integrativa" 
                 className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
               />
               <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-navy/90 via-navy/60 to-transparent p-8">
                  <p className="text-white font-serif text-2xl font-bold">Dra. Aline Lima</p>
                  <p className="text-cream text-sm uppercase tracking-widest font-sans mt-1 opacity-90">Nutrição Clínica</p>
               </div>
             </div>
             
             {/* Floating Seal (Marca d'água/Logo Circular) */}
             <div className="absolute -bottom-8 -right-4 w-28 h-28 md:w-36 md:h-36 z-20">
                <img 
                  src="/Aline sublogo marca.jpg" 
                  alt="Selo CRN 84624" 
                  className="w-full h-full object-contain rounded-full shadow-xl border-4 border-white"
                />
             </div>

             {/* Decorative Element */}
             <div className="absolute -z-10 top-8 -left-8 w-full h-full border-2 border-cream rounded-[12px] hidden lg:block"></div>
          </div>

          <div className="order-1 lg:order-2 mb-12 lg:mb-0">
            <h2 className="text-softPurple font-sans font-bold uppercase tracking-wider text-sm mb-3">Sobre a Especialista</h2>
            <h3 className="text-3xl md:text-4xl font-serif font-bold text-navy mb-6 leading-tight">
              Excelência acadêmica e prática clínica humanizada
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed break-words font-sans">
              A Dra. Aline Lima é <strong>Graduada e Pós-graduanda em Nutrição Clínica pela USP</strong>. Com uma abordagem que une rigor científico e visão integrativa, ela compreende que a alimentação deve ser uma aliada da sua rotina, promovendo saúde sem sacrificar o prazer de viver.
            </p>
            
            <div className="space-y-6 font-sans">
              <div className="flex items-start gap-4">
                <div className="bg-cream/50 p-3 rounded-full text-navy shadow-sm">
                  <GraduationCap size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-navy">Formação de Elite</h4>
                  <p className="text-gray-600 text-sm break-words">Graduada e Pós-graduanda em Nutrição Clínica pela USP.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-cream/50 p-3 rounded-full text-navy shadow-sm">
                  <Stethoscope size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-navy">Especialidades Integradas</h4>
                  <p className="text-gray-600 text-sm break-words">Nutrição Estética, Saúde da Mulher, Emagrecimento, Metabolismo e Gastroenterologia.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-cream/50 p-3 rounded-full text-navy shadow-sm">
                  <Award size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-navy">Abordagem Humanizada</h4>
                  <p className="text-gray-600 text-sm break-words">Foco em ouvir o paciente e construir estratégias possíveis e prazerosas.</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Authority;