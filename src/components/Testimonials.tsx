import { Quote } from 'lucide-react';

export default function Testimonials() {
  return (
    <section className="py-32 bg-gray-50 text-center relative overflow-hidden">
      <div className="container mx-auto px-4 max-w-4xl relative z-10">
        <div className="group cursor-default">
          <Quote size={64} className="mx-auto text-teal-200 mb-8 transition-transform duration-500 group-hover:scale-125 group-hover:rotate-12 group-hover:text-teal-400" />
          <blockquote className="text-3xl md:text-4xl font-serif italic leading-relaxed text-gray-700 transition-all duration-500 group-hover:text-gray-900">
            “Dentiste très gentille et très professionnelle. J’étais de passage sur tétouan et elle a été vraiment exceptionnelle. Je recommande vivement”
          </blockquote>
          <div className="mt-12 w-16 h-1 bg-teal-500 mx-auto transition-all duration-500 group-hover:w-32"></div>
        </div>
      </div>
    </section>
  );
}
