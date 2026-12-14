import React from 'react';
import { Instagram, MessageCircle } from 'lucide-react';
import { WHATSAPP_NUMBER, WHATSAPP_MESSAGE, INSTAGRAM_URL } from '../constants';

const Footer: React.FC = () => {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0b1629] text-white py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-10 mb-10">

          {/* Brand */}
          <div className="text-center md:text-left">
            <img
              src="/assets/logos/logo-aline.png"
              alt="Dra. Aline Lima"
              className="h-20 w-auto object-contain mx-auto md:mx-0 mb-4 brightness-0 invert opacity-90 hover:opacity-100 transition-opacity"
              loading="lazy"
            />
            <p className="font-sans text-xs text-white/40 uppercase tracking-widest">
              Nutrição Integrativa · CRN3 84624
            </p>
          </div>

          {/* Nav links */}
          <nav className="flex flex-wrap justify-center gap-x-8 gap-y-3">
            {[
              { label: 'O Método', href: '#metodo' },
              { label: 'Sobre Mim', href: '#sobre' },
              { label: 'Experiência', href: '#experiencia' },
              { label: 'Agendar', href: whatsappUrl, external: true },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="font-sans text-sm text-white/50 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social */}
          <div className="flex items-center gap-3">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram da Dra. Aline Lima"
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-purple hover:text-purple transition-colors"
            >
              <Instagram size={18} />
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp da Dra. Aline Lima"
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-gold hover:text-gold transition-colors"
            >
              <MessageCircle size={18} />
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="font-sans text-xs text-white/30">
            © {year} Dra. Aline Lima. Todos os direitos reservados.
          </p>
          <p className="font-sans text-xs text-white/20">
            Desenvolvido com foco em conversão e resultados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;