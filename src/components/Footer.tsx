import { Bug, Instagram, Facebook, MessageCircle } from "lucide-react";
import { NavLink } from "@/components/NavLink";

const Footer = () => {
  return (
    <footer className="py-12 px-4 bg-foreground">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Logo & Description */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Bug className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-background">Hygiène 2000</span>
            </div>
            <p className="text-background/80 text-sm mb-4">
              Expert en dératisation et désinsectisation en Île-de-France depuis plus de 20 ans.
            </p>
            {/* Social Icons */}
            <div className="flex gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-background/10 hover:bg-primary rounded-full flex items-center justify-center transition-colors group"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5 text-background group-hover:text-primary-foreground transition-colors" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-background/10 hover:bg-primary rounded-full flex items-center justify-center transition-colors group"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5 text-background group-hover:text-primary-foreground transition-colors" />
              </a>
              <a
                href="https://wa.me/33782296754"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-background/10 hover:bg-green-500 rounded-full flex items-center justify-center transition-colors group"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-5 h-5 text-background group-hover:text-white transition-colors" />
              </a>
            </div>
          </div>

          {/* Liens Rapides */}
          <div>
            <h3 className="text-background font-bold mb-4">Liens Rapides</h3>
            <nav className="flex flex-col gap-2">
              <NavLink to="/" className="text-background/80 hover:text-background transition-colors text-sm">
                Accueil
              </NavLink>
              <NavLink to="/services/deratisation" className="text-background/80 hover:text-background transition-colors text-sm">
                Dératisation
              </NavLink>
              <NavLink to="/services/desinsectisation" className="text-background/80 hover:text-background transition-colors text-sm">
                Désinsectisation
              </NavLink>
              <NavLink to="/pro" className="text-background/80 hover:text-background transition-colors text-sm">
                Professionnels
              </NavLink>
              <NavLink to="/contact" className="text-background/80 hover:text-background transition-colors text-sm">
                Contact
              </NavLink>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-background font-bold mb-4">Contact</h3>
            <div className="text-background/80 text-sm space-y-2">
              <p>📞 07 82 29 67 54</p>
              <p>📍 Toute l'Île-de-France</p>
              <p>🕐 7j/7 - Intervention rapide</p>
            </div>
          </div>
        </div>

        <div className="border-t border-background/20 pt-6 text-center">
          <p className="text-background/80 text-sm">© 2024 Hygiène 2000 - Tous droits réservés</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
