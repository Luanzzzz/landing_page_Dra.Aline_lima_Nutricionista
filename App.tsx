import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Authority from './components/Authority';
import Method from './components/Method';
import Features from './components/Features';
import Plans from './components/Plans';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

function App() {
  return (
    // Adicionado 'break-words' para garantir que textos longos não quebrem o layout horizontalmente em mobile
    <div className="min-h-screen font-sans text-gray-800 bg-gray-50 selection:bg-softPurple selection:text-white break-words">
      <Header />
      <main>
        <Hero />
        <Authority />
        <Method />
        <Features />
        <Plans />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;