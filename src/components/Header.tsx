import { Phone, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NavLink } from "@/components/NavLink";
import { useState } from "react";
import logo from "@/assets/logo-hygiene-2000.png";

const Header = () => {
  const phoneNumber = "07 82 29 67 54";
  const phoneLink = "tel:0782296754";
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { to: "/", label: "Accueil" },
    { to: "/zone-intervention", label: "Zone d'intervention" },
    { to: "/services/deratisation", label: "Dératisation" },
    { to: "/services/desinsectisation", label: "Désinsectisation" },
    { to: "/pro", label: "Professionnels" },
    { to: "/blog", label: "Blog" },
    { to: "/contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border shadow-sm">
      <div className="container mx-auto px-3 sm:px-4 h-16 sm:h-20 flex items-center justify-between">
        {/* Logo */}
        <NavLink to="/" className="flex items-center hover:opacity-80 transition-opacity">
          <img src={logo} alt="Hygiène 2000 - Expert en dératisation et désinsectisation" className="h-10 sm:h-14 md:h-16 w-auto" />
        </NavLink>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end
              className="text-foreground font-medium hover:text-primary transition-colors"
              activeClassName="text-primary font-bold"
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop CTA Button */}
        <a href={phoneLink} className="hidden lg:block">
          <Button variant="cta" size="lg">
            <Phone className="w-5 h-5" />
            {phoneNumber}
          </Button>
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-foreground"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-background border-t border-border">
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end
                onClick={() => setMobileMenuOpen(false)}
                className="text-foreground font-medium hover:text-primary transition-colors py-2"
                activeClassName="text-primary font-bold"
              >
                {link.label}
              </NavLink>
            ))}
            <a href={phoneLink} className="mt-2">
              <Button variant="cta" size="lg" className="w-full">
                <Phone className="w-5 h-5" />
                {phoneNumber}
              </Button>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
