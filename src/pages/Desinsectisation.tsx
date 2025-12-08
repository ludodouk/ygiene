import { Phone, CheckCircle, Bug, Flame, Skull, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingCallButton from "@/components/FloatingCallButton";

const Desinsectisation = () => {
  const phoneNumber = "07 82 29 67 54";
  const phoneLink = "tel:0782296754";

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="py-10 md:py-16 px-4 bg-gray-section">
        <div className="container mx-auto max-w-5xl text-center">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-foreground mb-4 md:mb-6 leading-tight px-2">
            DÉSINSECTISATION RADICALE EN{" "}
            <span className="relative inline-block">
              <span className="relative z-10">ÎLE-DE-FRANCE</span>
              <span className="absolute bottom-1 md:bottom-2 left-0 w-full h-2 md:h-4 bg-primary/30 -rotate-1"></span>
            </span>
          </h1>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground mb-6 md:mb-8 max-w-3xl mx-auto px-2">
            Traitement professionnel contre cafards, punaises de lit, puces, fourmis et frelons.
            Éradication garantie avec techniques de pointe.
          </p>
          <a href={phoneLink} className="inline-block w-full sm:w-auto px-4">
            <Button variant="cta" size="lg" className="w-full sm:w-auto text-sm sm:text-base">
              <Phone className="w-5 h-5" />
              <span className="hidden sm:inline">TRAITEMENT FLASH INSECTES</span>
              <span className="sm:hidden">TRAITEMENT INSECTES</span>
            </Button>
          </a>
        </div>
      </section>

      {/* Techniques de Traitement */}
      <section className="py-12 md:py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-black text-center text-foreground mb-8 md:mb-12 px-2">
            NOS TECHNIQUES DE TRAITEMENT
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            <div className="bg-card rounded-xl shadow-card p-5 sm:p-6 md:p-8 border-t-4 border-primary">
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4 md:mb-6">
                <Bug className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-primary" />
              </div>
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-card-foreground mb-3 md:mb-4">Gel Appât</h3>
              <p className="text-sm sm:text-base text-muted-foreground">
                Traitement ciblé par gel insecticide professionnel. Idéal pour les cafards et blattes.
                Action rapide et rémanente jusqu'à 3 mois.
              </p>
            </div>

            <div className="bg-card rounded-xl shadow-card p-5 sm:p-6 md:p-8 border-t-4 border-primary">
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4 md:mb-6">
                <Flame className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-primary" />
              </div>
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-card-foreground mb-3 md:mb-4">Fumigation</h3>
              <p className="text-sm sm:text-base text-muted-foreground">
                Traitement par brouillard thermique pour atteindre les zones inaccessibles.
                Efficace contre toutes les phases de développement.
              </p>
            </div>

            <div className="bg-card rounded-xl shadow-card p-5 sm:p-6 md:p-8 border-t-4 border-primary sm:col-span-2 lg:col-span-1">
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4 md:mb-6">
                <Skull className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-primary" />
              </div>
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-card-foreground mb-3 md:mb-4">Pulvérisation</h3>
              <p className="text-sm sm:text-base text-muted-foreground">
                Application professionnelle d'insecticides certifiés. Traitement de surface et fissures.
                Double passage pour garantir l'éradication.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Insectes Traités */}
      <section className="py-12 md:py-20 px-4 bg-gray-section">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-black text-center text-foreground mb-8 md:mb-12 px-2">
            INSECTES TRAITÉS
          </h2>
          <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
            <div className="bg-card rounded-xl shadow-card p-5 sm:p-6 md:p-8 border-l-4 border-primary">
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-card-foreground mb-3 md:mb-4">🪳 Cafards & Blattes</h3>
              <p className="text-sm sm:text-base text-muted-foreground mb-3 md:mb-4">
                Les blattes germaniques et américaines envahissent cuisines et sanitaires.
                Elles transmettent des maladies et souillent les aliments.
              </p>
              <ul className="space-y-2 text-muted-foreground text-sm sm:text-base">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                  <span>Traitement par gel appât longue durée</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                  <span>Pulvérisation dans les recoins et fissures</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                  <span>Garantie 3 mois avec passage de contrôle</span>
                </li>
              </ul>
            </div>

            <div className="bg-card rounded-xl shadow-card p-5 sm:p-6 md:p-8 border-l-4 border-destructive">
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-card-foreground mb-3 md:mb-4">🛏️ Punaises de Lit</h3>
              <p className="text-sm sm:text-base text-muted-foreground mb-3 md:mb-4">
                Invasion en forte hausse. Piqûres nocturnes, démangeaisons, anxiété.
                Nécessite un traitement de choc professionnel.
              </p>
              <ul className="space-y-2 text-muted-foreground text-sm sm:text-base">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-destructive flex-shrink-0" />
                  <span>Traitement thermique + chimique combiné</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-destructive flex-shrink-0" />
                  <span>Détection canine possible</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-destructive flex-shrink-0" />
                  <span>Double passage obligatoire à 15 jours</span>
                </li>
              </ul>
            </div>

            <div className="bg-card rounded-xl shadow-card p-5 sm:p-6 md:p-8 border-l-4 border-primary">
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-card-foreground mb-3 md:mb-4">🦟 Puces</h3>
              <p className="text-sm sm:text-base text-muted-foreground mb-3 md:mb-4">
                Souvent introduites par les animaux domestiques. Piqûres douloureuses et allergisantes.
                Multiplication très rapide dans les textiles.
              </p>
              <ul className="space-y-2 text-muted-foreground text-sm sm:text-base">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                  <span>Traitement fumigène et pulvérisation</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                  <span>Traitement des textiles et sols</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                  <span>Conseils pour vos animaux</span>
                </li>
              </ul>
            </div>

            <div className="bg-card rounded-xl shadow-card p-5 sm:p-6 md:p-8 border-l-4 border-primary">
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-card-foreground mb-3 md:mb-4">🐜 Fourmis</h3>
              <p className="text-sm sm:text-base text-muted-foreground mb-3 md:mb-4">
                Invasion printanière et estivale. Les fourmis cherchent nourriture et eau.
                Colonies pouvant atteindre plusieurs milliers d'individus.
              </p>
              <ul className="space-y-2 text-muted-foreground text-sm sm:text-base">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                  <span>Gel appât spécial fourmis</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                  <span>Destruction du nid en profondeur</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                  <span>Barrière de protection extérieure</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Focus Punaises de Lit */}
      <section className="py-12 md:py-20 px-4 bg-destructive/5">
        <div className="container mx-auto max-w-5xl">
          <div className="bg-card rounded-xl shadow-hover p-5 sm:p-6 md:p-10 border-l-4 md:border-l-8 border-destructive">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 mb-4 md:mb-6">
              <Home className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-destructive flex-shrink-0" />
              <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-card-foreground">
                TRAITEMENT DE CHOC PUNAISES DE LIT
              </h2>
            </div>
            <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-4 md:mb-6">
              Les punaises de lit sont le fléau n°1 des habitations. Elles se cachent dans les matelas,
              sommiers, plinthes et meubles. Leurs piqûres provoquent démangeaisons et insomnies.
            </p>
            <div className="bg-destructive/10 rounded-lg p-4 md:p-6 mb-4 md:mb-6">
              <h3 className="text-base sm:text-lg md:text-xl font-bold text-card-foreground mb-3 md:mb-4">
                Notre protocole anti-punaises en 2 passages :
              </h3>
              <ul className="space-y-2 sm:space-y-3 text-sm sm:text-base text-muted-foreground">
                <li className="flex items-start gap-2 sm:gap-3">
                  <span className="text-destructive font-bold mt-0.5">1.</span>
                  <span>
                    <strong>Premier passage :</strong> Inspection complète + traitement chimique par pulvérisation
                    haute pression de toutes les zones infestées (lit, meubles, plinthes, prises électriques).
                  </span>
                </li>
                <li className="flex items-start gap-2 sm:gap-3">
                  <span className="text-destructive font-bold mt-0.5">2.</span>
                  <span>
                    <strong>Deuxième passage (15 jours après) :</strong> Traitement de contrôle pour éliminer
                    les œufs éclos. Vérification complète de l'éradication.
                  </span>
                </li>
              </ul>
            </div>
            <div className="bg-primary/10 rounded-lg p-4 md:p-6">
              <p className="text-sm sm:text-base md:text-lg text-card-foreground font-bold">
                ⚠️ ATTENTION : Un seul passage ne suffit JAMAIS pour éradiquer les punaises de lit.
                Les œufs résistent aux traitements. Le deuxième passage est obligatoire !
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Garanties */}
      <section className="py-12 md:py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-black text-center text-foreground mb-8 md:mb-12 px-2">
            NOS ENGAGEMENTS
          </h2>
          <div className="space-y-3 sm:space-y-4">
            {[
              "Produits insecticides certifiés et conformes aux normes",
              "Intervention rapide sous 24h en cas d'urgence",
              "Discrétion totale - Véhicules banalisés",
              "Garantie de résultat avec passages de contrôle",
              "Conseils personnalisés pour éviter les récidives",
              "Devis gratuit et sans engagement",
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
            INVASION D'INSECTES ? INTERVENTION RAPIDE !
          </h2>
          <a href={phoneLink} className="inline-block">
            <div className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-black text-primary-foreground hover:scale-105 transition-transform duration-300 cursor-pointer mb-4 md:mb-6">
              {phoneNumber}
            </div>
          </a>
          <p className="text-base sm:text-lg md:text-xl text-primary-foreground/90 font-medium">
            Traitement de choc 7j/7 - Devis gratuit
          </p>
        </div>
      </section>

      <Footer />
      <FloatingCallButton />
    </div>
  );
};

export default Desinsectisation;
