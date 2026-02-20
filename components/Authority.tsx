import React from 'react';
import { GraduationCap, Award, Heart } from 'lucide-react';

const Authority: React.FC = () => {
  return (
    <section id="sobre" className="relative py-0 bg-[#0d1b31] overflow-hidden">
      {/* Organic texture dots */}
      <div className="absolute inset-0 opacity-[0.04]"
        style={{ backgroundImage: 'radial-gradient(circle, #c4963c 1px, transparent 1px)', backgroundSize: '28px 28px' }} />

      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 min-h-[700px]">

          {/* ── Left: Photo (full bleed) ──────────────────────────────── */}
          <div className="relative h-[60vw] lg:h-auto min-h-[400px] overflow-hidden">
            <img
              src="/assets/imagens/WhatsApp Image 2026-02-18 at 18.09.37.jpeg"
              alt="Dra. Aline Lima — Autoridade em Nutrição Integrativa"
              className="w-full h-full object-cover object-top"
              loading="lazy"
            />
            {/* Gradient blend to dark background */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#0d1b31]/80 hidden lg:block" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d1b31]/70 to-transparent lg:hidden" />
          </div>

          {/* ── Right: Copy ──────────────────────────────────────────── */}
          <div className="relative flex flex-col justify-center px-8 sm:px-12 lg:px-16 py-16 lg:py-24 z-10">

            <div className="inline-flex items-center gap-2 bg-gold/10 border border-gold/30 rounded-full px-4 py-1.5 mb-6 self-start">
              <span className="font-sans text-[10px] font-bold text-gold uppercase tracking-widest">
                A história por trás do método
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-8">
              Ela viveu o problema antes de{' '}
              <em className="text-gold not-italic">resolver para os outros</em>
            </h2>

            <div className="space-y-6 mb-12">
              <p className="font-sans text-base text-white/70 leading-relaxed">
                Aline Lima é paciente celíaca. O diagnóstico veio acompanhado de anos de desconforto, exaustão e a frustração de não se sentir compreendida pela medicina convencional.
              </p>

              <p className="font-sans text-base text-white/70 leading-relaxed">
                Essa jornada pessoal a levou a abandonar caminhos genéricos e mergulhar em uma <strong className="text-white font-semibold">Nutrição com base científica</strong> profunda, focada na barreira intestinal e na resposta imune.
              </p>
            </div>

            {/* Pull Quote */}
            <blockquote className="relative border-l-4 border-gold pl-6 mb-12">
              <p className="font-sans text-xl sm:text-2xl font-medium italic text-white leading-relaxed">
                "Eu não apenas estudei o intestino.{' '}
                <span className="text-gold not-italic font-semibold">Eu aprendi a silenciá-lo.</span>"
              </p>
              <cite className="block mt-3 font-sans text-xs text-white/50 uppercase tracking-widest not-italic">
                — Dra. Aline Lima, CRN3 84624
              </cite>
            </blockquote>

            {/* Icons/Badges */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/10">
              {[
                { icon: GraduationCap, label: 'Especialista', sub: 'em Intestino' },
                { icon: Award, label: 'Formada', sub: 'pela USP' },
                { icon: Heart, label: 'Foco no', sub: 'Paciente' },
              ].map(({ icon: Icon, label, sub }) => (
                <div key={label} className="text-center lg:text-left">
                  <Icon className="text-gold mb-2 mx-auto lg:mx-0" size={24} />
                  <p className="font-sans text-xs font-bold text-white uppercase tracking-wider">{label}</p>
                  <p className="font-sans text-[10px] text-white/40 uppercase">{sub}</p>
                </div>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Authority;