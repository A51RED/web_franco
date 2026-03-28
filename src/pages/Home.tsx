import { motion } from "motion/react";
import { ArrowRight, Laptop, Globe, Rocket } from "lucide-react";
import { Link } from "react-router-dom";

export default function Home() {
  const portfolioImages = [
    {
      url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
      title: "Sistemas Web",
      category: "Desarrollo"
    },
    {
      url: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800",
      title: "Diseño UI/UX",
      category: "Creatividad"
    },
    {
      url: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800",
      title: "Código Limpio",
      category: "Tecnología"
    },
    {
      url: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=800",
      title: "Trabajo en Equipo",
      category: "Colaboración"
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-sm font-semibold mb-6">
                <Rocket size={16} />
                <span>Expertos en Transformación Digital</span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 leading-tight mb-6">
                Diseñamos el <span className="text-indigo-600">Futuro</span> de tu Empresa
              </h1>
              <p className="text-xl text-slate-600 mb-8 leading-relaxed">
                En Star Tac, transformamos tus ideas en soluciones digitales robustas, 
                modernas y escalables. Especialistas en diseño de programas y páginas web.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/servicios"
                  className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-indigo-700 transition-all flex items-center gap-2 shadow-xl shadow-indigo-200"
                >
                  Ver Servicios <ArrowRight size={20} />
                </Link>
                <Link
                  to="/contacto"
                  className="bg-white border-2 border-slate-100 text-slate-900 px-8 py-4 rounded-2xl font-bold hover:border-indigo-600 transition-all"
                >
                  Contáctanos
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1581291518066-0e742b00aa21?auto=format&fit=crop&q=80&w=1000"
                  alt="Web Development"
                  className="w-full h-auto"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-indigo-100 rounded-full blur-3xl opacity-60"></div>
              <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-blue-100 rounded-full blur-3xl opacity-60"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Portfolio/References Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Nuestro Trabajo</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Explora algunos de nuestros proyectos y la calidad visual que imprimimos en cada desarrollo.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {portfolioImages.map((img, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative rounded-2xl overflow-hidden aspect-square"
              >
                <img
                  src={img.url}
                  alt={img.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
                    {img.category}
                  </span>
                  <h3 className="text-white font-bold text-lg">{img.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
