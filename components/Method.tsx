import React from 'react';
import { METHOD_STEPS } from '../constants';

const Method: React.FC = () => {
  return (
    <section id="metodo" className="py-24 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center mb-16 max-w-xl mx-auto">
          <p className="font-sans text-xs font-semibold uppercase tracking-widest text-purple mb-3">
            Como funciona
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-navy leading-tight mb-5">
            Método <span className="text-purple">RESULTA</span>
          </h2>
          <p className="font-sans text-muted text-lg leading-relaxed">
            Um protocolo estruturado em 3 fases para que você não apenas atinja seus objetivos — mas os mantenha para sempre.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-16 items-start">

          {/* ── Left Image Column ────────────────────────────────────── */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative group">
              {/* Decorative background shape */}
              <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-purple/20 rounded-3xl" />

              <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[3/4] bg-lightGray">
                <img
                  src="/assets/imagens/WhatsApp Image 2026-02-18 at 18.27.20.jpeg"
                  alt="Dra. Aline Lima — Atendimento clínico"
                  className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-105 brightness-[1.1] contrast-[1.05] saturate-[1.05]"
                  loading="lazy"
                />
                {/* Bottom gradient with name */}
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-navy/90 to-transparent p-7">
                  <p className="font-display text-white text-xl font-bold">Dra. Aline Lima</p>
                  <p className="font-sans text-cream text-[10px] uppercase tracking-widest mt-1 opacity-80">
                    Nutricionista Integrativa
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* ── Timeline Steps ─────────────────────────────────────── */}
          <div className="lg:col-span-7 space-y-0 order-1 lg:order-2">
            {METHOD_STEPS.map((step, index) => (
              <div key={step.number} className="relative flex gap-6 group">

                {/* Connector line */}
                {index < METHOD_STEPS.length - 1 && (
                  <div className="absolute left-6 top-14 bottom-0 w-0.5 bg-gradient-to-b from-purple to-purple/10" />
                )}

                {/* Step number bubble */}
                <div className="relative z-10 flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-white border-2 border-purple flex items-center justify-center font-display font-bold text-navy group-hover:bg-navy group-hover:text-white transition-all duration-300">
                    {step.number}
                  </div>
                </div>

                {/* Step content */}
                <div className="pb-12 pt-1 transition-transform duration-300 group-hover:translate-x-2">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-display text-xl font-bold text-navy leading-none">
                      {step.title}
                    </h3>
                    <span className="font-sans text-[10px] font-bold text-purple uppercase tracking-widest bg-purple/10 px-2 py-0.5 rounded">
                      {step.subtitle}
                    </span>
                  </div>
                  <p className="font-sans text-base text-muted leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}

            {/* Final focus point */}
            <div className="mt-4 p-8 bg-white rounded-3xl border border-lightGray shadow-sm relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 h-full bg-gold" />
              <p className="font-sans text-base text-navy leading-relaxed">
                <strong className="text-navy font-bold">Por que o intestino?</strong> 70% do seu sistema imunológico e 90% da sua serotonina dependem dele. Ignorar a saúde intestinal é tentar encher um balde furado.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Method;