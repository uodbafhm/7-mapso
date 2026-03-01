export default function Stats() {
  const stats = [
    { num: "8", label: "Ans d'expérience" },
    { num: "452", label: "Clients satisfaits" },
    { num: "1", label: "Dentiste" },
    { num: "2", label: "Assistants dentaires" }
  ];

  return (
    <section className="py-20 bg-teal-600 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center divide-x divide-teal-500/50">
          {stats.map((stat, i) => (
            <div key={i} className="group cursor-default transform transition-all duration-500 hover:scale-110">
              <h3 className="text-6xl md:text-7xl font-bold mb-4 drop-shadow-md transition-transform duration-500 group-hover:-translate-y-2">{stat.num}</h3>
              <p className="text-teal-100 font-serif text-lg md:text-xl tracking-wide transition-colors duration-300 group-hover:text-white">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
