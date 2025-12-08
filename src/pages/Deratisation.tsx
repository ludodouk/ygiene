import { Phone, CheckCircle, Shield, Target, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingCallButton from "@/components/FloatingCallButton";

const Deratisation = () => {
  const phoneNumber = "07 82 29 67 54";
  const phoneLink = "tel:0782296754";
  
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="py-10 md:py-16 px-4 bg-gray-section">
        <div className="container mx-auto max-w-5xl text-center">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-foreground mb-4 md:mb-6 leading-tight px-2">
            DÉRATISATION PROFESSIONNELLE EN{" "}
            <span className="relative inline-block">
              <span className="relative z-10">ÎLE-DE-FRANCE</span>
              <span className="absolute bottom-1 md:bottom-2 left-0 w-full h-2 md:h-4 bg-primary/30 -rotate-1"></span>
            </span>
          </h1>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground mb-6 md:mb-8 max-w-3xl mx-auto px-2">
            Élimination complète et sécurisée des rongeurs : rats, souris, mulots et surmulots.
            Intervention rapide avec méthodes certifiées.
          </p>
          <a href={phoneLink} className="inline-block w-full sm:w-auto px-4">
            <Button variant="cta" size="lg" className="w-full sm:w-auto text-sm sm:text-base">
              <Phone className="w-5 h-5" />
              <span className="hidden sm:inline">OBTENIR UN DEVIS DÉRATISATION</span>
              <span className="sm:hidden">DEVIS DÉRATISATION</span>
            </Button>
          </a>
        </div>
      </section>

      {/* Pourquoi Section */}
      <section className="py-12 md:py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-black text-center text-foreground mb-8 md:mb-12 px-2">
            POURQUOI TRAITER LES RONGEURS ?
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            <div className="bg-card rounded-xl shadow-card p-5 sm:p-6 md:p-8 border-t-4 border-destructive">
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-destructive/10 rounded-full flex items-center justify-center mb-4 md:mb-6">
                <Shield className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-destructive" />
              </div>
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-card-foreground mb-3 md:mb-4">Risques Sanitaires</h3>
              <p className="text-sm sm:text-base text-muted-foreground">
                Les rongeurs transmettent des maladies graves (leptospirose, salmonellose).
                Leurs déjections contaminent les aliments et les surfaces.
              </p>
            </div>

            <div className="bg-card rounded-xl shadow-card p-5 sm:p-6 md:p-8 border-t-4 border-destructive">
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-destructive/10 rounded-full flex items-center justify-center mb-4 md:mb-6">
                <Zap className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-destructive" />
              </div>
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-card-foreground mb-3 md:mb-4">Dégâts Matériels</h3>
              <p className="text-sm sm:text-base text-muted-foreground">
                Câbles électriques rongés (risque d'incendie), isolation détruite,
                tuyauterie endommagée. Les dégâts peuvent être considérables.
              </p>
            </div>

            <div className="bg-card rounded-xl shadow-card p-5 sm:p-6 md:p-8 border-t-4 border-destructive sm:col-span-2 lg:col-span-1">
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-destructive/10 rounded-full flex items-center justify-center mb-4 md:mb-6">
                <Target className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-destructive" />
              </div>
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-card-foreground mb-3 md:mb-4">Prolifération Rapide</h3>
              <p className="text-sm sm:text-base text-muted-foreground">
                Une femelle peut avoir jusqu'à 50 petits par an. Sans traitement,
                l'invasion devient incontrôlable en quelques semaines.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Méthodologie */}
      <section className="py-12 md:py-20 px-4 bg-gray-section">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-black text-center text-foreground mb-8 md:mb-12 px-2">
            NOTRE MÉTHODOLOGIE EN 3 ÉTAPES
          </h2>
          <div className="space-y-4 sm:space-y-6 md:space-y-8">
            <div className="bg-card rounded-xl shadow-card p-5 sm:p-6 md:p-8 flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-lg sm:text-2xl font-black text-primary-foreground">1</span>
              </div>
              <div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-card-foreground mb-2 md:mb-3">
                  Diagnostic Complet et Gratuit
                </h3>
                <p className="text-sm sm:text-base text-muted-foreground">
                  Identification des espèces présentes, repérage des zones de passage et des nids,
                  évaluation du niveau d'infestation. Nous établissons un plan d'action sur-mesure.
                </p>
              </div>
            </div>

            <div className="bg-card rounded-xl shadow-card p-5 sm:p-6 md:p-8 flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-lg sm:text-2xl font-black text-primary-foreground">2</span>
              </div>
              <div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-card-foreground mb-2 md:mb-3">
                  Piégeage et Traitement Sécurisé
                </h3>
                <p className="text-sm sm:text-base text-muted-foreground">
                  Pose de postes d'appâtage sécurisés (sans danger pour enfants et animaux domestiques),
                  pièges mécaniques, et rodenticides professionnels certifiés. Suivi hebdomadaire.
                </p>
              </div>
            </div>

            <div className="bg-card rounded-xl shadow-card p-5 sm:p-6 md:p-8 flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-lg sm:text-2xl font-black text-primary-foreground">3</span>
              </div>
              <div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-card-foreground mb-2 md:mb-3">
                  Rebouchage des Accès et Prévention
                </h3>
                <p className="text-sm sm:text-base text-muted-foreground">
                  Colmatage professionnel des trous et fissures, pose de grilles anti-intrusion, 
                  conseils personnalisés pour éviter toute réinfestation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Rongeurs Traités */}
      <section className="py-12 md:py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-black text-center text-foreground mb-8 md:mb-12 px-2">
            RONGEURS TRAITÉS
          </h2>
          <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
            <div className="bg-card rounded-xl shadow-card p-4 sm:p-5 md:p-6 border-l-4 border-primary">
              <h3 className="text-base sm:text-lg md:text-xl font-bold text-card-foreground mb-2">🐭 Souris</h3>
              <p className="text-sm sm:text-base text-muted-foreground">
                Petit rongeur nocturne, très prolifique. Se faufile par des trous de 6mm.
              </p>
            </div>
            <div className="bg-card rounded-xl shadow-card p-4 sm:p-5 md:p-6 border-l-4 border-primary">
              <h3 className="text-base sm:text-lg md:text-xl font-bold text-card-foreground mb-2">🐀 Rats</h3>
              <p className="text-sm sm:text-base text-muted-foreground">
                Rat noir (greniers) et rat brun/surmulot (égouts, caves). Très destructeur.
              </p>
            </div>
            <div className="bg-card rounded-xl shadow-card p-4 sm:p-5 md:p-6 border-l-4 border-primary">
              <h3 className="text-base sm:text-lg md:text-xl font-bold text-card-foreground mb-2">🐹 Mulots</h3>
              <p className="text-sm sm:text-base text-muted-foreground">
                Rongeur des champs, envahit les habitations à l'automne. Creuse des galeries.
              </p>
            </div>
            <div className="bg-card rounded-xl shadow-card p-4 sm:p-5 md:p-6 border-l-4 border-primary">
              <h3 className="text-base sm:text-lg md:text-xl font-bold text-card-foreground mb-2">🦫 Surmulots</h3>
              <p className="text-sm sm:text-base text-muted-foreground">
                Le plus gros rat urbain. Vit en colonies dans les égouts. Très agressif.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Garanties */}
      <section className="py-12 md:py-20 px-4 bg-gray-section">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-black text-center text-foreground mb-8 md:mb-12 px-2">
            NOS GARANTIES
          </h2>
          <div className="space-y-3 sm:space-y-4">
            {[
              "Sécurité totale pour vos enfants et animaux domestiques",
              "Produits certifiés Biocides et conformes aux normes européennes",
              "Discrétion absolue - Véhicules banalisés",
              "Intervention rapide sous 24h en Île-de-France",
              "Garantie de résultat avec contrat de suivi"
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-3 sm:gap-4 bg-card rounded-lg p-3 sm:p-4 shadow-card">
                <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-primary flex-shrink-0" />
                <span className="text-sm sm:text-base text-card-foreground font-medium">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-10 md:py-16 px-4 bg-primary">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-black text-primary-foreground mb-4 md:mb-6 px-2">
            BESOIN D'UNE DÉRATISATION URGENTE ?
          </h2>
          <a href={phoneLink} className="inline-block">
            <div className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-black text-primary-foreground hover:scale-105 transition-transform duration-300 cursor-pointer mb-4 md:mb-6">
              {phoneNumber}
            </div>
          </a>
          <p className="text-base sm:text-lg md:text-xl text-primary-foreground/90 font-medium">
            Devis gratuit et intervention rapide 7j/7
          </p>
        </div>
      </section>

      <Footer />
      <FloatingCallButton />
    </div>
  );
};

export default Deratisation;
