export default function Experience() {
  const items = [
    {
      title: "EXPÉRIENCE",
      img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
      desc: "Dentiste MAPSO. diplômée de la faculté de médecine dentaire de rabat avec 8 ans D'expérience",
      color: "text-gray-800"
    },
    {
      title: "LE CENTRE DENTAIRE",
      img: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
      desc: "Situé au quartier Wilaya de Tétouan , le centre dentaire dispose de deux espaces de soins et d’un matériel de pointe, afin de pouvoir vous soigner dans les Meilleures conditions de confort et équipements de haute technologie.",
      color: "text-teal-600"
    },
    {
      title: "EFFICACITÉ",
      img: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
      desc: "vous donnez le meilleur sourire en moindre de temps",
      color: "text-gray-800"
    }
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {items.map((item, i) => (
            <div key={i} className="text-center flex flex-col items-center group cursor-pointer p-6 rounded-2xl transition-all duration-500 hover:bg-white hover:shadow-xl hover:-translate-y-2">
              <h3 className={`text-lg font-bold tracking-widest mb-8 ${item.color} transition-transform duration-300 group-hover:scale-110`}>{item.title}</h3>
              <div className="w-32 h-32 mb-8 rounded-full overflow-hidden bg-gray-200 shadow-inner transition-all duration-500 group-hover:shadow-[0_0_30px_rgba(20,184,166,0.3)] group-hover:scale-110 ring-4 ring-transparent group-hover:ring-teal-50">
                <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-125 group-hover:rotate-3" />
              </div>
              <p className="text-gray-600 leading-relaxed transition-colors duration-300 group-hover:text-gray-900">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
