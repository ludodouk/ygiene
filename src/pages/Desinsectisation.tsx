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
      <section className="py-16 px-4 bg-gray-section">
        <div className="container mx-auto max-w-5xl text-center">
          <h1 className="text-5xl md:text-6xl font-black text-foreground mb-6 leading-tight">
            DÉSINSECTISATION RADICALE EN{" "}
            <span className="relative inline-block">
              <span className="relative z-10">ÎLE-DE-FRANCE</span>
              <span className="absolute bottom-2 left-0 w-full h-4 bg-primary/30 -rotate-1"></span>
            </span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Traitement professionnel contre cafards, punaises de lit, puces, fourmis et frelons.
            Éradication garantie avec techniques de pointe.
          </p>
          <a href={phoneLink}>
            <Button variant="cta" size="xl">
              <Phone className="w-6 h-6" />
              TRAITEMENT FLASH INSECTES
            </Button>
          </a>
        </div>
      </section>

      {/* Techniques de Traitement */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl font-black text-center text-foreground mb-12">
            NOS TECHNIQUES DE TRAITEMENT
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-card rounded-xl shadow-card p-8 border-t-4 border-primary">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <Bug className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-card-foreground mb-4">Gel Appât</h3>
              <p className="text-muted-foreground">
                Traitement ciblé par gel insecticide professionnel. Idéal pour les cafards et blattes.
                Action rapide et rémanente jusqu'à 3 mois.
              </p>
            </div>

            <div className="bg-card rounded-xl shadow-card p-8 border-t-4 border-primary">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <Flame className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-card-foreground mb-4">Fumigation</h3>
              <p className="text-muted-foreground">
                Traitement par brouillard thermique pour atteindre les zones inaccessibles.
                Efficace contre toutes les phases de développement.
              </p>
            </div>

            <div className="bg-card rounded-xl shadow-card p-8 border-t-4 border-primary">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <Skull className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-card-foreground mb-4">Pulvérisation</h3>
              <p className="text-muted-foreground">
                Application professionnelle d'insecticides certifiés. Traitement de surface et fissures.
                Double passage pour garantir l'éradication.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Insectes Traités */}
      <section className="py-20 px-4 bg-gray-section">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl font-black text-center text-foreground mb-12">
            INSECTES TRAITÉS
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-card rounded-xl shadow-card p-8 border-l-4 border-primary">
              <h3 className="text-2xl font-bold text-card-foreground mb-4">🪳 Cafards & Blattes</h3>
              <p className="text-muted-foreground mb-4">
                Les blattes germaniques et américaines envahissent cuisines et sanitaires.
                Elles transmettent des maladies et souillent les aliments.
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  Traitement par gel appât longue durée
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  Pulvérisation dans les recoins et fissures
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  Garantie 3 mois avec passage de contrôle
                </li>
              </ul>
            </div>

            <div className="bg-card rounded-xl shadow-card p-8 border-l-4 border-destructive">
              <h3 className="text-2xl font-bold text-card-foreground mb-4">🛏️ Punaises de Lit</h3>
              <p className="text-muted-foreground mb-4">
                Invasion en forte hausse. Piqûres nocturnes, démangeaisons, anxiété.
                Nécessite un traitement de choc professionnel.
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-destructive" />
                  Traitement thermique + chimique combiné
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-destructive" />
                  Détection canine possible
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-destructive" />
                  Double passage obligatoire à 15 jours
                </li>
              </ul>
            </div>

            <div className="bg-card rounded-xl shadow-card p-8 border-l-4 border-primary">
              <h3 className="text-2xl font-bold text-card-foreground mb-4">🦟 Puces</h3>
              <p className="text-muted-foreground mb-4">
                Souvent introduites par les animaux domestiques. Piqûres douloureuses et allergisantes.
                Multiplication très rapide dans les textiles.
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  Traitement fumigène et pulvérisation
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  Traitement des textiles et sols
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  Conseils pour vos animaux
                </li>
              </ul>
            </div>

            <div className="bg-card rounded-xl shadow-card p-8 border-l-4 border-primary">
              <h3 className="text-2xl font-bold text-card-foreground mb-4">🐜 Fourmis</h3>
              <p className="text-muted-foreground mb-4">
                Invasion printanière et estivale. Les fourmis cherchent nourriture et eau.
                Colonies pouvant atteindre plusieurs milliers d'individus.
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  Gel appât spécial fourmis
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  Destruction du nid en profondeur
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  Barrière de protection extérieure
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Focus Punaises de Lit */}
      <section className="py-20 px-4 bg-destructive/5">
        <div className="container mx-auto max-w-5xl">
          <div className="bg-card rounded-xl shadow-hover p-10 border-l-8 border-destructive">
            <div className="flex items-center gap-4 mb-6">
              <Home className="w-12 h-12 text-destructive" />
              <h2 className="text-3xl font-black text-card-foreground">
                TRAITEMENT DE CHOC PUNAISES DE LIT
              </h2>
            </div>
            <p className="text-lg text-muted-foreground mb-6">
              Les punaises de lit sont le fléau n°1 des habitations. Elles se cachent dans les matelas,
              sommiers, plinthes et meubles. Leurs piqûres provoquent démangeaisons et insomnies.
            </p>
            <div className="bg-destructive/10 rounded-lg p-6 mb-6">
              <h3 className="text-xl font-bold text-card-foreground mb-4">
                Notre protocole anti-punaises en 2 passages :
              </h3>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-3">
                  <span className="text-destructive font-bold mt-1">1.</span>
                  <span>
                    <strong>Premier passage :</strong> Inspection complète + traitement chimique par pulvérisation
                    haute pression de toutes les zones infestées (lit, meubles, plinthes, prises électriques).
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-destructive font-bold mt-1">2.</span>
                  <span>
                    <strong>Deuxième passage (15 jours après) :</strong> Traitement de contrôle pour éliminer
                    les œufs éclos. Vérification complète de l'éradication.
                  </span>
                </li>
              </ul>
            </div>
            <div className="bg-primary/10 rounded-lg p-6">
              <p className="text-card-foreground font-bold text-lg">
                ⚠️ ATTENTION : Un seul passage ne suffit JAMAIS pour éradiquer les punaises de lit.
                Les œufs résistent aux traitements. Le deuxième passage est obligatoire !
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Garanties */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl font-black text-center text-foreground mb-12">
            NOS ENGAGEMENTS
          </h2>
          <div className="space-y-4">
            {[
              "Produits insecticides certifiés et conformes aux normes",
              "Intervention rapide sous 24h en cas d'urgence",
              "Discrétion totale - Véhicules banalisés",
              "Garantie de résultat avec passages de contrôle",
              "Conseils personnalisés pour éviter les récidives",
              "Devis gratuit et sans engagement",
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-4 bg-card rounded-lg p-4 shadow-card">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0" />
                <span className="text-card-foreground font-medium">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-16 px-4 bg-primary">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-black text-primary-foreground mb-6">
            INVASION D'INSECTES ? INTERVENTION RAPIDE !
          </h2>
          <a href={phoneLink} className="inline-block">
            <div className="text-5xl md:text-7xl font-black text-primary-foreground hover:scale-105 transition-transform duration-300 cursor-pointer mb-6">
              {phoneNumber}
            </div>
          </a>
          <p className="text-xl text-primary-foreground/90 font-medium">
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
