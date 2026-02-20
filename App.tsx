import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Dores from './components/Dores';
import Authority from './components/Authority';
import Method from './components/Method';
import Features from './components/Features';
import CtaFinal from './components/CtaFinal';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import LeadModal from './components/LeadModal';
import BookingModal from './components/BookingModal';

/**
 * App.tsx — Orquestrador principal da Landing Page
 *
 * ARQUITETURA DE CONVERSÃO DUAL-BOOKING:
 * ──────────────────────────────────────────────────────────────────
 * FUNIL PRIMÁRIO (Alta intenção → Gold CTA):
 *   Hero/CtaFinal → [Agendar Consulta] → BookingModal → n8n Webhook 1
 *   n8n: bloqueia slot no Google Calendar + dispara link de pagamento
 *
 * FUNIL SECUNDÁRIO (Baixa/média intenção → Ghost CTA):
 *   Hero/CtaFinal → [Tirar Dúvidas no WhatsApp] → redirect imediato
 *   n8n Webhook 2 (fire & forget): regista lead no CRM + notifica secretária
 *
 * FUNIL DE CAPTURA FRIA (topo de funil → Lead Modal):
 *   Hero → [Baixar Guia Gratuito] → LeadModal → n8n Webhook lead magnet
 *   n8n: entrega PDF via WhatsApp + LangChain urgency scoring
 * ──────────────────────────────────────────────────────────────────
 *
 * Ordem das seções (PSY framework - Problem-Solution-Yes):
 * 1. Hero          → Gancho emocional + dual CTA
 * 2. Dores         → Amplificação da dor (problem)
 * 3. Authority     → Confiança/credibilidade (solution credibility)
 * 4. Method        → Mecanismo único (solution mechanism)
 * 5. Features      → Prova de valor premium (solution proof)
 * 6. CTA Final     → Escassez + conversão definitiva (yes)
 */
function App() {
  const [isLeadModalOpen, setLeadModalOpen] = useState(false);
  const [isBookingModalOpen, setBookingModalOpen] = useState(false);

  return (
    <div className="min-h-screen font-sans" style={{ backgroundColor: '#E0E0E0', color: '#153972' }}>

      <Header
        onOpenLeadModal={() => setLeadModalOpen(true)}
        onOpenBookingModal={() => setBookingModalOpen(true)}
      />

      <main>
        <Hero
          onOpenLeadModal={() => setLeadModalOpen(true)}
          onOpenBookingModal={() => setBookingModalOpen(true)}
        />
        <Dores />
        <Authority />
        <Method />
        <Features />
        <CtaFinal
          onOpenLeadModal={() => setLeadModalOpen(true)}
          onOpenBookingModal={() => setBookingModalOpen(true)}
        />
      </main>

      <Footer />

      {/* Floating WhatsApp — high-ticket palette (Navy, not green) */}
      <FloatingWhatsApp />

      {/* Funil de captura fria — PDF via WhatsApp + LangChain scoring */}
      <LeadModal isOpen={isLeadModalOpen} onClose={() => setLeadModalOpen(false)} />

      {/* Funil primário — agendamento expresso + Google Calendar + pagamento */}
      <BookingModal isOpen={isBookingModalOpen} onClose={() => setBookingModalOpen(false)} />
    </div>
  );
}

export default App;