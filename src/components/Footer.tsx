export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-16 text-sm text-center relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-teal-600 via-blue-500 to-teal-600"></div>
      <div className="container mx-auto px-4 relative z-10">
        <h2 className="text-3xl font-bold text-white tracking-widest mb-10 opacity-80 hover:opacity-100 transition-opacity duration-300 cursor-default">MAPSO</h2>
        <div className="flex flex-wrap justify-center gap-8 mb-12">
          {['Mentions légales', 'Politique en matière de cookies', 'Politique de confidentialité', 'Conditions d\'utilisation'].map((link, i) => (
            <a 
              key={i} 
              href="#" 
              className="hover:text-white transition-colors duration-300 relative inline-block after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-px after:bottom-0 after:left-0 after:bg-teal-500 after:origin-bottom-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-bottom-left"
            >
              {link}
            </a>
          ))}
        </div>
        <p className="opacity-60 hover:opacity-100 transition-opacity duration-300">© 2023 Créé par HOSNI. Modifié pour MAPSO.</p>
      </div>
    </footer>
  );
}
