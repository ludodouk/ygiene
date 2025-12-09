import { Phone, CheckCircle, Building2, FileText, Shield, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingCallButton from "@/components/FloatingCallButton";
import SEOHead from "@/components/SEOHead";

const Professionnels = () => {
  const phoneNumber = "07 82 29 67 54";
  const phoneLink = "tel:0782296754";

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Contrats Dératisation Désinsectisation Professionnels HACCP",
    "description": "Contrats annuels de dératisation et désinsectisation pour professionnels en Île-de-France. Conformité HACCP, traçabilité complète, interventions curatives illimitées. Restaurants, hôtels, syndics, commerces alimentaires.",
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
    "serviceType": "Contrat Anti-Nuisibles Professionnel",
    "areaServed": ["Paris", "Hauts-de-Seine", "Seine-Saint-Denis", "Val-de-Marne", "Val-d'Oise", "Yvelines", "Essonne", "Seine-et-Marne", "Oise"],
    "audience": {
      "@type": "BusinessAudience",
      "audienceType": "Restaurants, Hôtels, Syndics, Commerces alimentaires"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Contrats professionnels",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Contrat annuel restauration HACCP"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Contrat anti-nuisibles hôtellerie"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Contrat syndic copropriété"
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
        "name": "Pourquoi un contrat annuel de dératisation est-il obligatoire pour les restaurants ?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Le Plan de Maîtrise Sanitaire (PMS) exige un contrat de dératisation-désinsectisation pour tout établissement de restauration. C'est une obligation légale pour la conformité HACCP. Sans ce contrat, vous risquez une fermeture administrative lors d'un contrôle des services d'hygiène."
        }
      },
      {
        "@type": "Question",
        "name": "Que comprend un contrat professionnel anti-nuisibles ?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Un contrat Hygiène 2000 comprend : passages préventifs planifiés (mensuels à trimestriels), interventions curatives illimitées sous 24h, cahier sanitaire et traçabilité HACCP, pose et entretien du matériel, formation du personnel, et assistance téléphonique 7j/7."
        }
      },
      {
        "@type": "Question",
        "name": "Combien coûte un contrat annuel de dératisation pour un restaurant ?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Le tarif d'un contrat annuel dépend de la surface, du type d'activité et de la fréquence des passages. Hygiène 2000 propose un audit gratuit et un devis sur-mesure sous 48h. Nos contrats sont adaptés à chaque établissement."
        }
      }
    ]
  };

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="Contrats Dératisation Désinsectisation Professionnels HACCP Île-de-France"
        description="Contrats annuels anti-nuisibles pour professionnels en Île-de-France. Conformité HACCP garantie, traçabilité complète. Restaurants, hôtels, syndics, commerces. ☎ 07 82 29 67 54 - Audit gratuit"
        keywords="contrat dératisation professionnel, contrat HACCP, dératisation restaurant, désinsectisation hôtel, contrat anti-nuisibles, 3D professionnel, lutte anti-nuisibles entreprise, contrat syndic copropriété, conformité HACCP Paris, dératisation professionnelle Île-de-France"
        canonicalUrl="https://hygiene2000.fr/professionnels"
        structuredData={structuredData}
      />
      
      {/* FAQ Structured Data */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }} />

      <Header />

      {/* Hero Section */}
      <section className="py-16 px-4 bg-gray-section">
        <div className="container mx-auto max-w-5xl text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-foreground mb-6 leading-tight px-2">
            CONTRATS PROFESSIONNELS{" "}
            <span className="relative inline-block">
              <span className="relative z-10">HACCP</span>
              <span className="absolute bottom-2 left-0 w-full h-4 bg-primary/30 -rotate-1"></span>
            </span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-8 max-w-3xl mx-auto px-2">
            <strong>Protégez votre établissement</strong> avec nos contrats annuels de <strong>dératisation et désinsectisation</strong>.
            <strong> Conformité HACCP garantie</strong>, traçabilité complète et tranquillité d'esprit pour votre activité.
          </p>
          <a href={phoneLink}>
            <Button variant="cta" size="xl">
              <Phone className="w-6 h-6" />
              AUDIT PRO GRATUIT
            </Button>
          </a>
        </div>
      </section>

      {/* Pourquoi un Contrat Pro */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-center text-foreground mb-12 px-2">
            POURQUOI UN CONTRAT ANNUEL ANTI-NUISIBLES EST INDISPENSABLE ?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <article className="bg-card rounded-xl shadow-card p-8 border-t-4 border-destructive">
              <div className="w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mb-6">
                <Shield className="w-8 h-8 text-destructive" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-card-foreground mb-4">
                Évitez la Fermeture Administrative
              </h3>
              <p className="text-muted-foreground">
                La présence de nuisibles peut entraîner une <strong>fermeture immédiate</strong> par les services d'hygiène
                lors d'un contrôle. Notre contrat vous protège et garantit votre <strong>conformité réglementaire</strong>.
              </p>
            </article>

            <article className="bg-card rounded-xl shadow-card p-8 border-t-4 border-primary">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <FileText className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-card-foreground mb-4">
                Conformité HACCP Obligatoire
              </h3>
              <p className="text-muted-foreground">
                Le <strong>Plan de Maîtrise Sanitaire (PMS)</strong> exige un contrat de dératisation-désinsectisation.
                Nous fournissons tous les documents requis : <strong>cahier sanitaire, fiches de traçabilité</strong>.
              </p>
            </article>

            <article className="bg-card rounded-xl shadow-card p-8 border-t-4 border-primary">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <TrendingUp className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-card-foreground mb-4">
                Protégez Votre Réputation
              </h3>
              <p className="text-muted-foreground">
                Un client qui voit un cafard ou une souris <strong>ne reviendra jamais</strong>. Les avis négatifs
                se propagent en ligne. La <strong>prévention anti-nuisibles</strong> est votre meilleur investissement.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Secteurs d'Activité */}
      <section className="py-20 px-4 bg-gray-section">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-center text-foreground mb-12 px-2">
            SECTEURS D'ACTIVITÉ : CONTRATS SUR-MESURE
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <article className="bg-card rounded-xl shadow-card p-8 border-l-4 border-primary">
              <h3 className="text-xl md:text-2xl font-bold text-card-foreground mb-4">🍽️ Contrat Restauration HACCP</h3>
              <p className="text-muted-foreground mb-4">
                <strong>Restaurants, brasseries, traiteurs, food trucks</strong>. La restauration est le secteur
                le plus exposé et le plus contrôlé. Un contrat annuel anti-nuisibles est obligatoire.
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  Passages préventifs mensuels ou trimestriels
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  Postes d'appâtage sécurisés en cuisine et réserves
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  <strong>Cahier de traçabilité HACCP</strong> fourni
                </li>
              </ul>
            </article>

            <article className="bg-card rounded-xl shadow-card p-8 border-l-4 border-primary">
              <h3 className="text-xl md:text-2xl font-bold text-card-foreground mb-4">🏨 Contrat Hôtellerie Anti-Punaises</h3>
              <p className="text-muted-foreground mb-4">
                <strong>Hôtels, résidences, chambres d'hôtes</strong>. Les punaises de lit sont la hantise
                du secteur. Nous assurons une surveillance permanente et une intervention rapide.
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  Inspection régulière des chambres
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  <strong>Intervention d'urgence</strong> sous 24h
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  Discrétion absolue pour préserver votre image
                </li>
              </ul>
            </article>

            <article className="bg-card rounded-xl shadow-card p-8 border-l-4 border-primary">
              <h3 className="text-xl md:text-2xl font-bold text-card-foreground mb-4">🏢 Contrat Syndics & Copropriétés</h3>
              <p className="text-muted-foreground mb-4">
                <strong>Immeubles résidentiels, bureaux, locaux commerciaux</strong>. Les parties communes
                (caves, vide-ordures, locaux poubelles) nécessitent un entretien anti-nuisibles régulier.
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  Traitement préventif des parties communes
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  <strong>Rapports détaillés</strong> pour l'AG de copropriété
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  Intervention curative sur demande (appartements)
                </li>
              </ul>
            </article>

            <article className="bg-card rounded-xl shadow-card p-8 border-l-4 border-primary">
              <h3 className="text-xl md:text-2xl font-bold text-card-foreground mb-4">🥖 Contrat Commerces Alimentaires</h3>
              <p className="text-muted-foreground mb-4">
                <strong>Boulangeries, pâtisseries, épiceries, supérettes</strong>. Le stockage de denrées
                alimentaires attire les nuisibles. La prévention est cruciale pour votre activité.
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  Surveillance des réserves et zones de stockage
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  <strong>Traitement conforme</strong> aux normes alimentaires
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  Passages nocturnes possibles (sans gêne)
                </li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* Contenu du Contrat */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-center text-foreground mb-12 px-2">
            CE QUE COMPREND VOTRE CONTRAT ANTI-NUISIBLES
          </h2>
          <div className="bg-card rounded-xl shadow-hover p-6 md:p-10 border-l-8 border-primary">
            <div className="space-y-6">
              <article className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-card-foreground mb-2">
                    Passages Préventifs Planifiés
                  </h3>
                  <p className="text-muted-foreground">
                    Selon la taille et le type d'établissement : <strong>passages mensuels, bimestriels ou trimestriels</strong>.
                    Inspection complète, rechargement des postes d'appâtage, et traitements si nécessaire.
                  </p>
                </div>
              </article>

              <article className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-card-foreground mb-2">
                    Interventions Curatives Illimitées
                  </h3>
                  <p className="text-muted-foreground">
                    En cas d'infestation, <strong>intervention sous 24h sans surcoût</strong>. Traitement radical jusqu'à
                    l'éradication complète des nuisibles.
                  </p>
                </div>
              </article>

              <article className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-card-foreground mb-2">
                    Cahier Sanitaire et Traçabilité HACCP
                  </h3>
                  <p className="text-muted-foreground">
                    À chaque passage : <strong>fiche d'intervention signée</strong>, plan de localisation des postes d'appâtage,
                    registre de traçabilité. Tous les documents requis pour vos contrôles sanitaires.
                  </p>
                </div>
              </article>

              <article className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-card-foreground mb-2">
                    Matériel et Produits Professionnels Inclus
                  </h3>
                  <p className="text-muted-foreground">
                    Pose et entretien des postes d'appâtage sécurisés, <strong>produits biocides certifiés</strong>,
                    pièges mécaniques si nécessaires. Tout le matériel professionnel est inclus.
                  </p>
                </div>
              </article>

              <article className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-card-foreground mb-2">
                    Formation et Sensibilisation de Votre Personnel
                  </h3>
                  <p className="text-muted-foreground">
                    <strong>Formation de vos équipes</strong> aux bonnes pratiques d'hygiène, conseils personnalisés,
                    recommandations pour limiter les risques d'infestation.
                  </p>
                </div>
              </article>

              <article className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-card-foreground mb-2">
                    Garantie et Assistance Téléphonique 7j/7
                  </h3>
                  <p className="text-muted-foreground">
                    Une question ? Un doute ? <strong>Appelez-nous à tout moment</strong>. Nous intervenons rapidement
                    en cas d'urgence, même le week-end.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* Tarifs */}
      <section className="py-20 px-4 bg-gray-section">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-foreground mb-8 px-2">
            TARIFS CONTRATS ANNUELS ANTI-NUISIBLES
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 px-2">
            Nos tarifs sont établis <strong>sur-mesure</strong> en fonction de la surface, du type d'activité,
            et de la fréquence des passages souhaitée. <strong>Audit gratuit et devis personnalisé</strong>.
          </p>
          
          <a href={phoneLink}>
            <Button variant="cta" size="xl">
              <Phone className="w-6 h-6" />
              DEMANDER UN AUDIT GRATUIT
            </Button>
          </a>
        </div>
      </section>

      {/* Témoignages */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-center text-foreground mb-12 px-2">
            ILS NOUS FONT CONFIANCE DEPUIS DES ANNÉES
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <article className="bg-card rounded-xl shadow-card p-8">
              <p className="text-muted-foreground italic mb-4">
                "Hygiène 2000 assure notre <strong>contrat annuel HACCP depuis 5 ans</strong>. Passages réguliers,
                réactivité parfaite en cas de problème, et surtout tous les documents de traçabilité
                à jour pour nos contrôles sanitaires. Je recommande vivement !"
              </p>
              <p className="text-card-foreground font-bold">
                - Restaurant Le Gourmet, Paris 15e
              </p>
            </article>

            <article className="bg-card rounded-xl shadow-card p-8">
              <p className="text-muted-foreground italic mb-4">
                "En tant que syndic, je gère <strong>12 immeubles avec Hygiène 2000</strong>. Travail sérieux,
                rapports détaillés pour les AG, interventions rapides quand un locataire signale
                un problème. Prix corrects et service irréprochable."
              </p>
              <p className="text-card-foreground font-bold">
                - Syndic Immobilière du Val, Créteil
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-16 px-4 bg-primary">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-primary-foreground mb-6 px-2">
            METTEZ VOTRE ÉTABLISSEMENT EN CONFORMITÉ HACCP
          </h2>
          <a href={phoneLink} className="inline-block">
            <div className="text-4xl sm:text-5xl md:text-7xl font-black text-primary-foreground hover:scale-105 transition-transform duration-300 cursor-pointer mb-6">
              {phoneNumber}
            </div>
          </a>
          <p className="text-lg md:text-xl text-primary-foreground/90 font-medium">
            Audit gratuit et devis sur-mesure sous 48h
          </p>
        </div>
      </section>

      <Footer />
      <FloatingCallButton />
    </div>
  );
};

export default Professionnels;
