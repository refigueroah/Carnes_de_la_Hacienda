import { motion } from "motion/react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const products = [
  {
    name: "Puyazo Premium",
    desc: "Corte nacional seleccionado bajo los más estrictos estándares de frescura y marmoleo.",
    image: "https://images.unsplash.com/photo-1558030006-450675393462?q=80&w=1931&auto=format&fit=crop",
    tag: "Calidad Superior"
  },
  {
    name: "Lomito de Res",
    desc: "Suavidad garantizada. Un proceso de selección artesanal que asegura la mejor experiencia al paladar.",
    image: "https://images.unsplash.com/photo-1603048297172-c92544798d5a?q=80&w=2070&auto=format&fit=crop",
    tag: "Excelencia"
  },
  {
    name: "Costilla de Cerdo",
    desc: "Frescura inigualable directamente del campo. Ideal para quienes buscan sabor y ternura.",
    image: "https://images.unsplash.com/photo-1544077960-604201fe74bc?q=80&w=2071&auto=format&fit=crop",
    tag: "Fresco"
  },
  {
    name: "Pechuga de Pollo",
    desc: "Procesada con los más altos niveles de higiene, garantizando un producto saludable y de primera.",
    image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=1913&auto=format&fit=crop",
    tag: "Saludable"
  }
];

export default function Products() {
  return (
    <section id="productos" className="py-24 bg-brand-cream">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-brand-olive font-bold uppercase tracking-widest text-[11px] mb-4 block py-1 px-3 bg-brand-olive/5 w-fit mx-auto rounded">
              Galería de Excelencia
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-dark mb-6">
              Nuestra Selección de Calidad
            </h2>
            <p className="text-brand-muted leading-relaxed">
              Presentamos una muestra de nuestros cortes más exclusivos. En Carnes de la Hacienda, no solo vendemos carne; ofrecemos una garantía de frescura y sabor que solo años de experiencia pueden brindar.
            </p>
          </motion.div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, i) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Card className="overflow-hidden border border-black/5 shadow-[0_10px_30px_rgba(0,0,0,0.05)] hover:shadow-2xl transition-all duration-500 group bg-white rounded-[20px]">
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-brand-red text-white border-none font-bold px-3 py-1 rounded">
                      {product.tag}
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-serif font-bold text-xl text-brand-dark">{product.name}</h3>
                  </div>
                  <p className="text-brand-muted text-sm mb-4">
                    {product.desc}
                  </p>
                  <div className="flex items-center justify-center mt-4 pt-4 border-t border-brand-dark/5">
                    <span className="text-brand-gold font-bold text-xs uppercase tracking-widest">Garantía de Frescura</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-brand-dark/50 italic text-sm mb-6">
            * Estas imágenes son de referencia de nuestra calidad superior.
          </p>
          <div className="inline-flex items-center gap-4 p-4 bg-white rounded-2xl shadow-md border border-brand-red/5">
            <div className="w-12 h-12 bg-brand-gold/10 rounded-full flex items-center justify-center text-brand-gold">
              <span className="font-bold">!</span>
            </div>
            <div className="text-left">
              <h4 className="font-bold text-brand-dark">¿Necesita una cotización personalizada?</h4>
              <p className="text-xs text-brand-dark/60">Atendemos restaurantes, hoteles y eventos especiales.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
