export default function Cabinet() {
  const features = [
    {
      title: "Salles de soins",
      desc: "La clinique est équipée de 2 salles de soins lumineuses.",
      img: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Technologies",
      desc: "Pour plus d'efficacité, notre centre dentaire dispose d'un matériel de pointe afin de prodiguer des soins de qualité.",
      img: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Salle d'attente",
      desc: "Notre salle d'attente a été conçue pour vous recevoir dans un cadre spacieux et convivial.",
      img: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Stérilisation",
      desc: "Au cœur du cabinet , la salle de stérilisation est dotée des dernières technologies pour le système de désinfection.",
      img: "https://images.unsplash.com/photo-1584515933487-779824d29309?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <section id="cabinet" className="py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif text-teal-600 inline-block relative group cursor-default">
            NOTRE CABINET
            <span className="absolute -bottom-4 left-1/2 w-12 h-1 bg-teal-400 -translate-x-1/2 transition-all duration-300 group-hover:w-full"></span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {features.map((f, i) => (
            <div key={i} className="flex flex-col items-center text-center group cursor-pointer bg-white rounded-2xl p-6 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100">
              <div className="w-full h-72 mb-8 rounded-xl overflow-hidden shadow-md relative">
                <div className="absolute inset-0 bg-teal-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"></div>
                <img 
                  src={f.img} 
                  alt={f.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
              </div>
              <h4 className="text-3xl font-serif text-gray-800 mb-4 transition-colors duration-300 group-hover:text-teal-600">{f.title}</h4>
              <p className="text-gray-600 text-lg leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
