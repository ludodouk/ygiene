import { Phone, MousePointer, Bug, Building2, CheckCircle, ArrowRight } from "lucide-react";
import GoogleMap from "@/components/GoogleMap";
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
      <section className="py-12 md:py-20 px-4">
        <div className="container mx-auto max-w-5xl text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-black text-foreground mb-4 md:mb-6 leading-tight">
            STOP AUX PROBLÈMES DE{" "}
            <span className="relative inline-block">
              <span className="relative z-10">NUISIBLES</span>
              <span className="absolute bottom-1 md:bottom-2 left-0 w-full h-2 md:h-4 bg-primary/30 -rotate-1"></span>
            </span>
          </h1>
          
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-muted-foreground mb-6 md:mb-8 max-w-3xl mx-auto px-2">
            Dératisation et désinsectisation en Île-de-France. Intervention rapide pour Particuliers et Professionnels.
          </p>

          {/* Badges de confiance */}
          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-6 mb-8 md:mb-12">
            <div className="flex items-center justify-center gap-2 text-foreground">
              <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
              <span className="font-semibold text-sm sm:text-base">Devis Gratuit</span>
            </div>
            <div className="flex items-center justify-center gap-2 text-foreground">
              <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
              <span className="font-semibold text-sm sm:text-base">+30 ans d'expérience</span>
            </div>
            <div className="flex items-center justify-center gap-2 text-foreground">
              <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
              <span className="font-semibold text-sm sm:text-base">Agrée HACCP</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col gap-3 sm:gap-4 justify-center items-center px-2">
            <a href={phoneLink} className="w-full sm:w-auto">
              <Button variant="cta" size="lg" className="w-full sm:w-auto text-sm sm:text-base px-4 sm:px-6 py-3 sm:py-4">
                <Phone className="w-5 h-5 sm:w-6 sm:h-6" />
                <span className="hidden sm:inline">APPELER MAINTENANT ({phoneNumber})</span>
                <span className="sm:hidden">APPELER ({phoneNumber})</span>
              </Button>
            </a>
            <NavLink to="/contact" className="w-full sm:w-auto">
              <Button variant="outline-dark" size="lg" className="w-full sm:w-auto text-sm sm:text-base px-4 sm:px-6 py-3 sm:py-4">
                DEMANDER UN DEVIS
              </Button>
            </NavLink>
          </div>
        </div>
      </section>

      {/* SECTION SERVICES */}
      <section className="py-12 md:py-20 px-4 bg-gray-section">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-center text-foreground mb-8 md:mb-12">
            NOS SERVICES
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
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
      <section className="py-12 md:py-20 px-4">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-center text-foreground mb-8 md:mb-12">
            POURQUOI HYGIÈNE 2000 ?
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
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

      {/* SECTION CARTE */}
      <section className="py-12 md:py-20 px-4 bg-gray-section">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-center text-foreground mb-8 md:mb-12">
            ZONE D'INTERVENTION
          </h2>
          <p className="text-center text-muted-foreground mb-8 max-w-2xl mx-auto">
            Nous intervenons dans toute l'Île-de-France : Paris, Hauts-de-Seine, Seine-Saint-Denis, Val-de-Marne, Essonne, Yvelines, Val-d'Oise et Seine-et-Marne.
          </p>
          <GoogleMap />
        </div>
      </section>

      {/* BANDEAU URGENCE */}
      <section className="py-10 md:py-16 px-4 bg-primary">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-black text-primary-foreground mb-4 md:mb-6">
            UNE URGENCE EN ÎLE-DE-FRANCE ?
          </h2>
          <a href={phoneLink} className="inline-block">
            <div className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-black text-primary-foreground hover:scale-105 transition-transform duration-300 cursor-pointer">
              {phoneNumber}
            </div>
          </a>
          <p className="text-base sm:text-lg md:text-xl text-primary-foreground/90 mt-4 md:mt-6 font-medium">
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
