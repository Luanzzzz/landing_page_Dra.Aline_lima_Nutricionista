import React from 'react';
import { Instagram, Facebook, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-navy text-white py-12 border-t border-navy/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            {/* Minimalist Sublogo */}
            <img 
              src="/Aline sublogo.jpg" 
              alt="Monograma AL" 
              className="max-w-[80px] h-auto mb-4 opacity-80 rounded-full"
            />
            <h3 className="font-serif text-2xl font-bold mb-1 tracking-tight">Dra. Aline Lima</h3>
            <p className="text-sm text-gray-300 uppercase tracking-widest font-sans">Nutrição Integrativa</p>
          </div>

          <div className="flex space-x-6">
            <a href="#" className="text-gray-400 hover:text-white transition-colors transform hover:scale-110">
              <Instagram size={24} />
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors transform hover:scale-110">
              <Facebook size={24} />
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors transform hover:scale-110">
              <Mail size={24} />
            </a>
          </div>

          <div className="text-center md:text-right text-gray-400 text-sm font-sans">
            <p className="mb-1">&copy; {new Date().getFullYear()} Todos os direitos reservados.</p>
            <p className="font-medium text-gray-300 tracking-wide">CRN3 84624</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;