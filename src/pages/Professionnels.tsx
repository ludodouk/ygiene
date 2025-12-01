import { Phone, CheckCircle, Building2, FileText, Shield, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingCallButton from "@/components/FloatingCallButton";

const Professionnels = () => {
  const phoneNumber = "07 82 29 67 54";
  const phoneLink = "tel:0782296754";

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="py-16 px-4 bg-gray-section">
        <div className="container mx-auto max-w-5xl text-center">
          <h1 className="text-5xl md:text-6xl font-black text-foreground mb-6 leading-tight">
            CONTRATS PROFESSIONNELS{" "}
            <span className="relative inline-block">
              <span className="relative z-10">HACCP</span>
              <span className="absolute bottom-2 left-0 w-full h-4 bg-primary/30 -rotate-1"></span>
            </span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Protégez votre établissement avec nos contrats annuels de lutte anti-nuisibles.
            Conformité HACCP garantie, traçabilité complète et tranquillité d'esprit.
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
          <h2 className="text-4xl font-black text-center text-foreground mb-12">
            POURQUOI UN CONTRAT ANNUEL ?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-card rounded-xl shadow-card p-8 border-t-4 border-destructive">
              <div className="w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mb-6">
                <Shield className="w-8 h-8 text-destructive" />
              </div>
              <h3 className="text-2xl font-bold text-card-foreground mb-4">
                Évitez la Fermeture Administrative
              </h3>
              <p className="text-muted-foreground">
                La présence de nuisibles peut entraîner une fermeture immédiate par les services d'hygiène
                lors d'un contrôle. Notre contrat vous protège et vous met en conformité.
              </p>
            </div>

            <div className="bg-card rounded-xl shadow-card p-8 border-t-4 border-primary">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <FileText className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-card-foreground mb-4">
                Conformité HACCP Obligatoire
              </h3>
              <p className="text-muted-foreground">
                Le plan de maîtrise sanitaire (PMS) exige un contrat de dératisation-désinsectisation.
                Nous fournissons tous les documents requis : cahier sanitaire, fiches de traçabilité.
              </p>
            </div>

            <div className="bg-card rounded-xl shadow-card p-8 border-t-4 border-primary">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <TrendingUp className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-card-foreground mb-4">
                Protégez Votre Réputation
              </h3>
              <p className="text-muted-foreground">
                Un client qui voit un cafard ou une souris ne reviendra jamais. Les avis négatifs
                se propagent en ligne. La prévention est votre meilleur investissement.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Secteurs d'Activité */}
      <section className="py-20 px-4 bg-gray-section">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl font-black text-center text-foreground mb-12">
            SECTEURS D'ACTIVITÉ
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-card rounded-xl shadow-card p-8 border-l-4 border-primary">
              <h3 className="text-2xl font-bold text-card-foreground mb-4">🍽️ Restauration</h3>
              <p className="text-muted-foreground mb-4">
                Restaurants, brasseries, traiteurs, food trucks. La restauration est le secteur
                le plus exposé et le plus contrôlé. Un contrat annuel est indispensable.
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
                  Cahier de traçabilité HACCP fourni
                </li>
              </ul>
            </div>

            <div className="bg-card rounded-xl shadow-card p-8 border-l-4 border-primary">
              <h3 className="text-2xl font-bold text-card-foreground mb-4">🏨 Hôtellerie</h3>
              <p className="text-muted-foreground mb-4">
                Hôtels, résidences, chambres d'hôtes. Les punaises de lit sont la hantise
                du secteur. Nous assurons une surveillance permanente et une intervention rapide.
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  Inspection régulière des chambres
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  Intervention d'urgence en cas de détection
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  Discrétion absolue pour préserver votre image
                </li>
              </ul>
            </div>

            <div className="bg-card rounded-xl shadow-card p-8 border-l-4 border-primary">
              <h3 className="text-2xl font-bold text-card-foreground mb-4">🏢 Syndics & Copropriétés</h3>
              <p className="text-muted-foreground mb-4">
                Immeubles résidentiels, bureaux, locaux commerciaux. Les parties communes
                (caves, vide-ordures, locaux poubelles) nécessitent un entretien régulier.
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  Traitement préventif des parties communes
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  Rapports détaillés pour l'AG de copropriété
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  Intervention curative sur demande (appartements)
                </li>
              </ul>
            </div>

            <div className="bg-card rounded-xl shadow-card p-8 border-l-4 border-primary">
              <h3 className="text-2xl font-bold text-card-foreground mb-4">🥖 Boulangeries & Commerces Alimentaires</h3>
              <p className="text-muted-foreground mb-4">
                Boulangeries, pâtisseries, épiceries, supérettes. Le stockage de denrées
                alimentaires attire les nuisibles. La prévention est cruciale.
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  Surveillance des réserves et zones de stockage
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  Traitement conforme aux normes alimentaires
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  Passages nocturnes possibles (sans gêne)
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contenu du Contrat */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-4xl font-black text-center text-foreground mb-12">
            CE QUE COMPREND VOTRE CONTRAT
          </h2>
          <div className="bg-card rounded-xl shadow-hover p-10 border-l-8 border-primary">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold text-card-foreground mb-2">
                    Passages Préventifs Planifiés
                  </h3>
                  <p className="text-muted-foreground">
                    Selon la taille et le type d'établissement : passages mensuels, bimestriels ou trimestriels.
                    Inspection complète, rechargement des postes d'appâtage, et traitements si nécessaire.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold text-card-foreground mb-2">
                    Interventions Curatives Illimitées
                  </h3>
                  <p className="text-muted-foreground">
                    En cas d'infestation, intervention sous 24h sans surcoût. Traitement radical jusqu'à
                    l'éradication complète.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold text-card-foreground mb-2">
                    Cahier Sanitaire et Traçabilité HACCP
                  </h3>
                  <p className="text-muted-foreground">
                    À chaque passage : fiche d'intervention signée, plan de localisation des postes d'appâtage,
                    registre de traçabilité. Tous les documents requis pour vos contrôles.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold text-card-foreground mb-2">
                    Matériel et Produits Inclus
                  </h3>
                  <p className="text-muted-foreground">
                    Pose et entretien des postes d'appâtage sécurisés, produits biocides certifiés,
                    pièges mécaniques si nécessaires. Tout le matériel reste notre propriété.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold text-card-foreground mb-2">
                    Conseils et Sensibilisation de Votre Personnel
                  </h3>
                  <p className="text-muted-foreground">
                    Formation de vos équipes aux bonnes pratiques d'hygiène, conseils personnalisés,
                    recommandations pour limiter les risques d'infestation.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold text-card-foreground mb-2">
                    Garantie et Assistance Téléphonique 7j/7
                  </h3>
                  <p className="text-muted-foreground">
                    Une question ? Un doute ? Appelez-nous à tout moment. Nous intervenons rapidement
                    en cas d'urgence, même le week-end.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tarifs */}
      <section className="py-20 px-4 bg-gray-section">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-black text-foreground mb-8">
            TARIFS CONTRATS ANNUELS
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Nos tarifs sont établis sur-mesure en fonction de la surface, du type d'activité,
            et de la fréquence des passages souhaitée.
          </p>
          <div className="bg-primary/10 rounded-xl p-8 mb-8">
            <p className="text-2xl font-bold text-foreground mb-4">
              À partir de 150€ HT / mois
            </p>
            <p className="text-muted-foreground">
              Pour un petit établissement avec passages trimestriels.
              Devis personnalisé gratuit après audit de votre site.
            </p>
          </div>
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
          <h2 className="text-4xl font-black text-center text-foreground mb-12">
            ILS NOUS FONT CONFIANCE
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-card rounded-xl shadow-card p-8">
              <p className="text-muted-foreground italic mb-4">
                "Hygiène 2000 assure notre contrat annuel depuis 5 ans. Passages réguliers,
                réactivité parfaite en cas de problème, et surtout tous les documents HACCP
                à jour pour nos contrôles. Je recommande !"
              </p>
              <p className="text-card-foreground font-bold">
                - Restaurant Le Gourmet, Paris 15e
              </p>
            </div>

            <div className="bg-card rounded-xl shadow-card p-8">
              <p className="text-muted-foreground italic mb-4">
                "En tant que syndic, je gère 12 immeubles avec Hygiène 2000. Travail sérieux,
                rapports détaillés pour les AG, interventions rapides quand un locataire signale
                un problème. Prix corrects."
              </p>
              <p className="text-card-foreground font-bold">
                - Syndic Immobilière du Val, Créteil
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-16 px-4 bg-primary">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-black text-primary-foreground mb-6">
            METTEZ VOTRE ÉTABLISSEMENT EN CONFORMITÉ
          </h2>
          <a href={phoneLink} className="inline-block">
            <div className="text-5xl md:text-7xl font-black text-primary-foreground hover:scale-105 transition-transform duration-300 cursor-pointer mb-6">
              {phoneNumber}
            </div>
          </a>
          <p className="text-xl text-primary-foreground/90 font-medium">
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
