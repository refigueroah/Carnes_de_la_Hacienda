import { motion } from "motion/react";
import { CheckCircle2, History, Users, MapPin } from "lucide-react";

export default function About() {
  return (
    <section id="nosotros" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[20px] overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.05)] border border-black/5">
              <img
                src="https://images.unsplash.com/photo-1551028150-64b9f398f678?q=80&w=1987&auto=format&fit=crop"
                alt="Nuestra Tradición"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 bg-brand-red p-8 rounded-[20px] shadow-xl text-white hidden md:block">
              <div className="text-4xl font-serif font-bold mb-1 italic">2016</div>
              <div className="text-[10px] uppercase tracking-widest font-bold opacity-80">Fundada en Mixco</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-brand-olive font-bold uppercase tracking-widest text-[11px] mb-4 block py-1 px-3 bg-brand-olive/5 w-fit rounded">
              Nuestra Trayectoria
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-dark mb-8 leading-tight">
              Tradición y Excelencia en Cada Corte
            </h2>
            <p className="text-lg text-brand-muted mb-8 leading-relaxed">
              Desde hace casi una década, **Carnes de la Hacienda** se ha consolidado como el referente de calidad cárnica en Mixco y toda Guatemala. Nuestra pasión por la excelencia nos impulsa a seleccionar únicamente los mejores cortes, garantizando frescura y sabor inigualable.
            </p>

            <div className="space-y-6">
              {[
                {
                  icon: <History className="w-6 h-6" />,
                  title: "Años de Experiencia",
                  desc: "Una trayectoria sólida construida sobre la confianza de miles de familias guatemaltecas."
                },
                {
                  icon: <CheckCircle2 className="w-6 h-6" />,
                  title: "Calidad Certificada",
                  desc: "Procesos rigurosos de higiene y selección que cumplen con los más altos estándares."
                },
                {
                  icon: <MapPin className="w-6 h-6" />,
                  title: "Presencia Local",
                  desc: "Ubicados estratégicamente en Mixco para servir con puntualidad a todo el país."
                }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-brand-olive/5 rounded-xl flex items-center justify-center text-brand-olive">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-xl mb-1 text-brand-dark">{item.title}</h3>
                    <p className="text-brand-muted text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
