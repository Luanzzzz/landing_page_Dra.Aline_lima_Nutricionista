import React from 'react';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_NUMBER, WHATSAPP_MESSAGE } from '../constants';
import { trackWhatsAppLead } from '../services/bookingService';

/**
 * FloatingWhatsApp
 * ─────────────────────────────────────────────────────────────────
 * High-Ticket styling guide:
 *   - Evitar o verde WhatsApp padrão (#25D366) — gera dissonância com
 *     a identidade premium. Usamos o Navy com gradiente gold para consistência.
 *   - Botão flutuante posicionado para não sobrepor CtaFinal em desktop.
 *   - trackWhatsAppLead() dispara o Webhook 2 (n8n) sem travar o redirect.
 * ─────────────────────────────────────────────────────────────────
 */
const FloatingWhatsApp: React.FC = () => {
  const handleClick = () => {
    trackWhatsAppLead(); // Webhook 2 — fire & forget
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
      '_blank'
    );
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 text-white font-sans font-semibold text-sm px-5 py-3.5 rounded-full shadow-gold transition-all duration-300 hover:-translate-y-1 hover:shadow-xl group"
      style={{ background: 'linear-gradient(135deg, #153972 0%, #1e4d99 100%)' }}
      aria-label="Falar com a equipe no WhatsApp"
    >
      <MessageCircle size={20} className="group-hover:scale-110 transition-transform" />
      <span className="hidden sm:inline">Falar Agora</span>
    </button>
  );
};

export default FloatingWhatsApp;