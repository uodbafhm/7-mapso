import { useState } from 'react';
import { Phone, Menu, X } from 'lucide-react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-sm transition-all duration-300">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex flex-col items-start group cursor-pointer">
          <span className="text-xs tracking-widest text-teal-600 font-bold group-hover:text-teal-500 transition-colors duration-300">CENTRE DENTAIRE</span>
          <span className="text-2xl font-bold text-teal-600 tracking-wider group-hover:scale-105 transform origin-left transition-transform duration-300">MAPSO</span>
        </div>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <a href="tel:+2125000000000" className="flex items-center gap-2 text-gray-700 hover:text-teal-600 transition-all duration-300 hover:scale-105">
            <Phone size={18} className="animate-pulse" />
            <span className="font-medium">+212 500 000 000</span>
          </a>
          <a 
            href="tel:+2125000000000"
            className="relative overflow-hidden bg-teal-500 text-white px-6 py-2 rounded-full transition-all duration-300 hover:bg-teal-600 hover:shadow-[0_0_20px_rgba(20,184,166,0.4)] hover:-translate-y-1 group"
          >
            <span className="relative z-10">Fixer un rendez-vous</span>
            <div className="absolute inset-0 h-full w-0 bg-teal-400 transition-all duration-300 ease-out group-hover:w-full z-0"></div>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-teal-600 hover:text-teal-500 transition-colors"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Navigation Links */}
      <nav className={`bg-gray-50/90 backdrop-blur-md border-t border-gray-100 transition-all duration-300 ${isMenuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0 md:max-h-20 md:opacity-100'} overflow-hidden`}>
        <div className="container mx-auto px-4">
          <ul className="flex flex-col md:flex-row justify-center items-center gap-4 md:gap-8 py-4 text-sm font-medium text-gray-600">
            {['Accueil', 'À propos', 'Services', 'Cabinet', 'Contact'].map((item) => (
              <li key={item} className="w-full md:w-auto text-center">
                <a 
                  href={`#${item.toLowerCase().replace('à ', '')}`} 
                  className="block w-full py-2 md:py-0 relative group hover:text-teal-600 transition-colors duration-300"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-teal-500 transition-all duration-300 group-hover:w-full"></span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}
