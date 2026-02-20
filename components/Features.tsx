import React from 'react';
import { FEATURES } from '../constants';

const Features: React.FC = () => {
  return (
    <section id="experiencia" className="py-24" style={{ backgroundColor: '#E8E5D6' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16 max-w-xl mx-auto">
          <p className="font-sans text-xs font-semibold uppercase tracking-widest mb-3"
            style={{ color: '#7F799D' }}>
            Sua jornada começa aqui
          </p>
          <h2 className="font-display font-bold leading-tight mb-5"
            style={{ fontSize: 'clamp(1.9rem, 4vw, 3rem)', color: '#153972' }}>
            Uma experiência{' '}
            <em className="not-italic" style={{ color: '#7F799D' }}>premium</em>
            {' '}do início ao fim
          </h2>
          <p className="font-sans text-lg leading-relaxed" style={{ color: '#5A5A6B' }}>
            Você não está apenas comprando consultas. Está entrando em um ecossistema de suporte desenhado para o seu resultado.
          </p>
        </div>

        {/* Feature cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((feature, index) => (
            <div
              key={index}
              className="group bg-white rounded-3xl p-8 shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-1 text-center flex flex-col items-center border"
              style={{ borderColor: 'rgba(21,57,114,0.07)' }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = 'rgba(197,160,89,0.35)')}
              onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(21,57,114,0.07)')}
            >
              {/* Icon */}
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mb-6 transition-all duration-300 shadow-sm group-hover:shadow-gold"
                style={{ backgroundColor: '#E8E5D6' }}
                ref={el => {
                  if (!el) return;
                  (el as HTMLDivElement).addEventListener('mouseenter', () => {
                    el.style.background = 'linear-gradient(135deg, #C5A059, #E3C986)';
                  });
                  (el as HTMLDivElement).addEventListener('mouseleave', () => {
                    el.style.background = '#E8E5D6';
                  });
                }}
              >
                <feature.icon
                  size={28}
                  className="transition-colors duration-300"
                  style={{ color: '#153972' }}
                />
              </div>

              {/* Index number */}
              <span className="font-sans text-xs font-bold uppercase tracking-widest mb-2"
                style={{ color: 'rgba(197,160,89,0.6)' }}>
                0{index + 1}
              </span>

              <h3 className="font-display font-bold text-xl mb-3 leading-tight"
                style={{ color: '#153972' }}>
                {feature.title}
              </h3>

              <p className="font-sans text-sm leading-relaxed" style={{ color: '#5A5A6B' }}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <p className="text-center font-sans text-xs mt-10 uppercase tracking-wider"
          style={{ color: 'rgba(90,90,107,0.5)' }}>
          Incluso em todos os acompanhamentos · Personalizado para você
        </p>

      </div>
    </section>
  );
};

export default Features;