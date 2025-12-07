import { useState } from "react";
import { ChevronRight, MapPin, ArrowLeft, User, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

interface Department {
  code: string;
  name: string;
  cities: string[];
}

const departments: Department[] = [
  {
    code: "75",
    name: "Paris",
    cities: ["Paris 1er", "Paris 2ème", "Paris 3ème", "Paris 4ème", "Paris 5ème", "Paris 6ème", "Paris 7ème", "Paris 8ème", "Paris 9ème", "Paris 10ème", "Paris 11ème", "Paris 12ème", "Paris 13ème", "Paris 14ème", "Paris 15ème", "Paris 16ème", "Paris 17ème", "Paris 18ème", "Paris 19ème", "Paris 20ème"]
  },
  {
    code: "92",
    name: "Hauts-de-Seine",
    cities: ["Boulogne-Billancourt", "Nanterre", "Courbevoie", "Colombes", "Asnières-sur-Seine", "Rueil-Malmaison", "Levallois-Perret", "Issy-les-Moulineaux", "Antony", "Neuilly-sur-Seine", "Clichy", "Clamart", "Montrouge", "Meudon", "Suresnes", "Puteaux", "Gennevilliers", "Bagneux", "Malakoff", "Châtillon"]
  },
  {
    code: "93",
    name: "Seine-Saint-Denis",
    cities: ["Saint-Denis", "Montreuil", "Aubervilliers", "Aulnay-sous-Bois", "Drancy", "Noisy-le-Grand", "Pantin", "Bondy", "Épinay-sur-Seine", "Sevran", "Bobigny", "Saint-Ouen", "Rosny-sous-Bois", "Livry-Gargan", "Blanc-Mesnil", "Gagny", "La Courneuve", "Stains", "Villepinte", "Tremblay-en-France"]
  },
  {
    code: "94",
    name: "Val-de-Marne",
    cities: ["Créteil", "Vitry-sur-Seine", "Saint-Maur-des-Fossés", "Champigny-sur-Marne", "Ivry-sur-Seine", "Maisons-Alfort", "Fontenay-sous-Bois", "Villejuif", "Vincennes", "Alfortville", "Choisy-le-Roi", "Le Kremlin-Bicêtre", "Cachan", "L'Haÿ-les-Roses", "Thiais", "Nogent-sur-Marne", "Charenton-le-Pont", "Chevilly-Larue", "Boissy-Saint-Léger", "Sucy-en-Brie"]
  },
  {
    code: "77",
    name: "Seine-et-Marne",
    cities: ["Meaux", "Chelles", "Melun", "Pontault-Combault", "Savigny-le-Temple", "Roissy-en-Brie", "Torcy", "Combs-la-Ville", "Lagny-sur-Marne", "Bussy-Saint-Georges", "Ozoir-la-Ferrière", "Dammarie-les-Lys", "Champs-sur-Marne", "Mitry-Mory", "Villeparisis", "Noisiel", "Vaires-sur-Marne", "Lognes", "Le Mée-sur-Seine", "Provins"]
  },
  {
    code: "78",
    name: "Yvelines",
    cities: ["Versailles", "Sartrouville", "Mantes-la-Jolie", "Saint-Germain-en-Laye", "Poissy", "Conflans-Sainte-Honorine", "Montigny-le-Bretonneux", "Les Mureaux", "Houilles", "Plaisir", "Trappes", "Chatou", "Le Chesnay", "Élancourt", "Rambouillet", "Maurepas", "Maisons-Laffitte", "La Celle-Saint-Cloud", "Guyancourt", "Achères"]
  },
  {
    code: "91",
    name: "Essonne",
    cities: ["Évry-Courcouronnes", "Corbeil-Essonnes", "Massy", "Savigny-sur-Orge", "Sainte-Geneviève-des-Bois", "Viry-Châtillon", "Athis-Mons", "Palaiseau", "Yerres", "Draveil", "Ris-Orangis", "Grigny", "Brunoy", "Les Ulis", "Montgeron", "Longjumeau", "Étampes", "Juvisy-sur-Orge", "Brétigny-sur-Orge", "Chilly-Mazarin"]
  },
  {
    code: "95",
    name: "Val-d'Oise",
    cities: ["Argenteuil", "Sarcelles", "Cergy", "Garges-lès-Gonesse", "Franconville", "Goussainville", "Pontoise", "Bezons", "Ermont", "Villiers-le-Bel", "Taverny", "Herblay", "Sannois", "Eaubonne", "Saint-Ouen-l'Aumône", "Cormeilles-en-Parisis", "Deuil-la-Barre", "Montmorency", "Soisy-sous-Montmorency", "Enghien-les-Bains"]
  },
  {
    code: "60",
    name: "Oise",
    cities: ["Beauvais", "Compiègne", "Creil", "Nogent-sur-Oise", "Senlis", "Méru", "Chantilly", "Pont-Sainte-Maxence", "Montataire", "Crépy-en-Valois", "Clermont", "Chambly", "Gouvieux", "Margny-lès-Compiègne", "Villers-Saint-Paul", "Lamorlaye", "Mouy", "Liancourt", "Thourotte", "Breteuil"]
  }
];

type ViewState = "departments" | "cities" | "callback";

const InterventionZones = () => {
  const [view, setView] = useState<ViewState>("departments");
  const [selectedDepartment, setSelectedDepartment] = useState<Department | null>(null);
  const [selectedCity, setSelectedCity] = useState<string>("");
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    nuisible: "",
    clientType: "particulier" as "particulier" | "professionnel",
    profession: "",
    message: "",
  });

  const handleDepartmentClick = (dept: Department) => {
    setSelectedDepartment(dept);
    setView("cities");
  };

  const handleCityClick = (city: string) => {
    setSelectedCity(city);
    setView("callback");
  };

  const handleBack = () => {
    if (view === "callback") {
      setView("cities");
      setSelectedCity("");
    } else if (view === "cities") {
      setView("departments");
      setSelectedDepartment(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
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

    toast({
      title: "Demande envoyée !",
      description: `Nous vous rappelons rapidement pour une intervention à ${selectedCity}.`,
    });

    setFormData({ name: "", phone: "", nuisible: "", clientType: "particulier", profession: "", message: "" });
    setView("departments");
    setSelectedDepartment(null);
    setSelectedCity("");
  };

  return (
    <section className="py-20 px-4 bg-gray-section">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-4xl font-black text-foreground mb-8 text-center">
          ZONE D'INTERVENTION
        </h2>
        <p className="text-xl text-muted-foreground mb-8 text-center">
          {view === "departments" && "Sélectionnez votre département :"}
          {view === "cities" && `Sélectionnez votre ville dans ${selectedDepartment?.name} (${selectedDepartment?.code}) :`}
          {view === "callback" && `Demande de rappel pour ${selectedCity} :`}
        </p>

        {/* Back Button */}
        {view !== "departments" && (
          <Button 
            variant="ghost" 
            onClick={handleBack}
            className="mb-6 mx-auto flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Retour
          </Button>
        )}

        {/* Departments View */}
        {view === "departments" && (
          <div className="grid md:grid-cols-3 gap-4">
            {departments.map((dept) => (
              <button
                key={dept.code}
                onClick={() => handleDepartmentClick(dept)}
                className="bg-card rounded-xl shadow-card p-6 flex items-center justify-between hover:shadow-hover hover:border-primary border-2 border-transparent transition-all group cursor-pointer text-left"
              >
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-primary" />
                  <div>
                    <p className="font-bold text-card-foreground">{dept.name}</p>
                    <p className="text-sm text-muted-foreground">({dept.code})</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </button>
            ))}
          </div>
        )}

        {/* Cities View */}
        {view === "cities" && selectedDepartment && (
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {selectedDepartment.cities.map((city) => (
              <button
                key={city}
                onClick={() => handleCityClick(city)}
                className="bg-card rounded-lg shadow-card p-4 flex items-center justify-between hover:shadow-hover hover:bg-primary hover:text-primary-foreground transition-all group cursor-pointer text-left"
              >
                <span className="font-medium text-sm">{city}</span>
                <ChevronRight className="w-4 h-4 opacity-50 group-hover:opacity-100 transition-opacity" />
              </button>
            ))}
          </div>
        )}

        {/* Callback Form View */}
        {view === "callback" && (
          <div className="max-w-md mx-auto">
            <div className="bg-card rounded-xl shadow-card p-8 border-t-4 border-primary">
              <div className="flex items-center gap-3 mb-6 p-4 bg-primary/10 rounded-lg">
                <MapPin className="w-6 h-6 text-primary" />
                <div>
                  <p className="font-bold text-foreground">{selectedCity}</p>
                  <p className="text-sm text-muted-foreground">{selectedDepartment?.name} ({selectedDepartment?.code})</p>
                </div>
              </div>

              <h3 className="text-xl font-bold text-foreground mb-4">
                Être rappelé rapidement
              </h3>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-foreground mb-2">
                    Nom complet *
                  </label>
                  <Input
                    type="text"
                    placeholder="Votre nom"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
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
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-foreground mb-2">
                    Type de nuisible *
                  </label>
                  <Select 
                    value={formData.nuisible} 
                    onValueChange={(value) => setFormData({ ...formData, nuisible: value })}
                  >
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
                      onClick={() => setFormData({ ...formData, clientType: "particulier", profession: "" })}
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
                      onClick={() => setFormData({ ...formData, clientType: "professionnel" })}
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
                      placeholder="Ex: Restaurant, Hôtel, Boulangerie..."
                      value={formData.profession}
                      onChange={(e) => setFormData({ ...formData, profession: e.target.value })}
                      required
                    />
                  </div>
                )}

                {/* Message field */}
                <div>
                  <label className="block text-sm font-bold text-foreground mb-2">
                    Décrivez votre problème
                  </label>
                  <Textarea
                    placeholder="Expliquez votre situation : depuis quand, où exactement, ampleur du problème..."
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>

                <Button type="submit" variant="cta" size="lg" className="w-full">
                  DEMANDER À ÊTRE RAPPELÉ
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  Nous vous rappelons dans les plus brefs délais.
                </p>
              </form>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default InterventionZones;