import React from 'react';
import Button from './Button';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center">
          
          <div className="lg:col-span-6 text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-navy leading-[1.1] mb-6 drop-shadow-sm">
              Recupere sua energia e conquiste o corpo que deseja
            </h1>
            <p className="text-lg sm:text-xl text-gray-700 mb-8 max-w-2xl mx-auto lg:mx-0 font-light font-sans break-words leading-relaxed">
              Tratando a base de tudo: seu sistema digestivo. Nutrição Integrativa com foco em desinflamação e modulação intestinal para resultados duradouros.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button className="shadow-lg hover:shadow-xl">
                Quero iniciar minha transformação
              </Button>
              <a href="#metodo" className="inline-flex items-center justify-center px-8 py-3 text-base font-semibold text-navy hover:text-softPurple transition-colors font-sans">
                Conheça o Método
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 mt-16 lg:mt-0 relative">
             {/* Imagem com borda arredondada 12px */}
             <div className="relative rounded-[12px] overflow-hidden shadow-2xl border-[6px] border-white transform transition-transform duration-500 hover:scale-[1.01]">
                {/* Placeholder Image */}
                <img 
                  src="https://picsum.photos/600/700?grayscale" 
                  alt="Dra. Aline Lima atendendo paciente" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-navy/10 pointer-events-none"></div>
             </div>
             {/* Decorative element */}
             <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-softPurple rounded-full opacity-20 -z-10 blur-3xl"></div>
             <div className="absolute -top-6 -right-6 w-40 h-40 bg-navy rounded-full opacity-10 -z-10 blur-3xl"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;