import { useParams, Navigate } from "react-router-dom";
import { Phone, CheckCircle, Shield, Clock, Star, MousePointer, Bug, SprayCan, Bird } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingCallButton from "@/components/FloatingCallButton";
import GoogleMap from "@/components/GoogleMap";
import CityStructuredData from "@/components/city/CityStructuredData";
import CityBreadcrumb from "@/components/city/CityBreadcrumb";
import CityCallbackForm from "@/components/city/CityCallbackForm";
import CityNearbyCities from "@/components/city/CityNearbyCities";
import { getCityBySlug, getServiceLabel } from "@/data/cities-data";

const CityPage = () => {
  const { citySlug } = useParams<{ deptSlug: string; citySlug: string }>();
  const city = citySlug ? getCityBySlug(citySlug) : undefined;

  if (!city) return <Navigate to="/zone-intervention" replace />;

  const phoneLink = "tel:0782296754";
  const s = city.contentSections;

  return (
    <div className="min-h-screen bg-background">
      <CityStructuredData city={city} />
      <Header />
      <CityBreadcrumb city={city} />

      {/* HERO */}
      <section className="py-12 md:py-16 px-4 bg-primary/10">
        <div className="container mx-auto max-w-5xl text-center">
          <h1 className="text-3xl md:text-5xl font-black text-foreground mb-4 leading-tight">
            {getServiceLabel(city.primaryService).toUpperCase()} À {city.name.toUpperCase()} ({city.departmentCode}) — INTERVENTION RAPIDE 24H/24
          </h1>
          <p className="text-lg text-muted-foreground mb-6 max-w-3xl mx-auto">{s.heroSubtitle}</p>
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {["24h/24", "Devis Gratuit", "+30 ans", "Agrée HACCP", "5★ Google"].map(badge => (
              <span key={badge} className="flex items-center gap-1 text-sm font-semibold text-foreground">
                <CheckCircle className="w-4 h-4 text-primary" /> {badge}
              </span>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={phoneLink}>
              <Button variant="cta" size="lg" className="gap-2 w-full sm:w-auto">
                <Phone className="w-5 h-5" /> APPELER MAINTENANT
              </Button>
            </a>
            <a href="#formulaire">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">DEVIS GRATUIT</Button>
            </a>
          </div>
        </div>
      </section>

      {/* WHY PROFESSIONAL */}
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            Pourquoi faire appel à un dératiseur professionnel à {city.name} ?
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">{s.whyProfessional}</p>
          <h3 className="text-xl font-semibold text-foreground mb-3">Les nuisibles les plus fréquents à {city.name}</h3>
          <p className="text-muted-foreground leading-relaxed mb-6">{s.commonPests}</p>
          <h3 className="text-xl font-semibold text-foreground mb-3">Les risques sanitaires liés aux rongeurs à {city.name}</h3>
          <p className="text-muted-foreground leading-relaxed">{s.healthRisks}</p>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-12 px-4 bg-secondary">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8 text-center">
            Nos services de dératisation et désinsectisation à {city.name}
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { icon: MousePointer, title: `Dératisation à ${city.name}`, text: s.serviceDeratisation },
              { icon: Bug, title: `Désinsectisation à ${city.name}`, text: s.serviceDesinsectisation },
              { icon: SprayCan, title: `Désinfection à ${city.name}`, text: s.serviceDesinfection },
              { icon: Bird, title: `Dépigeonnisation à ${city.name}`, text: s.serviceDepigeonnisation },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="bg-card rounded-xl shadow-card p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-primary/10 rounded-lg"><Icon className="w-5 h-5 text-primary" /></div>
                  <h3 className="text-lg font-semibold text-foreground">{title}</h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STEPS */}
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8 text-center">
            Comment se déroule une intervention Hygiène 2000 à {city.name} ?
          </h2>
          <div className="space-y-6">
            {[
              { num: "1", title: "Diagnostic gratuit sur place", text: s.step1 },
              { num: "2", title: "Plan de traitement personnalisé", text: s.step2 },
              { num: "3", title: "Intervention et suivi", text: s.step3 },
            ].map(({ num, title, text }) => (
              <div key={num} className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold">{num}</div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Étape {num} — {title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LOCAL CONTEXT */}
      <section className="py-12 px-4 bg-secondary">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            {city.name} : contexte local et problématiques nuisibles
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">{s.localContext}</p>
          <p className="text-muted-foreground leading-relaxed">{s.localProblem}</p>
        </div>
      </section>

      {/* CLIENTS */}
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
            Particuliers et professionnels à {city.name} : nous intervenons partout
          </h2>
          <div className="space-y-6">
            <div><h3 className="text-lg font-semibold text-foreground mb-2">Restaurants et commerces à {city.name}</h3><p className="text-muted-foreground leading-relaxed">{s.clientRestaurants}</p></div>
            <div><h3 className="text-lg font-semibold text-foreground mb-2">Copropriétés et syndics à {city.name}</h3><p className="text-muted-foreground leading-relaxed">{s.clientCoproprietes}</p></div>
            <div><h3 className="text-lg font-semibold text-foreground mb-2">Particuliers à {city.name}</h3><p className="text-muted-foreground leading-relaxed">{s.clientParticuliers}</p></div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 px-4 bg-secondary">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
            FAQ — Dératisation et désinsectisation à {city.name}
          </h2>
          <Accordion type="single" collapsible className="space-y-2">
            {city.faqQuestions.map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="bg-card rounded-lg shadow-card px-4">
                <AccordionTrigger className="text-left font-semibold text-foreground">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* FORM */}
      <section id="formulaire" className="py-12 px-4">
        <div className="container mx-auto max-w-5xl">
          <CityCallbackForm city={city} />
        </div>
      </section>

      {/* TRUST */}
      <section className="py-12 px-4 bg-primary/10">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            Ils nous font confiance à {city.name} et dans le {city.departmentCode}
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">{s.trustSection}</p>
          <div className="flex flex-wrap justify-center gap-6">
            {[
              { icon: Shield, label: "Agrée HACCP" },
              { icon: Clock, label: "24h/24 7j/7" },
              { icon: Star, label: "5.0/5 Google" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2 text-foreground font-semibold">
                <Icon className="w-5 h-5 text-primary" /> {label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GOOGLE MAP */}
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-5xl">
          <GoogleMap className="w-full" />
        </div>
      </section>

      {/* NEARBY CITIES */}
      <CityNearbyCities city={city} />

      <Footer />
      <FloatingCallButton />
    </div>
  );
};

export default CityPage;
