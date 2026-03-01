export default function Services() {
  const services = [
    "Blanchiment",
    "Détartrage",
    "Traitement de racine",
    "Implant",
    "Orthodontie",
    "Esthétique dentaire"
  ];

  return (
    <section id="services" className="py-24 relative">
      <div className="absolute inset-0 bg-teal-50/30 -z-10"></div>
      <div className="container mx-auto px-4">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-serif text-teal-600 inline-block relative group cursor-default">
            NOS SERVICES
            <span className="absolute -bottom-4 left-1/2 w-16 h-1 bg-teal-300 -translate-x-1/2 transition-all duration-500 group-hover:w-full"></span>
          </h2>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-16 max-w-5xl mx-auto">
          {services.map((s, i) => (
            <div key={i} className="flex flex-col items-center text-center group cursor-pointer">
              <div className="w-32 h-32 rounded-full bg-white shadow-lg flex items-center justify-center mb-6 transition-all duration-500 group-hover:bg-teal-500 group-hover:shadow-teal-500/40 group-hover:shadow-2xl group-hover:-translate-y-4 group-hover:scale-110 border border-gray-100 relative overflow-hidden">
                <div className="absolute inset-0 rounded-full border-4 border-transparent group-hover:border-teal-400/30 transition-all duration-500 scale-150 group-hover:scale-100"></div>
                <div className="w-16 h-16 bg-teal-600 rounded-full opacity-10 transition-all duration-500 group-hover:bg-white group-hover:opacity-100 group-hover:scale-50"></div>
              </div>
              <h6 className="text-xl font-serif text-gray-800 transition-colors duration-300 group-hover:text-teal-600">{s}</h6>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
