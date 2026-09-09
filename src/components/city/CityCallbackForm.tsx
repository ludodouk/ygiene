import { useState, useEffect } from "react";
import { MapPin, User, Briefcase, Bot, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { CityData } from "@/data/cities-data";

interface CityCallbackFormProps {
  city: CityData;
}

const CityCallbackForm = ({ city }: CityCallbackFormProps) => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [mathChallenge, setMathChallenge] = useState({ a: 0, b: 0, answer: 0 });
  const [mathAnswer, setMathAnswer] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    nuisible: "",
    clientType: "particulier" as "particulier" | "professionnel",
    profession: "",
    message: "",
    rgpdConsent: false,
    notRobot: false,
  });

  useEffect(() => {
    const a = Math.floor(Math.random() * 10) + 1;
    const b = Math.floor(Math.random() * 10) + 1;
    setMathChallenge({ a, b, answer: a + b });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (honeypot) {
      toast({ title: "Demande envoyée !", description: `Nous vous rappelons rapidement pour une intervention à ${city.name}.` });
      return;
    }

    if (!formData.notRobot) {
      toast({ variant: "destructive", title: "Erreur", description: "Veuillez confirmer que vous n'êtes pas un robot." });
      return;
    }

    if (parseInt(mathAnswer) !== mathChallenge.answer) {
      toast({ variant: "destructive", title: "Erreur", description: "La vérification anti-spam est incorrecte." });
      return;
    }

    if (!formData.rgpdConsent) {
      toast({ variant: "destructive", title: "Erreur", description: "Vous devez accepter la politique de confidentialité." });
      return;
    }

    if (!formData.name || !formData.phone || !formData.nuisible) {
      toast({ variant: "destructive", title: "Erreur", description: "Veuillez remplir tous les champs obligatoires." });
      return;
    }

    if (formData.clientType === "professionnel" && !formData.profession) {
      toast({ variant: "destructive", title: "Erreur", description: "Veuillez indiquer votre profession." });
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase.from("contact_requests").insert({
        name: formData.name,
        phone: formData.phone,
        nuisible: formData.nuisible,
        client_type: formData.clientType,
        profession: formData.clientType === "professionnel" ? formData.profession : null,
        message: formData.message || null,
        city: city.name,
        department: `${city.department} (${city.departmentCode})`,
        source: `page-ville-${city.slug}`,
      });

      if (error) throw error;

      toast({ title: "Demande envoyée !", description: `Nous vous rappelons rapidement pour une intervention à ${city.name}.` });
      setFormData({ name: "", phone: "", nuisible: "", clientType: "particulier", profession: "", message: "", rgpdConsent: false, notRobot: false });
      setMathAnswer("");
      const a = Math.floor(Math.random() * 10) + 1;
      const b = Math.floor(Math.random() * 10) + 1;
      setMathChallenge({ a, b, answer: a + b });
    } catch {
      toast({ variant: "destructive", title: "Erreur", description: "Une erreur est survenue. Veuillez réessayer ou appeler le 07 82 29 67 54." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <div className="bg-card rounded-xl shadow-card p-8 border-t-4 border-primary">
        <div className="flex items-center gap-3 mb-6 p-4 bg-primary/10 rounded-lg">
          <MapPin className="w-6 h-6 text-primary" />
          <div>
            <p className="font-bold text-foreground">{city.name}</p>
            <p className="text-sm text-muted-foreground">{city.department} ({city.departmentCode})</p>
          </div>
        </div>

        <h3 className="text-xl font-bold text-foreground mb-4">Être rappelé rapidement</h3>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-foreground mb-2">Nom complet *</label>
            <Input type="text" placeholder="Votre nom" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
          </div>

          <div>
            <label className="block text-sm font-bold text-foreground mb-2">Téléphone *</label>
            <Input type="tel" placeholder="06 12 34 56 78" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} required />
          </div>

          <div>
            <label className="block text-sm font-bold text-foreground mb-2">Type de nuisible *</label>
            <Select value={formData.nuisible} onValueChange={(value) => setFormData({ ...formData, nuisible: value })}>
              <SelectTrigger><SelectValue placeholder="Sélectionnez..." /></SelectTrigger>
              <SelectContent>
                <SelectItem value="rats">Rats / Souris</SelectItem>
                <SelectItem value="punaises">Punaises de lit</SelectItem>
                <SelectItem value="cafards">Cafards / Blattes</SelectItem>
                <SelectItem value="fourmis">Fourmis</SelectItem>
                <SelectItem value="guepes">Guêpes / Frelons</SelectItem>
                <SelectItem value="pigeons">Pigeons</SelectItem>
                <SelectItem value="puces">Puces</SelectItem>
                <SelectItem value="moustiques">Moustiques</SelectItem>
                <SelectItem value="autres">Autre</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="block text-sm font-bold text-foreground mb-2">Vous êtes *</label>
            <div className="grid grid-cols-2 gap-2">
              <button type="button" onClick={() => setFormData({ ...formData, clientType: "particulier", profession: "" })}
                className={`p-3 rounded-lg border-2 flex items-center justify-center gap-2 transition-all ${formData.clientType === "particulier" ? "border-primary bg-primary/10 text-primary font-bold" : "border-border hover:border-primary/50"}`}>
                <User className="w-4 h-4" /> Particulier
              </button>
              <button type="button" onClick={() => setFormData({ ...formData, clientType: "professionnel" })}
                className={`p-3 rounded-lg border-2 flex items-center justify-center gap-2 transition-all ${formData.clientType === "professionnel" ? "border-primary bg-primary/10 text-primary font-bold" : "border-border hover:border-primary/50"}`}>
                <Briefcase className="w-4 h-4" /> Professionnel
              </button>
            </div>
          </div>

          {formData.clientType === "professionnel" && (
            <div>
              <label className="block text-sm font-bold text-foreground mb-2">Votre profession *</label>
              <Input type="text" placeholder="Ex: Restaurant, Hôtel, Boulangerie..." value={formData.profession} onChange={(e) => setFormData({ ...formData, profession: e.target.value })} required />
            </div>
          )}

          <div>
            <label className="block text-sm font-bold text-foreground mb-2">Décrivez votre problème</label>
            <Textarea placeholder="Expliquez votre situation : depuis quand, où exactement, ampleur du problème..." rows={4} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} />
          </div>

          <Button type="submit" variant="cta" size="lg" className="w-full" disabled={loading}>
            {loading ? "ENVOI EN COURS..." : "DEMANDER À ÊTRE RAPPELÉ"}
          </Button>

          <p className="text-xs text-muted-foreground text-center">Nous vous rappelons dans les plus brefs délais.</p>
        </form>
      </div>
    </div>
  );
};

export default CityCallbackForm;
