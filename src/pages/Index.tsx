import { Phone, MousePointer, Bug, Building2, CheckCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NavLink } from "@/components/NavLink";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingCallButton from "@/components/FloatingCallButton";

const Index = () => {
  const phoneNumber = "07 82 29 67 54";
  const phoneLink = "tel:0782296754";

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* HERO SECTION */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-5xl text-center">
          <h1 className="text-5xl md:text-7xl font-black text-foreground mb-6 leading-tight">
            STOP AUX PROBLÈMES DE{" "}
            <span className="relative inline-block">
              <span className="relative z-10">NUISIBLES</span>
              <span className="absolute bottom-2 left-0 w-full h-4 bg-primary/30 -rotate-1"></span>
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Dératisation et désinsectisation en Île-de-France. Intervention rapide pour Particuliers et Professionnels.
          </p>

          {/* Badges de confiance */}
          <div className="flex flex-wrap justify-center gap-6 mb-12">
            <div className="flex items-center gap-2 text-foreground">
              <CheckCircle className="w-5 h-5 text-primary" />
              <span className="font-semibold">Devis Gratuit</span>
            </div>
            <div className="flex items-center gap-2 text-foreground">
              <CheckCircle className="w-5 h-5 text-primary" />
              <span className="font-semibold">+30 ans d'expérience</span>
            </div>
            <div className="flex items-center gap-2 text-foreground">
              <CheckCircle className="w-5 h-5 text-primary" />
              <span className="font-semibold">Agrée HACCP</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a href={phoneLink}>
              <Button variant="cta" size="xl" className="w-full sm:w-auto">
                <Phone className="w-6 h-6" />
                APPELER MAINTENANT ({phoneNumber})
              </Button>
            </a>
            <NavLink to="/contact">
              <Button variant="outline-dark" size="xl" className="w-full sm:w-auto">
                DEMANDER UN DEVIS
              </Button>
            </NavLink>
          </div>
        </div>
      </section>

      {/* SECTION SERVICES */}
      <section className="py-20 px-4 bg-gray-section">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl font-black text-center text-foreground mb-12">
            NOS SERVICES
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Carte 1: RONGEURS */}
            <NavLink to="/services/deratisation" className="block">
              <div className="bg-card rounded-xl shadow-card hover:shadow-hover transition-all duration-300 p-8 border-t-4 border-primary h-full">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  <MousePointer className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-card-foreground mb-4">RONGEURS</h3>
                <ul className="space-y-2 mb-6 text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                    Souris
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                    Mulots
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                    Rats
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                    Surmulots
                  </li>
                </ul>
                <p className="text-card-foreground font-medium mb-4">
                  Élimination complète et sécurisée.
                </p>
                <div className="flex items-center gap-2 text-primary font-bold">
                  En savoir plus <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </NavLink>

            {/* Carte 2: INSECTES */}
            <NavLink to="/services/desinsectisation" className="block">
              <div className="bg-card rounded-xl shadow-card hover:shadow-hover transition-all duration-300 p-8 border-t-4 border-primary h-full">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  <Bug className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-card-foreground mb-4">INSECTES</h3>
                <ul className="space-y-2 mb-6 text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                    Cafards
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                    Punaises de lit
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                    Puces
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                    Fourmis
                  </li>
                </ul>
                <p className="text-card-foreground font-medium mb-4">
                  Traitement de choc par gel ou pulvérisation.
                </p>
                <div className="flex items-center gap-2 text-primary font-bold">
                  En savoir plus <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </NavLink>

            {/* Carte 3: PROFESSIONNELS */}
            <NavLink to="/pro" className="block">
              <div className="bg-card rounded-xl shadow-card hover:shadow-hover transition-all duration-300 p-8 border-t-4 border-primary h-full">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  <Building2 className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-card-foreground mb-4">PROFESSIONNELS</h3>
                <ul className="space-y-2 mb-6 text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                    Restaurants
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                    Hôtels
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                    Syndics
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                    Copropriétés
                  </li>
                </ul>
                <p className="text-card-foreground font-medium mb-4">
                  Contrats annuels conformes normes HACCP.
                </p>
                <div className="flex items-center gap-2 text-primary font-bold">
                  En savoir plus <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </NavLink>
          </div>
        </div>
      </section>

      {/* SECTION POURQUOI NOUS */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-4xl font-black text-center text-foreground mb-12">
            POURQUOI HYGIÈNE 2000 ?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">+30 ans d'expérience</h3>
              <p className="text-muted-foreground">
                Expertise reconnue en Île-de-France. Nous connaissons parfaitement les nuisibles urbains.
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Agréé & Certifié</h3>
              <p className="text-muted-foreground">
                Certifications HACCP, produits biocides conformes. Respect des normes les plus strictes.
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Discrétion Assurée</h3>
              <p className="text-muted-foreground">
                Véhicules banalisés, intervention discrète. Votre réputation est notre priorité.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BANDEAU URGENCE */}
      <section className="py-16 px-4 bg-primary">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-black text-primary-foreground mb-6">
            UNE URGENCE EN ÎLE-DE-FRANCE ?
          </h2>
          <a href={phoneLink} className="inline-block">
            <div className="text-5xl md:text-7xl font-black text-primary-foreground hover:scale-105 transition-transform duration-300 cursor-pointer">
              {phoneNumber}
            </div>
          </a>
          <p className="text-xl text-primary-foreground/90 mt-6 font-medium">
            Intervention rapide 7j/7
          </p>
        </div>
      </section>

      <Footer />
      <FloatingCallButton />
    </div>
  );
};

export default Index;
