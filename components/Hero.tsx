import React from 'react';
import { CalendarCheck, MessageCircle, Download, Award, Users, Star } from 'lucide-react';
import { WHATSAPP_NUMBER, WHATSAPP_MESSAGE } from '../constants';
import { trackWhatsAppLead } from '../services/bookingService';

interface HeroProps {
  onOpenLeadModal: () => void;
  onOpenBookingModal: () => void;
}

const Hero: React.FC<HeroProps> = ({ onOpenLeadModal, onOpenBookingModal }) => {
  const handleWhatsApp = () => {
    trackWhatsAppLead(); // Webhook 2 — fire & forget, zero friction
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
      '_blank'
    );
  };

  return (
    <section className="relative min-h-screen overflow-hidden flex items-center" style={{ backgroundColor: '#E0E0E0' }}>

      {/* Subtle geometric background pattern */}
      <div className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'80\' height=\'80\' viewBox=\'0 0 80 80\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'%23153972\'%3E%3Ccircle cx=\'40\' cy=\'40\' r=\'1.5\'/%3E%3C/g%3E%3C/svg%3E")',
          backgroundSize: '40px 40px'
        }}
      />

      {/* Gold accent line — top edge */}
      <div className="absolute top-0 left-0 right-0 h-[3px]"
        style={{ background: 'linear-gradient(to right, transparent, #C5A059, #E3C986, #C5A059, transparent)' }} />

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-28 pb-16 lg:pt-36 lg:pb-24">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* ── Copy Column ─────────────────────────────────────── */}
          <div className="lg:col-span-6 xl:col-span-5 text-center lg:text-left order-2 lg:order-1 relative z-20">

            {/* Eyebrow badge */}
            <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-8 border"
              style={{ backgroundColor: '#E8E5D6', borderColor: 'rgba(197,160,89,0.3)' }}>
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#C5A059' }} />
              <span className="font-sans text-[11px] font-semibold uppercase tracking-widest"
                style={{ color: '#7F799D' }}>
                Pós-Graduada pela USP · CRN3 84624
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-display font-bold leading-[1.05] mb-6"
              style={{ fontSize: 'clamp(2.4rem, 5vw, 3.75rem)', color: '#153972' }}>
              Recupere sua liberdade e{' '}
              <span className="text-gold-gradient">vitalidade</span>{' '}
              tratando a{' '}
              <em className="not-italic" style={{ color: '#7F799D' }}>raiz de tudo</em>
              {': '}seu intestino.
            </h1>

            {/* Sub-copy */}
            <p className="font-sans text-base leading-relaxed mb-10 max-w-lg mx-auto lg:mx-0"
              style={{ color: '#5A5A6B' }}>
              Nutrição Integrativa que trata a{' '}
              <strong className="font-semibold" style={{ color: '#153972' }}>causa</strong>, não o sintoma.
              Diga adeus às dietas restritivas e aos desconfortos que roubam sua qualidade de vida.
            </p>

            {/*
             * DUAL CTA — Estratégia de Dual-Booking:
             * ─────────────────────────────────────────────────────
             * Primário (Gold): alta intenção → abre BookingModal → n8n Webhook 1
             *   Usuária pronta para agendar: menor caminho possível até conversão.
             *
             * Secundário (Outline Navy): média intenção → WhatsApp → n8n Webhook 2
             *   Usuária com dúvidas: zero atrito, redirect imediato + lead tracked.
             * ─────────────────────────────────────────────────────
             */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10">

              {/* PRIMARY — Agendamento Expresso */}
              <button
                onClick={onOpenBookingModal}
                id="hero-cta-booking"
                className="btn-gold inline-flex items-center justify-center gap-3 text-white font-sans font-bold text-base px-8 py-4 rounded-2xl shadow-gold group cursor-pointer relative z-30 hover:shadow-xl transition-all hover:-translate-y-1"
              >
                <CalendarCheck size={20} className="group-hover:scale-110 transition-transform" />
                Agendar Minha Consulta
              </button>

              {/* SECONDARY — WhatsApp */}
              <button
                onClick={handleWhatsApp}
                id="hero-cta-whatsapp"
                className="inline-flex items-center justify-center gap-3 font-sans font-semibold text-base px-8 py-4 rounded-2xl border-2 transition-all duration-200 group hover:shadow-soft cursor-pointer relative z-30"
                style={{ borderColor: '#153972', color: '#153972' }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#153972';
                  (e.currentTarget as HTMLButtonElement).style.color = '#fff';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLButtonElement).style.backgroundColor = 'transparent';
                  (e.currentTarget as HTMLButtonElement).style.color = '#153972';
                }}
              >
                <MessageCircle size={18} className="group-hover:scale-110 transition-transform" />
                Tirar dúvidas no WhatsApp
              </button>
            </div>

            {/* Tertiary — Lead magnet link */}
            <button
              onClick={onOpenLeadModal}
              className="inline-flex items-center gap-2 font-sans text-sm font-medium transition-colors cursor-pointer relative z-30 hover:underline underline-offset-4"
              style={{ color: '#7F799D' }}
              onMouseEnter={e => (e.currentTarget.style.color = '#153972')}
              onMouseLeave={e => (e.currentTarget.style.color = '#7F799D')}
            >
              <Download size={14} />
              Baixar Guia Gratuito
            </button>

            {/* Social Proof Strip */}
            <div className="flex flex-wrap items-center gap-5 mt-10 pt-8 justify-center lg:justify-start"
              style={{ borderTop: '1px solid rgba(21,57,114,0.1)' }}>
              {[
                { icon: Users, label: '+200 Pacientes' },
                { icon: Star, label: '5.0 no Google' },
                { icon: Award, label: 'Método Exclusivo' },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-1.5">
                  <Icon size={14} style={{ color: '#C5A059' }} />
                  <span className="font-sans text-xs font-medium" style={{ color: '#5A5A6B' }}>
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* ── Photo Column ─────────────────────────────────────── */}
          <div className="lg:col-span-6 xl:col-span-7 order-1 lg:order-2 flex justify-center">
            <div className="relative max-w-md lg:max-w-full w-full">

              {/* Decorative ring */}
              <div className="absolute -inset-3 rounded-3xl opacity-20"
                style={{ background: 'linear-gradient(135deg, #C5A059, #7F799D)' }} />
              <div className="absolute -inset-1.5 rounded-3xl opacity-10"
                style={{ background: 'linear-gradient(135deg, #C5A059, #153972)' }} />

              <div className="relative rounded-3xl overflow-hidden shadow-card aspect-[4/5]">
                <img
                  src="/assets/imagens/WhatsApp Image 2026-02-18 at 18.09.59.jpeg"
                  alt="Dra. Aline Lima — Nutricionista Integrativa especialista em saúde intestinal"
                  className="w-full h-full object-cover object-[center_20%] brightness-[1.05] contrast-[1.02]"
                  fetchPriority="high"
                />
                {/* Bottom gradient overlay */}
                <div className="absolute bottom-0 inset-x-0 h-1/3"
                  style={{ background: 'linear-gradient(to top, rgba(21,57,114,0.7), transparent)' }} />
              </div>

              {/* Floating credential badge */}
              <div className="absolute -bottom-4 -left-4 rounded-2xl px-4 py-3 shadow-card flex items-center gap-3"
                style={{ backgroundColor: '#E8E5D6' }}>
                <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, #C5A059, #E3C986)' }}>
                  <Award size={16} className="text-white" />
                </div>
                <div>
                  <p className="font-display font-bold text-xs leading-none" style={{ color: '#153972' }}>Pós-Graduada</p>
                  <p className="font-sans text-[10px] mt-0.5" style={{ color: '#7F799D' }}>Universidade de São Paulo</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;