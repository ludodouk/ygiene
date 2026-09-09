import { Phone, Mail, MapPin, Clock, User, Briefcase, Shield, Bot } from "lucide-react";
import GoogleMap from "@/components/GoogleMap";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingCallButton from "@/components/FloatingCallButton";
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Le nom doit contenir au moins 2 caractères").max(100, "Le nom est trop long"),
  phone: z.string().trim().min(10, "Numéro de téléphone invalide").max(20, "Numéro de téléphone trop long"),
  email: z.string().trim().email("Email invalide").max(255, "Email trop long").optional().or(z.literal("")),
  nuisible: z.string().min(1, "Veuillez sélectionner un type de nuisible"),
  message: z.string().max(2000, "Message trop long").optional(),
  clientType: z.enum(["particulier", "professionnel"]),
  profession: z.string().max(100, "Profession trop longue").optional(),
  city: z.string().max(100, "Ville trop longue").optional(),
  rgpdConsent: z.literal(true, { errorMap: () => ({ message: "Vous devez accepter la politique de confidentialité" }) }),
  notRobot: z.literal(true, { errorMap: () => ({ message: "Veuillez confirmer que vous n'êtes pas un robot" }) }),
});

type ContactFormData = z.infer<typeof contactSchema>;

const Contact = () => {
  const phoneNumber = "07 82 29 67 54";
  const phoneLink = "tel:0782296754";
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [honeypot, setHoneypot] = useState(""); // Champ invisible anti-bot
  const [mathChallenge, setMathChallenge] = useState({ a: 0, b: 0, answer: 0 });
  const [mathAnswer, setMathAnswer] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    nuisible: "",
    message: "",
    clientType: "particulier" as "particulier" | "professionnel",
    profession: "",
    city: "",
    rgpdConsent: false,
    notRobot: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const a = Math.floor(Math.random() * 10) + 1;
    const b = Math.floor(Math.random() * 10) + 1;
    setMathChallenge({ a, b, answer: a + b });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    // Protection honeypot anti-spam
    if (honeypot) {
      // Bot détecté, on simule un succès
      toast({
        title: "Demande envoyée !",
        description: "Nous vous recontacterons dans les plus brefs délais.",
      });
      return;
    }

    // Vérification mathématique anti-spam
    if (parseInt(mathAnswer) !== mathChallenge.answer) {
      setErrors({ mathAnswer: "Réponse incorrecte, veuillez vérifier le calcul." });
      toast({
        variant: "destructive",
        title: "Erreur",
        description: "La vérification anti-spam a échoué. Veuillez résoudre le calcul.",
      });
      return;
    }

    // Validation avec Zod
    const validation = contactSchema.safeParse(formData);
    
    if (!validation.success) {
      const fieldErrors: Record<string, string> = {};
      validation.error.errors.forEach((err) => {
        if (err.path[0]) {
          fieldErrors[err.path[0] as string] = err.message;
        }
      });
      setErrors(fieldErrors);
      toast({
        variant: "destructive",
        title: "Erreur de validation",
        description: "Veuillez corriger les erreurs du formulaire.",
      });
      return;
    }

    // Validation métier supplémentaire
    if (formData.clientType === "professionnel" && !formData.profession?.trim()) {
      setErrors({ profession: "Veuillez indiquer votre profession" });
      toast({
        variant: "destructive",
        title: "Erreur",
        description: "Veuillez indiquer votre profession.",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const { error } = await supabase.from("contact_requests").insert({
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        email: formData.email?.trim() || null,
        nuisible: formData.nuisible,
        message: formData.message?.trim() || null,
        client_type: formData.clientType,
        profession: formData.profession?.trim() || null,
        city: formData.city?.trim() || null,
        source: "contact",
      });

      if (error) {
        throw error;
      }

      toast({
        title: "Demande envoyée !",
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
        city: "",
        rgpdConsent: false,
        notRobot: false,
      });
      setMathAnswer("");
      const a = Math.floor(Math.random() * 10) + 1;
      const b = Math.floor(Math.random() * 10) + 1;
      setMathChallenge({ a, b, answer: a + b });
    } catch (error) {
      console.error("Erreur lors de l'envoi:", error);
      toast({
        variant: "destructive",
        title: "Erreur",
        description: "Une erreur est survenue. Veuillez réessayer ou nous appeler directement.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Effacer l'erreur du champ modifié
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="py-10 md:py-16 px-4 bg-gray-section">
        <div className="container mx-auto max-w-5xl text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-foreground mb-4 md:mb-6 leading-tight">
            CONTACTEZ{" "}
            <span className="relative inline-block">
              <span className="relative z-10">HYGIÈNE 2000</span>
              <span className="absolute bottom-1 md:bottom-2 left-0 w-full h-2 md:h-4 bg-primary/30 -rotate-1"></span>
            </span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-6 md:mb-8 max-w-3xl mx-auto px-2">
            Une urgence ? Besoin d'un devis gratuit ? Nous sommes à votre écoute 7j/7.
            Réponse rapide garantie.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-12 md:py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12">
            {/* Formulaire */}
            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-foreground mb-4 md:mb-6">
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
                    className={errors.name ? "border-destructive" : ""}
                    maxLength={100}
                  />
                  {errors.name && <p className="text-sm text-destructive mt-1">{errors.name}</p>}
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
                    className={errors.phone ? "border-destructive" : ""}
                    maxLength={20}
                  />
                  {errors.phone && <p className="text-sm text-destructive mt-1">{errors.phone}</p>}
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
                    className={errors.email ? "border-destructive" : ""}
                    maxLength={255}
                  />
                  {errors.email && <p className="text-sm text-destructive mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label className="block text-sm font-bold text-foreground mb-2">
                    Ville / Département
                  </label>
                  <Input
                    type="text"
                    placeholder="Ex: Paris 15e, Boulogne-Billancourt..."
                    value={formData.city}
                    onChange={(e) => handleChange("city", e.target.value)}
                    maxLength={100}
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-foreground mb-2">
                    Type de nuisible *
                  </label>
                  <Select value={formData.nuisible} onValueChange={(value) => handleChange("nuisible", value)}>
                    <SelectTrigger className={errors.nuisible ? "border-destructive" : ""}>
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
                  {errors.nuisible && <p className="text-sm text-destructive mt-1">{errors.nuisible}</p>}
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
                      className={errors.profession ? "border-destructive" : ""}
                      maxLength={100}
                    />
                    {errors.profession && <p className="text-sm text-destructive mt-1">{errors.profession}</p>}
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
                    maxLength={2000}
                  />
                </div>

                {/* Anti-robot checkbox */}
                <div className="bg-primary/5 rounded-lg p-4 border-2 border-primary/20">
                  <div className="flex items-center gap-3">
                    <Checkbox
                      id="notRobot"
                      checked={formData.notRobot}
                      onCheckedChange={(checked) => handleChange("notRobot", checked as boolean)}
                      className={`h-6 w-6 ${errors.notRobot ? "border-destructive" : ""}`}
                    />
                    <label htmlFor="notRobot" className="text-sm font-medium text-foreground cursor-pointer flex items-center gap-2">
                      <Bot className="w-5 h-5 text-primary" />
                      Je ne suis pas un robot *
                    </label>
                  </div>
                  {errors.notRobot && <p className="text-sm text-destructive mt-2">{errors.notRobot}</p>}
                </div>

                {/* Défi mathématique anti-spam */}
                <div className="bg-primary/5 rounded-lg p-4 border-2 border-primary/20">
                  <label className="block text-sm font-bold text-foreground mb-2">
                    Vérification anti-spam : combien font {mathChallenge.a} + {mathChallenge.b} ? *
                  </label>
                  <Input
                    type="text"
                    inputMode="numeric"
                    placeholder="Entrez la réponse"
                    value={mathAnswer}
                    onChange={(e) => {
                      setMathAnswer(e.target.value);
                      if (errors.mathAnswer) {
                        setErrors(prev => ({ ...prev, mathAnswer: "" }));
                      }
                    }}
                    className={errors.mathAnswer ? "border-destructive" : ""}
                    maxLength={3}
                    autoComplete="off"
                  />
                  {errors.mathAnswer && <p className="text-sm text-destructive mt-2">{errors.mathAnswer}</p>}
                </div>

                {/* Honeypot invisible - les bots remplissent ce champ */}
                <div className="absolute -left-[9999px]" aria-hidden="true">
                  <Input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                {/* RGPD Consent */}
                <div className="bg-muted/50 rounded-lg p-4 border border-border">
                  <div className="flex items-start gap-3">
                    <Checkbox
                      id="rgpdConsent"
                      checked={formData.rgpdConsent}
                      onCheckedChange={(checked) => handleChange("rgpdConsent", checked as boolean)}
                      className={errors.rgpdConsent ? "border-destructive" : ""}
                    />
                    <div className="flex-1">
                      <label htmlFor="rgpdConsent" className="text-sm text-foreground cursor-pointer">
                        J'accepte que mes données personnelles soient collectées et traitées par Hygiène 2000 
                        dans le but de répondre à ma demande de devis. *
                      </label>
                      <p className="text-xs text-muted-foreground mt-2 flex items-start gap-1">
                        <Shield className="w-3 h-3 mt-0.5 flex-shrink-0" />
                        Conformément au RGPD, vos données sont conservées pendant 3 ans maximum et ne sont 
                        jamais transmises à des tiers. Vous pouvez exercer vos droits d'accès, de rectification 
                        et de suppression en nous contactant.
                      </p>
                    </div>
                  </div>
                  {errors.rgpdConsent && <p className="text-sm text-destructive mt-2">{errors.rgpdConsent}</p>}
                </div>

                <Button 
                  type="submit" 
                  variant="cta" 
                  size="lg" 
                  className="w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "ENVOI EN COURS..." : "ENVOYER MA DEMANDE"}
                </Button>

                <p className="text-sm text-muted-foreground text-center">
                  * Champs obligatoires
                </p>
              </form>
            </div>

            {/* Infos de Contact */}
            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-foreground mb-4 md:mb-6">
                APPELEZ-NOUS DIRECTEMENT
              </h2>

              {/* Téléphone */}
              <div className="bg-primary rounded-xl p-6 md:p-8 mb-4 md:mb-6 text-center">
                <Phone className="w-10 h-10 md:w-12 md:h-12 text-primary-foreground mx-auto mb-3 md:mb-4" />
                <a href={phoneLink} className="block">
                  <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-primary-foreground hover:scale-105 transition-transform duration-300 cursor-pointer">
                    {phoneNumber}
                  </div>
                </a>
                <p className="text-primary-foreground/90 mt-3 md:mt-4 font-medium text-sm md:text-base">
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

               {/* Google Maps */}
              <div className="mt-8">
                <h3 className="text-xl font-bold text-foreground mb-3">📍 NOTRE ZONE D'INTERVENTION</h3>
                <GoogleMap />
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

      <Footer />
      <FloatingCallButton />
    </div>
  );
};

export default Contact;
