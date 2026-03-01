import { Phone } from 'lucide-react';

export default function ContactBanner() {
  return (
    <section className="bg-teal-600 text-white py-20 relative overflow-hidden group">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -left-24 w-64 h-64 bg-teal-500 rounded-full mix-blend-multiply filter blur-3xl opacity-50 transition-transform duration-1000 group-hover:translate-x-10 group-hover:translate-y-10"></div>
        <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-teal-700 rounded-full mix-blend-multiply filter blur-3xl opacity-50 transition-transform duration-1000 group-hover:-translate-x-10 group-hover:-translate-y-10"></div>
      </div>

      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-around gap-12 relative z-10">
        <div className="flex items-center gap-6 group/phone cursor-pointer">
          <div className="bg-white/20 p-5 rounded-full transition-all duration-500 group-hover/phone:bg-white group-hover/phone:text-teal-600 group-hover/phone:shadow-[0_0_30px_rgba(255,255,255,0.5)] group-hover/phone:scale-110">
            <Phone size={36} className="transition-transform duration-300 group-hover/phone:rotate-12" />
          </div>
          <div>
            <h4 className="text-3xl md:text-4xl font-serif tracking-wider transition-transform duration-300 group-hover/phone:translate-x-2">+212 500 000 000</h4>
          </div>
        </div>
        
        <div className="text-center transform transition-all duration-500 hover:scale-105">
          <h4 className="text-2xl font-serif mb-3">Secrétariat téléphonique</h4>
          <p className="text-teal-100 text-lg">Lundi — Vendredi :</p>
          <p className="text-teal-100 text-lg font-medium">10h00 – 17h00</p>
        </div>
        
        <div>
          <a 
            href="tel:+2125000000000"
            className="relative inline-flex items-center justify-center overflow-hidden border-2 border-white px-10 py-4 rounded-full font-medium tracking-widest uppercase text-sm group/btn transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,255,0.4)]"
          >
            <span className="absolute w-0 h-0 transition-all duration-500 ease-out bg-white rounded-full group-hover/btn:w-72 group-hover/btn:h-56"></span>
            <span className="relative text-white transition-colors duration-300 ease-in-out group-hover/btn:text-teal-600">Urgences dentaires</span>
          </a>
        </div>
      </div>
    </section>
  );
}
