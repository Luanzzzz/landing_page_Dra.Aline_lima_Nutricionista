import React from 'react';
import { CalendarCheck, MessageCircle, Download, Clock, Star, ShieldCheck } from 'lucide-react';
import { WHATSAPP_NUMBER, WHATSAPP_MESSAGE } from '../constants';
import { trackWhatsAppLead } from '../services/bookingService';

interface CtaFinalProps {
    onOpenLeadModal: () => void;
    onOpenBookingModal: () => void;
}

const CtaFinal: React.FC<CtaFinalProps> = ({ onOpenLeadModal, onOpenBookingModal }) => {
    const handleWhatsApp = () => {
        trackWhatsAppLead(); // Webhook 2 — fire & forget
        window.open(
            `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
            '_blank'
        );
    };

    return (
        <section
            id="agendar"
            className="py-28 relative overflow-hidden"
            style={{ backgroundColor: '#153972' }}
        >
            {/* Gold dot-matrix texture */}
            <div
                className="absolute inset-0 opacity-[0.06]"
                style={{
                    backgroundImage: 'radial-gradient(circle, #E3C986 1px, transparent 1px)',
                    backgroundSize: '28px 28px',
                }}
            />

            {/* Large decorative arcs */}
            <div className="absolute -right-40 -top-40 w-[500px] h-[500px] rounded-full opacity-10"
                style={{ border: '1px solid #C5A059' }} />
            <div className="absolute -left-24 -bottom-24 w-80 h-80 rounded-full opacity-10"
                style={{ border: '1px solid #7F799D' }} />

            <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

                {/* Scarcity badge */}
                <div className="inline-flex items-center gap-2 rounded-full px-5 py-2 mb-8 border border-opacity-40"
                    style={{
                        backgroundColor: 'rgba(197,160,89,0.1)',
                        borderColor: 'rgba(197,160,89,0.40)',
                    }}>
                    <Clock size={13} style={{ color: '#E3C986' }} />
                    <span className="font-sans text-sm font-semibold tracking-wide" style={{ color: '#E3C986' }}>
                        Vagas Limitadas · Protocolo Intensivo 2026
                    </span>
                </div>

                {/* Headline */}
                <h2 className="font-display font-bold text-white leading-[1.05] mb-6"
                    style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)' }}>
                    Sua transformação começa com{' '}
                    <span className="text-gold-gradient">uma decisão</span>
                </h2>

                {/* Sub-copy */}
                <p className="font-sans text-xl leading-relaxed mb-4 max-w-2xl mx-auto"
                    style={{ color: 'rgba(255,255,255,0.65)' }}>
                    Não aceitamos todo mundo. Trabalhamos com um número seleto de pacientes
                    para garantir atenção e resultado real.
                </p>
                <p className="font-sans text-base leading-relaxed mb-14 max-w-xl mx-auto"
                    style={{ color: 'rgba(255,255,255,0.40)' }}>
                    Se você chegou até aqui, provavelmente já sabe que precisa de uma abordagem diferente.{' '}
                    <strong style={{ color: 'rgba(255,255,255,0.65)' }}>Esse é o próximo passo.</strong>
                </p>

                {/*
         * DUAL CTA — Centro da estratégia de conversão:
         * ──────────────────────────────────────────────────────────
         * Primário (Gold): remove fricção máxima — calendário em modal,
         *   pagamento automático, tudo no mesmo fluxo.
         *
         * Secundário (outline branco/Navy): para quem ainda precisa
         *   de uma conversa humana. Tracked por Webhook 2.
         * ──────────────────────────────────────────────────────────
         */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6 relative z-10">

                    {/* PRIMARY — Gold Booking CTA */}
                    <button
                        onClick={onOpenBookingModal}
                        id="cta-final-booking"
                        className="btn-gold inline-flex items-center justify-center gap-3 text-white font-sans font-bold text-lg px-10 py-5 rounded-2xl shadow-gold group cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all"
                    >
                        <CalendarCheck size={22} className="group-hover:scale-110 transition-transform" />
                        Agendar Minha Consulta Agora
                    </button>

                    {/* SECONDARY — WhatsApp outline */}
                    <button
                        onClick={handleWhatsApp}
                        id="cta-final-whatsapp"
                        className="inline-flex items-center justify-center gap-3 font-sans font-semibold text-white border-2 border-white/30 hover:border-white px-10 py-5 rounded-2xl transition-all duration-200 group hover:bg-white/5 cursor-pointer"
                    >
                        <MessageCircle size={20} className="group-hover:scale-110 transition-transform" />
                        Tirar Dúvidas no WhatsApp
                    </button>
                </div>

                {/* Tertiary — lead magnet */}
                <button
                    onClick={onOpenLeadModal}
                    className="inline-flex items-center gap-2 font-sans text-sm font-medium transition-colors mb-16 cursor-pointer relative z-10 hover:text-white"
                    style={{ color: 'rgba(227,201,134,0.7)' }}
                    onMouseEnter={e => ((e.currentTarget as HTMLButtonElement).style.color = '#E3C986')}
                    onMouseLeave={e => ((e.currentTarget as HTMLButtonElement).style.color = 'rgba(227,201,134,0.7)')}
                >
                    <Download size={14} />
                    Baixar o Guia Gratuito primeiro
                </button>

                {/* Trust strip */}
                <div className="border-t pt-12 grid sm:grid-cols-3 gap-8"
                    style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
                    {[
                        { icon: CalendarCheck, label: 'Agendamento em 2 minutos', sub: 'Calendário integrado ao Google' },
                        { icon: ShieldCheck, label: 'Pagamento 100% seguro', sub: 'Link gerado automaticamente' },
                        { icon: Star, label: 'Resultado mensurável', sub: 'Acompanhamento contínuo' },
                    ].map(({ icon: Icon, label, sub }) => (
                        <div key={label} className="flex flex-col items-center gap-2">
                            <div className="w-11 h-11 rounded-full flex items-center justify-center"
                                style={{ backgroundColor: 'rgba(255,255,255,0.07)' }}>
                                <Icon size={18} style={{ color: '#E3C986' }} />
                            </div>
                            <p className="font-sans text-sm font-semibold text-white">{label}</p>
                            <p className="font-sans text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>{sub}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CtaFinal;
