import { Separator } from "@/components/ui/separator";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white pt-20 pb-10 border-t border-black/5">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="h-12 flex items-center">
                <img 
                  src="https://carnesdelahacienda.netlify.app/img/logo.png" 
                  alt="Carnes de la Hacienda" 
                  className="h-full w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <p className="text-brand-muted max-w-sm leading-relaxed mb-8">
              Líderes en la distribución de cortes premium en Guatemala. 
              Comprometidos con la frescura, la higiene y la satisfacción de nuestros clientes desde 2016.
            </p>
          </div>

          <div>
            <h4 className="font-serif font-bold text-xl mb-6 text-brand-dark">Enlaces</h4>
            <ul className="space-y-4 text-brand-muted">
              <li><a href="#inicio" className="hover:text-brand-red transition-colors">Inicio</a></li>
              <li><a href="#nosotros" className="hover:text-brand-red transition-colors">Nosotros</a></li>
              <li><a href="#productos" className="hover:text-brand-red transition-colors">Excelencia</a></li>
              <li><a href="#contacto" className="hover:text-brand-red transition-colors">Contacto</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-bold text-xl mb-6 text-brand-dark">Legal</h4>
            <ul className="space-y-4 text-brand-muted">
              <li><a href="#" className="hover:text-brand-red transition-colors">Términos y Condiciones</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">Política de Privacidad</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">Calidad Garantizada</a></li>
            </ul>
          </div>
        </div>

        <Separator className="bg-brand-dark/10 mb-8" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-brand-muted/60">
          <p>© {currentYear} Carnes de la Hacienda S.A. Guatemala.</p>
          <div className="flex gap-4">
            <span className="font-bold cursor-pointer hover:text-brand-red transition-colors">FB</span>
            <span className="font-bold cursor-pointer hover:text-brand-red transition-colors">IG</span>
            <span className="font-bold cursor-pointer hover:text-brand-red transition-colors">LI</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
