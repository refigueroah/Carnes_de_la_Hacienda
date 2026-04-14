import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { ChevronRight, Award, ShieldCheck, Clock } from "lucide-react";

export default function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=2069&auto=format&fit=crop"
          alt="Premium Meat"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-cream via-brand-cream/80 to-transparent md:block hidden" />
        <div className="absolute inset-0 bg-brand-cream/90 md:hidden block" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block py-1.5 px-3 rounded bg-brand-red/10 text-brand-red text-[11px] font-bold uppercase tracking-[2px] mb-6">
              Líder en Guatemala
            </span>
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-brand-dark leading-[1.1] mb-6 text-balance">
              La Excelencia en <span className="text-brand-red italic">Cortes Prime</span> de la Región
            </h1>
            <p className="text-lg text-brand-muted mb-8 leading-relaxed max-w-lg">
              Proveemos la mejor selección de carnes de alta calidad, garantizando frescura y sabor inigualable para los paladares más exigentes de Guatemala.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button className="bg-brand-red hover:bg-brand-red/90 text-white rounded-full px-8 py-6 text-sm font-semibold shadow-lg shadow-brand-red/20 group">
                Ver Galería de Excelencia
                <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" className="border-brand-red text-brand-red hover:bg-brand-red/5 rounded-full px-8 py-6 text-sm font-semibold">
                Nuestra Historia
              </Button>
            </div>

            <div className="flex gap-10 border-t border-brand-dark/10 pt-6">
              <div className="flex flex-col gap-1">
                <h3 className="font-serif text-3xl text-brand-red">30+</h3>
                <p className="text-[10px] uppercase tracking-widest text-brand-muted font-bold">Años de Tradición</p>
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="font-serif text-3xl text-brand-red">100%</h3>
                <p className="text-[10px] uppercase tracking-widest text-brand-muted font-bold">Garantía de Origen</p>
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="font-serif text-3xl text-brand-red">No. 1</h3>
                <p className="text-[10px] uppercase tracking-widest text-brand-muted font-bold">Confianza Local</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative Element */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute -right-20 -bottom-20 w-64 h-64 border border-brand-red/10 rounded-full md:block hidden"
      />
    </section>
  );
}
