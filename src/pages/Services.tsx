import { motion } from "motion/react";
import { Laptop, Globe, Database, Layout, Shield, Cpu } from "lucide-react";

export default function Services() {
  const services = [
    {
      title: "Diseño y desarrollo de sistemas web",
      description: "Creamos aplicaciones empresariales robustas, escalables y personalizadas para optimizar tus procesos.",
      icon: <Database className="w-8 h-8" />,
      color: "bg-blue-50 text-blue-600"
    },
    {
      title: "Diseño y desarrollo de páginas web",
      description: "Sitios web modernos, responsivos y optimizados para SEO que capturan la esencia de tu marca.",
      icon: <Globe className="w-8 h-8" />,
      color: "bg-indigo-50 text-indigo-600"
    },
    {
      title: "Diseño UI/UX Profesional",
      description: "Interfaces intuitivas centradas en el usuario para garantizar la mejor experiencia posible.",
      icon: <Layout className="w-8 h-8" />,
      color: "bg-purple-50 text-purple-600"
    },
    {
      title: "Optimización y Rendimiento",
      description: "Mejoramos la velocidad y eficiencia de tus plataformas digitales existentes.",
      icon: <Cpu className="w-8 h-8" />,
      color: "bg-emerald-50 text-emerald-600"
    },
    {
      title: "Seguridad Web",
      description: "Implementamos los estándares más altos de seguridad para proteger tus datos y los de tus clientes.",
      icon: <Shield className="w-8 h-8" />,
      color: "bg-rose-50 text-rose-600"
    },
    {
      title: "Soporte Técnico",
      description: "Acompañamiento constante y mantenimiento para que tu negocio nunca se detenga.",
      icon: <Laptop className="w-8 h-8" />,
      color: "bg-amber-50 text-amber-600"
    }
  ];

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 mb-6">Nuestros Servicios</h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Ofrecemos soluciones integrales de desarrollo web para llevar tu negocio al siguiente nivel digital.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="p-8 rounded-3xl bg-white border border-slate-100 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-50 transition-all group"
            >
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 ${service.color}`}>
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">{service.title}</h3>
              <p className="text-slate-600 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
