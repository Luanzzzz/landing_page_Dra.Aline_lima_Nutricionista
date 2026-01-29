import React from 'react';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_NUMBER, WHATSAPP_MESSAGE } from '../constants';

const FloatingWhatsApp: React.FC = () => {
  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#25D366] text-white px-5 py-3 rounded-full shadow-xl hover:bg-[#1ebc57] transition-all duration-300 hover:-translate-y-1 animate-in fade-in slide-in-from-bottom-4"
      aria-label="Falar no WhatsApp"
    >
      <MessageCircle size={24} />
      <span className="font-semibold hidden sm:inline">Agendar Consulta</span>
    </a>
  );
};

export default FloatingWhatsApp;