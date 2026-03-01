export default function Hero() {
  return (
    <section id="accueil" className="relative h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden group">
      <div 
        className="absolute inset-0 bg-cover bg-center z-0 transition-transform duration-1000 group-hover:scale-105"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1606811841689-23dfddce3e95?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80")' }}
      >
        <div className="absolute inset-0 bg-black/50 transition-colors duration-500 group-hover:bg-black/40"></div>
      </div>
      
      <div className="relative z-10 container mx-auto px-4 flex flex-col md:flex-row justify-center items-stretch gap-6 md:gap-8 text-white text-center">
        {[
          { title: "URGENCES\nDENTAIRES", color: "bg-teal-600/80 hover:bg-teal-600" },
          { title: "SOINS\nESTHÉTIQUES", color: "bg-blue-600/80 hover:bg-blue-600" },
          { title: "SOINS\nDENTAIRES", color: "bg-teal-500/80 hover:bg-teal-500" }
        ].map((card, i) => (
          <div 
            key={i} 
            className={`${card.color} backdrop-blur-sm p-10 rounded-xl w-full md:w-1/3 flex items-center justify-center cursor-pointer transition-all duration-500 hover:-translate-y-4 hover:shadow-2xl hover:shadow-black/50 border border-white/10 hover:border-white/30`}
          >
            <h2 className="text-2xl md:text-3xl font-light tracking-wider whitespace-pre-line transform transition-transform duration-500 hover:scale-110">{card.title}</h2>
          </div>
        ))}
      </div>
    </section>
  );
}
