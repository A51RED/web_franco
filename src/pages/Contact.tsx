import { motion } from "motion/react";
import { Phone, MapPin, Send, CreditCard, Wallet, Landmark } from "lucide-react";

export default function Contact() {
  const paymentMethods = [
    { name: "Yape", icon: <Wallet className="w-6 h-6" />, color: "bg-purple-50 text-purple-600" },
    { name: "PayPal", icon: <CreditCard className="w-6 h-6" />, color: "bg-blue-50 text-blue-600" },
    { name: "Transferencias", icon: <Landmark className="w-6 h-6" />, color: "bg-indigo-50 text-indigo-600" }
  ];

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 mb-6">Contáctanos</h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Estamos listos para empezar tu próximo gran proyecto. Escríbenos y te responderemos a la brevedad.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl shadow-slate-50"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Nombre Completo</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
                  placeholder="Ej. Juan Pérez"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Correo Electrónico</label>
                <input
                  type="email"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
                  placeholder="juan@ejemplo.com"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Mensaje</label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
                  placeholder="Cuéntanos sobre tu proyecto..."
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-100"
              >
                Enviar Mensaje <Send size={20} />
              </button>
            </form>
          </motion.div>

          {/* Info & Payments */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-12"
          >
            {/* Company Info */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-slate-900">Información de Star Tac</h2>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Ubicación</h3>
                  <p className="text-slate-600">Avenida Imaginaria, Ciudad Digital</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Teléfono</h3>
                  <p className="text-slate-600">999 888 777</p>
                </div>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-slate-900">Métodos de Pago Aceptados</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {paymentMethods.map((method, index) => (
                  <div
                    key={index}
                    className="flex flex-col items-center p-6 rounded-2xl border border-slate-100 bg-slate-50/50"
                  >
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 ${method.color}`}>
                      {method.icon}
                    </div>
                    <span className="font-semibold text-slate-900">{method.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
