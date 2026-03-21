import { Link } from "react-router-dom";
import { MapPin, ChevronRight } from "lucide-react";
import { departments, citiesData } from "@/data/cities-data";

const InterventionZones = () => {
  return (
    <section className="py-20 px-4 bg-secondary">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-4xl font-black text-foreground mb-4 text-center">
          NOS ZONES D'INTERVENTION
        </h2>
        <p className="text-lg text-muted-foreground mb-10 text-center max-w-2xl mx-auto">
          Hygiène 2000 intervient dans toute l'Île-de-France. Sélectionnez votre département pour trouver votre ville :
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {departments.map((dept) => {
            const availableCities = dept.cities.filter(slug => !!citiesData[slug]);
            return (
              <Link
                key={dept.code}
                to={`/zone-intervention/${dept.slug}`}
                className="bg-card rounded-xl shadow-card p-6 flex flex-col gap-3 hover:shadow-hover hover:border-primary border-2 border-transparent transition-all group"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-bold text-card-foreground">{dept.name}</p>
                      <p className="text-sm text-muted-foreground">({dept.code})</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <p className="text-xs text-muted-foreground">
                  {availableCities.length} / {dept.cities.length} villes couvertes
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default InterventionZones;
