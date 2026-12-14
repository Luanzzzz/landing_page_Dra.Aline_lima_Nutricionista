import React, { useState, useEffect } from 'react';
import { Menu, X, CalendarCheck, MessageCircle } from 'lucide-react';
import { WHATSAPP_NUMBER, WHATSAPP_MESSAGE } from '../constants';
import { trackWhatsAppLead } from '../services/bookingService';

interface HeaderProps {
  onOpenLeadModal: () => void;
  onOpenBookingModal: () => void;
}

const Header: React.FC<HeaderProps> = ({ onOpenLeadModal: _onOpenLeadModal, onOpenBookingModal }) => {
  const [isScrolled, setScrolled] = useState(false);
  const [isMobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const handleWhatsApp = () => {
    trackWhatsAppLead();
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
      '_blank'
    );
  };

  const navLinks = [
    { name: 'O Método', href: '#metodo' },
    { name: 'Sobre Mim', href: '#sobre' },
    { name: 'Experiência', href: '#experiencia' },
  ];

  const headerBg = isScrolled
    ? 'backdrop-blur-md shadow-soft border-b'
    : 'bg-transparent';

  const headerStyle = isScrolled
    ? { backgroundColor: 'rgba(232,229,214,0.97)', borderColor: 'rgba(21,57,114,0.08)' }
    : {};

  return (
    <header
      className={`fixed w-full z-40 transition-all duration-300 ${headerBg} ${isScrolled ? 'py-3' : 'py-5'}`}
      style={headerStyle}
    >
      {/* Top gold accent line — always visible */}
      <div className="absolute top-0 left-0 right-0 h-[2px]"
        style={{ background: 'linear-gradient(to right, transparent 0%, #C5A059 30%, #E3C986 50%, #C5A059 70%, transparent 100%)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">

          {/* Logo */}
          <a href="#" className="block flex-shrink-0">
            <img
              src="/assets/logos/logo-aline.png"
              alt="Dra. Aline Lima — Nutricionista Integrativa"
              className="h-[68px] w-auto object-contain transition-transform duration-300 hover:scale-105"
              fetchPriority="high"
              style={{ imageRendering: 'auto' }}
            />
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Menu principal">
            {navLinks.map(link => (
              <a
                key={link.name}
                href={link.href}
                className="font-sans text-sm font-medium transition-colors"
                style={{ color: '#5A5A6B' }}
                onMouseEnter={e => (e.currentTarget.style.color = '#153972')}
                onMouseLeave={e => (e.currentTarget.style.color = '#5A5A6B')}
              >
                {link.name}
              </a>
            ))}

            {/* WhatsApp — subtle navy */}
            <button
              onClick={handleWhatsApp}
              className="inline-flex items-center gap-2 border font-sans font-medium text-sm px-4 py-2 rounded-xl transition-all duration-200 hover:shadow-soft"
              style={{ borderColor: 'rgba(21,57,114,0.2)', color: '#153972' }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLButtonElement).style.borderColor = '#153972';
                (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#153972';
                (e.currentTarget as HTMLButtonElement).style.color = '#fff';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(21,57,114,0.2)';
                (e.currentTarget as HTMLButtonElement).style.backgroundColor = 'transparent';
                (e.currentTarget as HTMLButtonElement).style.color = '#153972';
              }}
            >
              <MessageCircle size={15} />
              WhatsApp
            </button>

            {/* Booking — gold CTA */}
            <button
              onClick={onOpenBookingModal}
              className="btn-gold inline-flex items-center gap-2 text-white font-sans font-semibold text-sm px-5 py-2.5 rounded-xl shadow-gold"
            >
              <CalendarCheck size={15} />
              Agendar Consulta
            </button>
          </nav>

          {/* Mobile menu trigger */}
          <button
            onClick={() => setMobileOpen(!isMobileOpen)}
            className="md:hidden p-2 rounded-lg transition-colors"
            style={{ color: '#153972' }}
            aria-label="Menu"
            aria-expanded={isMobileOpen}
            aria-controls="mobile-menu"
          >
            {isMobileOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {isMobileOpen && (
        <div
          id="mobile-menu"
          className="md:hidden absolute w-full border-t shadow-card"
          style={{ backgroundColor: '#E8E5D6', borderColor: 'rgba(21,57,114,0.08)' }}>
          <div className="max-w-7xl mx-auto px-4 pt-4 pb-6 space-y-1">
            {navLinks.map(link => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-3 rounded-xl font-sans text-base font-medium transition-colors"
                style={{ color: '#153972' }}
                onMouseEnter={e => (e.currentTarget.style.backgroundColor = 'rgba(21,57,114,0.05)')}
                onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}
              >
                {link.name}
              </a>
            ))}
            <div className="pt-3 space-y-2">
              {/* Gold CTA — Booking */}
              <button
                onClick={() => { setMobileOpen(false); onOpenBookingModal(); }}
                className="btn-gold flex items-center justify-center gap-2 text-white font-sans font-bold px-6 py-4 rounded-2xl w-full shadow-gold"
              >
                <CalendarCheck size={18} />
                Agendar Minha Consulta
              </button>
              {/* WhatsApp outline */}
              <button
                onClick={() => { setMobileOpen(false); handleWhatsApp(); }}
                className="flex items-center justify-center gap-2 font-sans font-medium px-6 py-3.5 rounded-2xl w-full border-2 transition-colors"
                style={{ borderColor: '#153972', color: '#153972' }}
              >
                <MessageCircle size={18} />
                Tirar Dúvidas no WhatsApp
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;