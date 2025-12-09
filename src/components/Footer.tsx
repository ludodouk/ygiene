import { Bug, Instagram, Facebook, MessageCircle } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useSocialSettings } from "@/hooks/useSocialSettings";

const Footer = () => {
  const { settings } = useSocialSettings();

  const hasSocialLinks = settings.instagram_url || settings.facebook_url || settings.whatsapp_number || settings.tiktok_url || settings.linkedin_url;

  return (
    <footer className="py-8 md:py-12 px-4 bg-foreground">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 mb-6 md:mb-8">
          {/* Logo & Description */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Bug className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-background">Hygiène 2000</span>
            </div>
            <p className="text-background/80 text-sm mb-4">
              Expert en dératisation et désinsectisation en Île-de-France depuis plus de 30 ans.
            </p>
            {/* Social Icons */}
            {hasSocialLinks && (
              <div className="flex gap-3">
                {settings.instagram_url && (
                  <a
                    href={settings.instagram_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-background/10 hover:bg-pink-500 rounded-full flex items-center justify-center transition-colors group"
                    aria-label="Instagram"
                  >
                    <Instagram className="w-5 h-5 text-background group-hover:text-white transition-colors" />
                  </a>
                )}
                {settings.facebook_url && (
                  <a
                    href={settings.facebook_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-background/10 hover:bg-blue-600 rounded-full flex items-center justify-center transition-colors group"
                    aria-label="Facebook"
                  >
                    <Facebook className="w-5 h-5 text-background group-hover:text-white transition-colors" />
                  </a>
                )}
                {settings.tiktok_url && (
                  <a
                    href={settings.tiktok_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-background/10 hover:bg-black rounded-full flex items-center justify-center transition-colors group"
                    aria-label="TikTok"
                  >
                    <svg className="w-5 h-5 text-background group-hover:text-white transition-colors" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                    </svg>
                  </a>
                )}
                {settings.linkedin_url && (
                  <a
                    href={settings.linkedin_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-background/10 hover:bg-blue-700 rounded-full flex items-center justify-center transition-colors group"
                    aria-label="LinkedIn"
                  >
                    <svg className="w-5 h-5 text-background group-hover:text-white transition-colors" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </a>
                )}
                {settings.whatsapp_number && (
                  <a
                    href={`https://wa.me/${settings.whatsapp_number}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-background/10 hover:bg-green-500 rounded-full flex items-center justify-center transition-colors group"
                    aria-label="WhatsApp"
                  >
                    <MessageCircle className="w-5 h-5 text-background group-hover:text-white transition-colors" />
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Liens Rapides */}
          <div>
            <h3 className="text-background font-bold mb-4">Liens Rapides</h3>
            <nav className="flex flex-col gap-2">
              <NavLink to="/" className="text-background/80 hover:text-background transition-colors text-sm">
                Accueil
              </NavLink>
              <NavLink to="/zone-intervention" className="text-background/80 hover:text-background transition-colors text-sm">
                Zone d'intervention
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
              <p>📧 hygiène2000jl2n@gmail.com</p>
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
