import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Phone, Instagram, Facebook } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const navLinks = [
  { name: "Inicio", href: "#inicio" },
  { name: "Nosotros", href: "#nosotros" },
  { name: "Excelencia", href: "#productos" },
  { name: "Contacto", href: "#contacto" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "glass-nav py-3" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <a href="#inicio" className="flex items-center gap-2 group">
          <div className="h-12 md:h-16 flex items-center">
            {/* Logo image placeholder - User should replace with actual path to input_file_0.png */}
            <img 
              src="https://carnesdelahacienda.netlify.app/img/logo.png" 
              alt="Carnes de la Hacienda" 
              className="h-full w-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-[13px] font-semibold uppercase tracking-[1.5px] text-brand-dark hover:text-brand-red transition-colors relative group"
            >
              {link.name}
            </a>
          ))}
          <Button className="bg-[#25D366] hover:bg-[#25D366]/90 text-white rounded-full px-6 shadow-lg shadow-[#25D366]/20">
            <Phone className="w-4 h-4 mr-2" />
            WhatsApp
          </Button>
        </div>

        {/* Mobile Nav */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger
              render={
                <Button variant="ghost" size="icon" className="text-brand-red">
                  <Menu className="w-6 h-6" />
                </Button>
              }
            />
            <SheetContent side="right" className="bg-brand-cream border-brand-red/10">
              <div className="flex flex-col gap-8 mt-12">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="text-2xl font-serif font-bold text-brand-dark hover:text-brand-red transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
                <div className="flex gap-4 mt-4">
                  <Button size="icon" variant="outline" className="rounded-full border-brand-red text-brand-red">
                    <Instagram className="w-5 h-5" />
                  </Button>
                  <Button size="icon" variant="outline" className="rounded-full border-brand-red text-brand-red">
                    <Facebook className="w-5 h-5" />
                  </Button>
                </div>
                <Button className="bg-brand-red hover:bg-brand-red/90 text-brand-cream rounded-full w-full py-6 text-lg">
                  <Phone className="w-5 h-5 mr-2" />
                  Contactar por WhatsApp
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.nav>
  );
}
