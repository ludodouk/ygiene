import { Phone, CheckCircle, Shield, Target, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingCallButton from "@/components/FloatingCallButton";
import SEOHead from "@/components/SEOHead";

const Deratisation = () => {
  const phoneNumber = "07 82 29 67 54";
  const phoneLink = "tel:0782296754";

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Dératisation Professionnelle Île-de-France",
    "description": "Service de dératisation professionnel en Île-de-France et Oise. Élimination complète des rats, souris, mulots et surmulots. Intervention rapide 7j/7, méthodes certifiées et sécurisées.",
    "provider": {
      "@type": "LocalBusiness",
      "name": "Hygiène 2000",
      "telephone": "+33782296754",
      "email": "hygiène2000jl2n@gmail.com",
      "areaServed": {
        "@type": "AdministrativeArea",
        "name": "Île-de-France, Oise"
      },
      "priceRange": "€€",
      "image": "https://lovable.dev/opengraph-image-p98pqg.png"
    },
    "serviceType": "Dératisation",
    "areaServed": ["Paris", "Hauts-de-Seine", "Seine-Saint-Denis", "Val-de-Marne", "Val-d'Oise", "Yvelines", "Essonne", "Seine-et-Marne", "Oise"],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Services de dératisation",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Dératisation rats et souris"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Dératisation mulots"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Dératisation surmulots"
          }
        }
      ]
    }
  };

  const faqStructuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Combien coûte une dératisation en Île-de-France ?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Le prix d'une dératisation varie selon la surface à traiter et le niveau d'infestation. Hygiène 2000 propose des devis gratuits et personnalisés. Comptez en moyenne entre 100€ et 300€ pour un appartement, plus pour les maisons ou locaux professionnels."
        }
      },
      {
        "@type": "Question",
        "name": "Les produits de dératisation sont-ils dangereux pour les enfants et animaux ?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Hygiène 2000 utilise des postes d'appâtage sécurisés qui empêchent l'accès aux enfants et animaux domestiques. Tous nos produits sont certifiés Biocides et conformes aux normes européennes. La sécurité de votre famille est notre priorité."
        }
      },
      {
        "@type": "Question",
        "name": "Combien de temps dure une intervention de dératisation ?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "La pose initiale des dispositifs prend environ 1 à 2 heures selon la surface. L'éradication complète nécessite généralement 2 à 4 semaines avec un suivi hebdomadaire pour recharger les postes d'appâtage et vérifier l'évolution."
        }
      }
    ]
  };

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="Dératisation Professionnelle Île-de-France - Rats, Souris, Mulots"
        description="Expert en dératisation en Île-de-France et Oise. Élimination rats, souris, mulots, surmulots. Intervention rapide 24h, devis gratuit. Méthodes sécurisées pour enfants et animaux. ☎ 07 82 29 67 54"
        keywords="dératisation, dératisation Paris, dératisation Île-de-France, élimination rats, élimination souris, dératiseur professionnel, traitement rongeurs, dératisation urgente, extermination rats, dératisation 77, dératisation 78, dératisation 91, dératisation 92, dératisation 93, dératisation 94, dératisation 95"
        canonicalUrl="https://hygiene2000.fr/services/deratisation"
        structuredData={structuredData}
      />
      
      {/* FAQ Structured Data */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }} />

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
            <strong>Expert dératiseur depuis plus de 30 ans</strong>, Hygiène 2000 élimine efficacement tous les rongeurs : 
            <strong> rats, souris, mulots et surmulots</strong>. Intervention rapide sous 24h avec méthodes certifiées 
            et sécurisées pour vos enfants et animaux domestiques.
          </p>
          <a href={phoneLink} className="inline-block w-full sm:w-auto px-4">
            <Button variant="cta" size="lg" className="w-full sm:w-auto text-sm sm:text-base">
              <Phone className="w-5 h-5" />
              <span className="hidden sm:inline">OBTENIR UN DEVIS DÉRATISATION GRATUIT</span>
              <span className="sm:hidden">DEVIS GRATUIT</span>
            </Button>
          </a>
        </div>
      </section>

      {/* Pourquoi Section */}
      <section className="py-12 md:py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-black text-center text-foreground mb-8 md:mb-12 px-2">
            POURQUOI FAIRE APPEL À UN DÉRATISEUR PROFESSIONNEL ?
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            <article className="bg-card rounded-xl shadow-card p-5 sm:p-6 md:p-8 border-t-4 border-destructive">
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-destructive/10 rounded-full flex items-center justify-center mb-4 md:mb-6">
                <Shield className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-destructive" />
              </div>
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-card-foreground mb-3 md:mb-4">Risques Sanitaires Graves</h3>
              <p className="text-sm sm:text-base text-muted-foreground">
                Les rongeurs transmettent des <strong>maladies dangereuses</strong> : leptospirose, salmonellose, hantavirus.
                Leurs déjections contaminent les aliments et les surfaces de votre habitation.
              </p>
            </article>

            <article className="bg-card rounded-xl shadow-card p-5 sm:p-6 md:p-8 border-t-4 border-destructive">
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-destructive/10 rounded-full flex items-center justify-center mb-4 md:mb-6">
                <Zap className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-destructive" />
              </div>
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-card-foreground mb-3 md:mb-4">Dégâts Matériels Importants</h3>
              <p className="text-sm sm:text-base text-muted-foreground">
                <strong>Câbles électriques rongés</strong> (risque d'incendie), isolation détruite,
                tuyauterie endommagée. Les dégâts causés par les rats peuvent être considérables et coûteux.
              </p>
            </article>

            <article className="bg-card rounded-xl shadow-card p-5 sm:p-6 md:p-8 border-t-4 border-destructive sm:col-span-2 lg:col-span-1">
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-destructive/10 rounded-full flex items-center justify-center mb-4 md:mb-6">
                <Target className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-destructive" />
              </div>
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-card-foreground mb-3 md:mb-4">Prolifération Très Rapide</h3>
              <p className="text-sm sm:text-base text-muted-foreground">
                Une femelle peut avoir <strong>jusqu'à 50 petits par an</strong>. Sans traitement professionnel,
                l'invasion devient incontrôlable en quelques semaines seulement.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Méthodologie */}
      <section className="py-12 md:py-20 px-4 bg-gray-section">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-black text-center text-foreground mb-8 md:mb-12 px-2">
            NOTRE MÉTHODOLOGIE DE DÉRATISATION EN 3 ÉTAPES
          </h2>
          <div className="space-y-4 sm:space-y-6 md:space-y-8">
            <article className="bg-card rounded-xl shadow-card p-5 sm:p-6 md:p-8 flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-lg sm:text-2xl font-black text-primary-foreground">1</span>
              </div>
              <div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-card-foreground mb-2 md:mb-3">
                  Diagnostic Complet et Devis Gratuit
                </h3>
                <p className="text-sm sm:text-base text-muted-foreground">
                  Notre dératiseur identifie les <strong>espèces de rongeurs présentes</strong> (rats, souris, mulots), 
                  repère les zones de passage et les nids, évalue le niveau d'infestation. 
                  Nous établissons un plan d'action sur-mesure avec un <strong>devis gratuit et sans engagement</strong>.
                </p>
              </div>
            </article>

            <article className="bg-card rounded-xl shadow-card p-5 sm:p-6 md:p-8 flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-lg sm:text-2xl font-black text-primary-foreground">2</span>
              </div>
              <div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-card-foreground mb-2 md:mb-3">
                  Piégeage et Traitement Sécurisé Anti-Rongeurs
                </h3>
                <p className="text-sm sm:text-base text-muted-foreground">
                  Pose de <strong>postes d'appâtage sécurisés</strong> (sans danger pour enfants et animaux domestiques),
                  pièges mécaniques, et rodenticides professionnels certifiés. Suivi hebdomadaire pour garantir l'efficacité du traitement.
                </p>
              </div>
            </article>

            <article className="bg-card rounded-xl shadow-card p-5 sm:p-6 md:p-8 flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-lg sm:text-2xl font-black text-primary-foreground">3</span>
              </div>
              <div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-card-foreground mb-2 md:mb-3">
                  Rebouchage des Accès et Prévention Long Terme
                </h3>
                <p className="text-sm sm:text-base text-muted-foreground">
                  <strong>Colmatage professionnel</strong> des trous et fissures, pose de grilles anti-intrusion, 
                  conseils personnalisés pour éviter toute réinfestation. Nous sécurisons durablement votre habitation.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Rongeurs Traités */}
      <section className="py-12 md:py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-black text-center text-foreground mb-8 md:mb-12 px-2">
            TOUS LES RONGEURS TRAITÉS PAR HYGIÈNE 2000
          </h2>
          <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
            <article className="bg-card rounded-xl shadow-card p-4 sm:p-5 md:p-6 border-l-4 border-primary">
              <h3 className="text-base sm:text-lg md:text-xl font-bold text-card-foreground mb-2">🐭 Élimination Souris</h3>
              <p className="text-sm sm:text-base text-muted-foreground">
                Petit rongeur nocturne extrêmement prolifique. Se faufile par des trous de seulement 6mm. 
                <strong>Traitement spécialisé souris</strong> avec appâts et pièges adaptés.
              </p>
            </article>
            <article className="bg-card rounded-xl shadow-card p-4 sm:p-5 md:p-6 border-l-4 border-primary">
              <h3 className="text-base sm:text-lg md:text-xl font-bold text-card-foreground mb-2">🐀 Élimination Rats</h3>
              <p className="text-sm sm:text-base text-muted-foreground">
                <strong>Rat noir</strong> (greniers, toitures) et <strong>rat brun</strong> (égouts, caves). 
                Très destructeur et porteur de maladies. Intervention de dératisation professionnelle recommandée.
              </p>
            </article>
            <article className="bg-card rounded-xl shadow-card p-4 sm:p-5 md:p-6 border-l-4 border-primary">
              <h3 className="text-base sm:text-lg md:text-xl font-bold text-card-foreground mb-2">🐹 Élimination Mulots</h3>
              <p className="text-sm sm:text-base text-muted-foreground">
                Rongeur des champs qui envahit les habitations à l'automne. Creuse des galeries dans les jardins.
                <strong>Traitement mulots</strong> intérieur et extérieur.
              </p>
            </article>
            <article className="bg-card rounded-xl shadow-card p-4 sm:p-5 md:p-6 border-l-4 border-primary">
              <h3 className="text-base sm:text-lg md:text-xl font-bold text-card-foreground mb-2">🦫 Élimination Surmulots</h3>
              <p className="text-sm sm:text-base text-muted-foreground">
                Le plus gros rat urbain (jusqu'à 500g). Vit en colonies dans les égouts et caves. Très agressif.
                <strong>Dératisation surmulot</strong> par professionnels équipés.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Garanties */}
      <section className="py-12 md:py-20 px-4 bg-gray-section">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-black text-center text-foreground mb-8 md:mb-12 px-2">
            NOS GARANTIES DÉRATISATION
          </h2>
          <div className="space-y-3 sm:space-y-4">
            {[
              "Sécurité totale pour vos enfants et animaux domestiques",
              "Produits certifiés Biocides et conformes aux normes européennes",
              "Discrétion absolue - Véhicules banalisés pour intervention discrète",
              "Intervention rapide sous 24h partout en Île-de-France et Oise",
              "Garantie de résultat avec contrat de suivi personnalisé"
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
            BESOIN D'UNE DÉRATISATION URGENTE EN ÎLE-DE-FRANCE ?
          </h2>
          <a href={phoneLink} className="inline-block">
            <div className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-black text-primary-foreground hover:scale-105 transition-transform duration-300 cursor-pointer mb-4 md:mb-6">
              {phoneNumber}
            </div>
          </a>
          <p className="text-base sm:text-lg md:text-xl text-primary-foreground/90 font-medium">
            Devis gratuit et intervention dératisation rapide 7j/7
          </p>
        </div>
      </section>

      <Footer />
      <FloatingCallButton />
    </div>
  );
};

export default Deratisation;
