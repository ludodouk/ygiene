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
      <section className="py-16 px-4 bg-gray-section">
        <div className="container mx-auto max-w-5xl text-center">
          <h1 className="text-5xl md:text-6xl font-black text-foreground mb-6 leading-tight">
            DÉRATISATION PROFESSIONNELLE EN{" "}
            <span className="relative inline-block">
              <span className="relative z-10">ÎLE-DE-FRANCE</span>
              <span className="absolute bottom-2 left-0 w-full h-4 bg-primary/30 -rotate-1"></span>
            </span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Élimination complète et sécurisée des rongeurs : rats, souris, mulots et surmulots.
            Intervention rapide avec méthodes certifiées.
          </p>
          <a href={phoneLink}>
            <Button variant="cta" size="xl">
              <Phone className="w-6 h-6" />
              OBTENIR UN DEVIS DÉRATISATION
            </Button>
          </a>
        </div>
      </section>

      {/* Pourquoi Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl font-black text-center text-foreground mb-12">
            POURQUOI TRAITER LES RONGEURS ?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-card rounded-xl shadow-card p-8 border-t-4 border-destructive">
              <div className="w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mb-6">
                <Shield className="w-8 h-8 text-destructive" />
              </div>
              <h3 className="text-2xl font-bold text-card-foreground mb-4">Risques Sanitaires</h3>
              <p className="text-muted-foreground">
                Les rongeurs transmettent des maladies graves (leptospirose, salmonellose).
                Leurs déjections contaminent les aliments et les surfaces.
              </p>
            </div>

            <div className="bg-card rounded-xl shadow-card p-8 border-t-4 border-destructive">
              <div className="w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mb-6">
                <Zap className="w-8 h-8 text-destructive" />
              </div>
              <h3 className="text-2xl font-bold text-card-foreground mb-4">Dégâts Matériels</h3>
              <p className="text-muted-foreground">
                Câbles électriques rongés (risque d'incendie), isolation détruite,
                tuyauterie endommagée. Les dégâts peuvent être considérables.
              </p>
            </div>

            <div className="bg-card rounded-xl shadow-card p-8 border-t-4 border-destructive">
              <div className="w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-destructive" />
              </div>
              <h3 className="text-2xl font-bold text-card-foreground mb-4">Prolifération Rapide</h3>
              <p className="text-muted-foreground">
                Une femelle peut avoir jusqu'à 50 petits par an. Sans traitement,
                l'invasion devient incontrôlable en quelques semaines.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Méthodologie */}
      <section className="py-20 px-4 bg-gray-section">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-4xl font-black text-center text-foreground mb-12">
            NOTRE MÉTHODOLOGIE EN 3 ÉTAPES
          </h2>
          <div className="space-y-8">
            <div className="bg-card rounded-xl shadow-card p-8 flex items-start gap-6">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-2xl font-black text-primary-foreground">1</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-card-foreground mb-3">
                  Diagnostic Complet et Gratuit
                </h3>
                <p className="text-muted-foreground">
                  Identification des espèces présentes, repérage des zones de passage et des nids,
                  évaluation du niveau d'infestation. Nous établissons un plan d'action sur-mesure.
                </p>
              </div>
            </div>

            <div className="bg-card rounded-xl shadow-card p-8 flex items-start gap-6">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-2xl font-black text-primary-foreground">2</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-card-foreground mb-3">
                  Piégeage et Traitement Sécurisé
                </h3>
                <p className="text-muted-foreground">
                  Pose de postes d'appâtage sécurisés (sans danger pour enfants et animaux domestiques),
                  pièges mécaniques, et rodenticides professionnels certifiés. Suivi hebdomadaire.
                </p>
              </div>
            </div>

            <div className="bg-card rounded-xl shadow-card p-8 flex items-start gap-6">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-2xl font-black text-primary-foreground">3</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-card-foreground mb-3">
                  Rebouchage des Accès et Prévention
                </h3>
                <p className="text-muted-foreground">
                  Colmatage professionnel des trous et fissures, pose de grilles anti-intrusion,
                  conseils personnalisés pour éviter toute réinfestation. Garantie de résultat.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Rongeurs Traités */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl font-black text-center text-foreground mb-12">
            RONGEURS TRAITÉS
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-card rounded-xl shadow-card p-6 border-l-4 border-primary">
              <h3 className="text-xl font-bold text-card-foreground mb-2">🐭 Souris</h3>
              <p className="text-muted-foreground">
                Petit rongeur nocturne, très prolifique. Se faufile par des trous de 6mm.
              </p>
            </div>
            <div className="bg-card rounded-xl shadow-card p-6 border-l-4 border-primary">
              <h3 className="text-xl font-bold text-card-foreground mb-2">🐀 Rats</h3>
              <p className="text-muted-foreground">
                Rat noir (greniers) et rat brun/surmulot (égouts, caves). Très destructeur.
              </p>
            </div>
            <div className="bg-card rounded-xl shadow-card p-6 border-l-4 border-primary">
              <h3 className="text-xl font-bold text-card-foreground mb-2">🐹 Mulots</h3>
              <p className="text-muted-foreground">
                Rongeur des champs, envahit les habitations à l'automne. Creuse des galeries.
              </p>
            </div>
            <div className="bg-card rounded-xl shadow-card p-6 border-l-4 border-primary">
              <h3 className="text-xl font-bold text-card-foreground mb-2">🦫 Surmulots</h3>
              <p className="text-muted-foreground">
                Le plus gros rat urbain. Vit en colonies dans les égouts. Très agressif.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Garanties */}
      <section className="py-20 px-4 bg-gray-section">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl font-black text-center text-foreground mb-12">
            NOS GARANTIES
          </h2>
          <div className="space-y-4">
            {[
              "Sécurité totale pour vos enfants et animaux domestiques",
              "Produits certifiés Biocides et conformes aux normes européennes",
              "Discrétion absolue - Véhicules banalisés",
              "Intervention rapide sous 24h en Île-de-France",
              "Garantie de résultat avec contrat de suivi",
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
            BESOIN D'UNE DÉRATISATION URGENTE ?
          </h2>
          <a href={phoneLink} className="inline-block">
            <div className="text-5xl md:text-7xl font-black text-primary-foreground hover:scale-105 transition-transform duration-300 cursor-pointer mb-6">
              {phoneNumber}
            </div>
          </a>
          <p className="text-xl text-primary-foreground/90 font-medium">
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
