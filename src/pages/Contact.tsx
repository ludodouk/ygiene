import { Phone, Mail, MapPin, Clock, User, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingCallButton from "@/components/FloatingCallButton";
import InterventionZones from "@/components/InterventionZones";
import { useState } from "react";

const Contact = () => {
  const phoneNumber = "07 82 29 67 54";
  const phoneLink = "tel:0782296754";
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    nuisible: "",
    message: "",
    clientType: "particulier" as "particulier" | "professionnel",
    profession: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation simple
    if (!formData.name || !formData.phone || !formData.nuisible) {
      toast({
        variant: "destructive",
        title: "Erreur",
        description: "Veuillez remplir tous les champs obligatoires.",
      });
      return;
    }

    if (formData.clientType === "professionnel" && !formData.profession) {
      toast({
        variant: "destructive",
        title: "Erreur",
        description: "Veuillez indiquer votre profession.",
      });
      return;
    }

    // Simuler l'envoi
    toast({
      title: "Message envoyé !",
      description: "Nous vous recontacterons dans les plus brefs délais.",
    });

    // Réinitialiser le formulaire
    setFormData({
      name: "",
      phone: "",
      email: "",
      nuisible: "",
      message: "",
      clientType: "particulier",
      profession: "",
    });
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="py-16 px-4 bg-gray-section">
        <div className="container mx-auto max-w-5xl text-center">
          <h1 className="text-5xl md:text-6xl font-black text-foreground mb-6 leading-tight">
            CONTACTEZ{" "}
            <span className="relative inline-block">
              <span className="relative z-10">HYGIÈNE 2000</span>
              <span className="absolute bottom-2 left-0 w-full h-4 bg-primary/30 -rotate-1"></span>
            </span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Une urgence ? Besoin d'un devis gratuit ? Nous sommes à votre écoute 7j/7.
            Réponse rapide garantie.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Formulaire */}
            <div>
              <h2 className="text-3xl font-black text-foreground mb-6">
                DEMANDER UN DEVIS GRATUIT
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-foreground mb-2">
                    Nom complet *
                  </label>
                  <Input
                    type="text"
                    placeholder="Votre nom"
                    value={formData.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-foreground mb-2">
                    Téléphone *
                  </label>
                  <Input
                    type="tel"
                    placeholder="06 12 34 56 78"
                    value={formData.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-foreground mb-2">
                    Email
                  </label>
                  <Input
                    type="email"
                    placeholder="votre@email.com"
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-foreground mb-2">
                    Type de nuisible *
                  </label>
                  <Select value={formData.nuisible} onValueChange={(value) => handleChange("nuisible", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionnez..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="rats">Rats / Souris</SelectItem>
                      <SelectItem value="cafards">Cafards / Blattes</SelectItem>
                      <SelectItem value="punaises">Punaises de lit</SelectItem>
                      <SelectItem value="puces">Puces</SelectItem>
                      <SelectItem value="fourmis">Fourmis</SelectItem>
                      <SelectItem value="frelons">Frelons / Guêpes</SelectItem>
                      <SelectItem value="autres">Autres nuisibles</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Client Type Toggle */}
                <div>
                  <label className="block text-sm font-bold text-foreground mb-2">
                    Vous êtes *
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => handleChange("clientType", "particulier")}
                      className={`p-3 rounded-lg border-2 flex items-center justify-center gap-2 transition-all ${
                        formData.clientType === "particulier"
                          ? "border-primary bg-primary/10 text-primary font-bold"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <User className="w-4 h-4" />
                      Particulier
                    </button>
                    <button
                      type="button"
                      onClick={() => handleChange("clientType", "professionnel")}
                      className={`p-3 rounded-lg border-2 flex items-center justify-center gap-2 transition-all ${
                        formData.clientType === "professionnel"
                          ? "border-primary bg-primary/10 text-primary font-bold"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <Briefcase className="w-4 h-4" />
                      Professionnel
                    </button>
                  </div>
                </div>

                {/* Profession field (only for professionals) */}
                {formData.clientType === "professionnel" && (
                  <div>
                    <label className="block text-sm font-bold text-foreground mb-2">
                      Votre profession *
                    </label>
                    <Input
                      type="text"
                      placeholder="Ex: Restaurant, Hôtel, Boulangerie, Syndic..."
                      value={formData.profession}
                      onChange={(e) => handleChange("profession", e.target.value)}
                      required
                    />
                  </div>
                )}

                <div>
                  <label className="block text-sm font-bold text-foreground mb-2">
                    Message
                  </label>
                  <Textarea
                    placeholder="Décrivez votre problème (localisation, depuis quand, etc.)"
                    rows={5}
                    value={formData.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                  />
                </div>

                <Button type="submit" variant="cta" size="lg" className="w-full">
                  ENVOYER MA DEMANDE
                </Button>

                <p className="text-sm text-muted-foreground text-center">
                  * Champs obligatoires
                </p>
              </form>
            </div>

            {/* Infos de Contact */}
            <div>
              <h2 className="text-3xl font-black text-foreground mb-6">
                APPELEZ-NOUS DIRECTEMENT
              </h2>

              {/* Téléphone */}
              <div className="bg-primary rounded-xl p-8 mb-6 text-center">
                <Phone className="w-12 h-12 text-primary-foreground mx-auto mb-4" />
                <a href={phoneLink} className="block">
                  <div className="text-4xl md:text-5xl font-black text-primary-foreground hover:scale-105 transition-transform duration-300 cursor-pointer">
                    {phoneNumber}
                  </div>
                </a>
                <p className="text-primary-foreground/90 mt-4 font-medium">
                  Cliquez pour appeler
                </p>
              </div>

              {/* Autres infos */}
              <div className="space-y-4">
                <div className="bg-card rounded-xl shadow-card p-6 flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-card-foreground mb-1">Zone d'intervention</h3>
                    <p className="text-muted-foreground">
                      Toute l'Île-de-France : Paris et petite couronne, grande couronne.
                      Déplacements rapides garantis.
                    </p>
                  </div>
                </div>

                <div className="bg-card rounded-xl shadow-card p-6 flex items-start gap-4">
                  <Clock className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-card-foreground mb-1">Horaires</h3>
                    <p className="text-muted-foreground">
                      Disponible 7 jours sur 7, intervention rapide sous 24h.
                      Pour les urgences, appelez-nous directement.
                    </p>
                  </div>
                </div>

                <div className="bg-card rounded-xl shadow-card p-6 flex items-start gap-4">
                  <Mail className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-card-foreground mb-1">Email</h3>
                    <p className="text-muted-foreground">
                      contact@hygiene2000.fr<br />
                      <span className="text-sm">(Réponse sous 24h ouvrées)</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Urgence */}
              <div className="mt-8 bg-destructive/10 rounded-xl p-6 border-l-4 border-destructive">
                <h3 className="text-xl font-bold text-foreground mb-3">
                  🚨 URGENCE ?
                </h3>
                <p className="text-muted-foreground mb-4">
                  Invasion massive, risque sanitaire immédiat, contrôle administratif prévu ?
                </p>
                <a href={phoneLink}>
                  <Button variant="destructive" size="lg" className="w-full">
                    <Phone className="w-5 h-5" />
                    INTERVENTION D'URGENCE
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Zone d'Intervention Interactive */}
      <InterventionZones />

      <Footer />
      <FloatingCallButton />
    </div>
  );
};

export default Contact;
