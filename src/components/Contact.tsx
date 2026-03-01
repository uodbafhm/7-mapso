import { MessageCircle, MapPin, Clock, Mail, Phone } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-serif text-gray-800 mb-10 inline-block relative group cursor-default">
            CONTACT
            <span className="absolute -bottom-4 left-1/2 w-16 h-1 bg-teal-500 -translate-x-1/2 transition-all duration-500 group-hover:w-full"></span>
          </h2>
          <br/>
          <a 
            href="https://wa.me/+2126000000000" 
            target="_blank" 
            rel="noreferrer"
            className="inline-flex items-center gap-3 bg-green-500 text-white px-10 py-4 rounded-full font-medium text-lg transition-all duration-300 hover:bg-green-600 hover:shadow-[0_0_30px_rgba(34,197,94,0.4)] hover:-translate-y-1 group"
          >
            <MessageCircle size={24} className="transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12" />
            Whatsapp
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl mx-auto mb-20">
          <div className="space-y-12 bg-gray-50 p-10 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-shadow duration-500">
            <div className="flex items-start gap-6 group">
              <div className="bg-white p-4 rounded-2xl shadow-sm text-teal-600 transition-all duration-300 group-hover:bg-teal-600 group-hover:text-white group-hover:scale-110 group-hover:-rotate-6">
                <MapPin size={32} />
              </div>
              <div>
                <h6 className="text-2xl font-serif text-gray-800 mb-3 transition-colors duration-300 group-hover:text-teal-600">Notre adresse</h6>
                <p className="text-gray-600 leading-relaxed text-lg">
                  Tétouan Avenue Mohamed EL Yazidi<br/>
                  résidence al andalouss<br/>
                  bloc H étage 1 App 5
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-6 group">
              <div className="bg-white p-4 rounded-2xl shadow-sm text-teal-600 transition-all duration-300 group-hover:bg-teal-600 group-hover:text-white group-hover:scale-110 group-hover:rotate-6">
                <Mail size={32} />
              </div>
              <div>
                <h6 className="text-2xl font-serif text-gray-800 mb-3 transition-colors duration-300 group-hover:text-teal-600">Email</h6>
                <a href="mailto:dr.soukainaouazzani@gmail.com" className="text-gray-600 text-lg hover:text-teal-600 transition-colors relative inline-block after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-0.5 after:bottom-0 after:left-0 after:bg-teal-600 after:origin-bottom-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-bottom-left">
                  dr.soukainaouazzani@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-6 group">
              <div className="bg-white p-4 rounded-2xl shadow-sm text-teal-600 transition-all duration-300 group-hover:bg-teal-600 group-hover:text-white group-hover:scale-110 group-hover:-rotate-6">
                <Phone size={32} />
              </div>
              <div>
                <h6 className="text-2xl font-serif text-gray-800 mb-3 transition-colors duration-300 group-hover:text-teal-600">Téléphone</h6>
                <a href="tel:+2125000000000" className="text-gray-600 text-lg hover:text-teal-600 transition-colors relative inline-block after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-0.5 after:bottom-0 after:left-0 after:bg-teal-600 after:origin-bottom-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-bottom-left">
                  +212 500 000 000
                </a>
              </div>
            </div>
            
            <div className="flex items-start gap-6 group">
              <div className="bg-white p-4 rounded-2xl shadow-sm text-teal-600 transition-all duration-300 group-hover:bg-teal-600 group-hover:text-white group-hover:scale-110 group-hover:rotate-6">
                <Clock size={32} />
              </div>
              <div>
                <h6 className="text-2xl font-serif text-gray-800 mb-3 transition-colors duration-300 group-hover:text-teal-600">Horaires d'ouverture</h6>
                <p className="text-gray-600 text-lg">
                  Lundi – Vendredi : 10h00 – 17h00
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-10 rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100">
            <h3 className="text-3xl font-serif text-gray-800 mb-8">Envoyez-nous un message</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="group">
                <input 
                  type="text" 
                  placeholder="Nom" 
                  className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-all duration-300 group-hover:bg-white"
                />
              </div>
              <div className="group">
                <input 
                  type="email" 
                  placeholder="E-mail" 
                  className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-all duration-300 group-hover:bg-white"
                />
              </div>
              <div className="group">
                <input 
                  type="tel" 
                  placeholder="Téléphone" 
                  className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-all duration-300 group-hover:bg-white"
                />
              </div>
              <div className="group">
                <textarea 
                  placeholder="Message" 
                  rows={5}
                  className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-all duration-300 group-hover:bg-white resize-none"
                ></textarea>
              </div>
              <button 
                type="submit"
                className="w-full bg-teal-600 text-white font-medium text-lg py-4 rounded-xl transition-all duration-300 hover:bg-teal-700 hover:shadow-[0_0_20px_rgba(13,148,136,0.4)] hover:-translate-y-1 active:translate-y-0"
              >
                Envoyer
              </button>
            </form>
          </div>
        </div>

        <div className="h-[500px] w-full rounded-3xl overflow-hidden shadow-2xl shadow-gray-200/50 border border-gray-100 group relative">
          <div className="absolute inset-0 bg-teal-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-10"></div>
          <iframe 
            src="https://maps.google.com/maps?q=Casablanca&t=&z=13&ie=UTF8&iwloc=&output=embed" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={true} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Google Maps Casablanca"
            className="transition-transform duration-1000 group-hover:scale-105"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
