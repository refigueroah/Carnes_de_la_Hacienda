import { motion } from "motion/react";
import { Phone, Mail, MapPin, Instagram, Facebook, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Contact() {
  return (
    <section id="contacto" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="bg-brand-red rounded-[2rem] overflow-hidden shadow-2xl relative">
          {/* Decorative background pattern */}
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute top-0 left-0 w-64 h-64 border-4 border-brand-cream rounded-full -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-96 h-96 border-4 border-brand-cream rounded-full translate-x-1/3 translate-y-1/3" />
          </div>

          <div className="grid lg:grid-cols-2 relative z-10">
            <div className="p-12 lg:p-20 text-white">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8">
                  ¿Listo para disfrutar de la mejor carne?
                </h2>
                <p className="text-white/80 text-lg mb-12 leading-relaxed">
                  Estamos a un mensaje de distancia. Ya sea para su hogar o para su negocio, en **Carnes de la Hacienda** estamos listos para servirle con la calidad que nos caracteriza.
                </p>

                <div className="space-y-8">
                  <div className="flex items-center gap-6 group">
                    <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center group-hover:bg-white group-hover:text-brand-red transition-all duration-300">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm uppercase tracking-widest opacity-60">Ubicación</h4>
                      <p className="text-xl font-serif">Mixco, Guatemala</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6 group">
                    <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center group-hover:bg-white group-hover:text-brand-red transition-all duration-300">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm uppercase tracking-widest opacity-60">Teléfono</h4>
                      <p className="text-xl font-serif">+502 0000-0000</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6 group">
                    <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center group-hover:bg-white group-hover:text-brand-red transition-all duration-300">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm uppercase tracking-widest opacity-60">Correo</h4>
                      <p className="text-xl font-serif">ventas@carnesdelahacienda.com</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="bg-white/5 backdrop-blur-sm p-12 lg:p-20 flex flex-col justify-center items-center text-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="max-w-sm"
              >
                <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-brand-red mb-8 mx-auto animate-float">
                  <MessageCircle className="w-12 h-12" />
                </div>
                <h3 className="text-3xl font-serif font-bold text-white mb-6">
                  Atención Inmediata por WhatsApp
                </h3>
                <p className="text-white/70 mb-10">
                  Agilice sus pedidos y consultas directamente con nuestro equipo de ventas.
                </p>
                <Button className="bg-white text-brand-red hover:bg-white/90 rounded-full px-10 py-8 text-xl font-bold w-full shadow-xl hover:scale-105 transition-all">
                  Enviar Mensaje
                </Button>
                
                <div className="flex justify-center gap-6 mt-12">
                  <a href="#" className="text-white/60 hover:text-white transition-colors">
                    <Instagram className="w-8 h-8" />
                  </a>
                  <a href="#" className="text-white/60 hover:text-white transition-colors">
                    <Facebook className="w-8 h-8" />
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
