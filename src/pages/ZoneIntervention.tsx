import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingCallButton from "@/components/FloatingCallButton";
import InterventionZones from "@/components/InterventionZones";

const ZoneIntervention = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="py-12 px-4 bg-primary/10">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-4xl md:text-5xl font-black text-foreground mb-4">
            ZONE D'INTERVENTION
          </h1>
          <p className="text-xl text-muted-foreground">
            Nous intervenons dans toute l'Île-de-France et l'Oise
          </p>
        </div>
      </section>

      <InterventionZones />

      <Footer />
      <FloatingCallButton />
    </div>
  );
};

export default ZoneIntervention;
