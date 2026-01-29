import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import Button from './Button';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'O Método', href: '#metodo' },
    { name: 'Sobre Mim', href: '#sobre' },
    { name: 'Planos', href: '#planos' },
  ];

  return (
    <header 
      className={`fixed w-full z-40 transition-all duration-300 ${
        isScrolled ? 'bg-[#e8e5d6]/95 backdrop-blur-md shadow-sm py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo Section */}
          <div className="flex-shrink-0 flex items-center">
            <a href="#" className="block">
              <img 
                src="/Aline logo.jpg" 
                alt="Dra. Aline Lima - Nutrição e Saúde" 
                className="h-[45px] w-auto object-contain mix-blend-multiply"
              />
            </a>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-navy hover:text-softPurple font-medium transition-colors font-sans tracking-wide"
              >
                {link.name}
              </a>
            ))}
            <Button variant="primary" className="py-2 px-6 text-sm">
              Agendar Agora
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-navy p-2"
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#e8e5d6] border-t border-gray-200 absolute w-full shadow-lg">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-3 py-3 text-base font-medium text-navy hover:text-softPurple hover:bg-white/50 rounded-md font-sans"
              >
                {link.name}
              </a>
            ))}
             <div className="pt-4">
                <Button fullWidth onClick={() => setIsMobileMenuOpen(false)}>Agendar Agora</Button>
             </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;