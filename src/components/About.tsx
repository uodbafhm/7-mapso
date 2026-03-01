import { MessageCircle } from 'lucide-react';

export default function About() {
  return (
    <section id="propos" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-white to-gray-50/50 -z-10"></div>
      <div className="container mx-auto px-4 text-center max-w-4xl relative z-10">
        <div className="transform transition-all duration-700 hover:scale-105">
          <h2 className="text-2xl text-teal-600 tracking-[0.3em] font-bold mb-4 opacity-90">CENTRE DENTAIRE</h2>
          <h1 className="text-5xl md:text-7xl text-gray-800 tracking-[0.2em] font-black mb-6 drop-shadow-sm">MAPSO</h1>
          <h3 className="text-2xl text-gray-500 font-serif mb-14 italic">Tétouan</h3>
        </div>
        
        <a 
          href="https://wa.me/+2126000000000" 
          target="_blank" 
          rel="noreferrer"
          className="group relative inline-flex items-center gap-3 bg-green-500 text-white px-10 py-4 rounded-full font-medium text-lg transition-all duration-300 hover:bg-green-600 hover:shadow-[0_0_30px_rgba(34,197,94,0.5)] hover:-translate-y-1 mb-24 overflow-hidden"
        >
          <span className="absolute inset-0 w-full h-full -mt-1 rounded-lg opacity-30 bg-gradient-to-b from-transparent via-transparent to-black"></span>
          <MessageCircle size={24} className="transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12 relative z-10" />
          <span className="relative z-10 tracking-wide">Contactez-nous sur Whatsapp</span>
        </a>
        
        <div className="bg-white p-10 md:p-16 rounded-3xl shadow-xl shadow-gray-200/50 transition-all duration-500 hover:shadow-2xl hover:shadow-teal-100 border border-gray-100 group">
          <h2 className="text-4xl font-serif text-teal-600 mb-8 transition-transform duration-300 group-hover:scale-105 inline-block">À PROPOS</h2>
          <div className="w-24 h-1 bg-teal-200 mx-auto mb-8 transition-all duration-500 group-hover:w-48 group-hover:bg-teal-400"></div>
          <p className="text-xl text-gray-600 leading-relaxed font-serif transition-colors duration-300 group-hover:text-gray-800">
            Bienvenue au centre dentaire <strong className="text-teal-600">MAPSO</strong>, où notre équipe de professionnels dévoués se consacre à fournir des soins dentaires de qualité supérieure dans un environnement confortable et accueillant. Notre objectif est de vous offrir une expérience de soins dentaires personnalisée et agréable, en utilisant les dernières technologies et techniques pour garantir des résultats optimaux.
          </p>
        </div>
      </div>
    </section>
  );
}
