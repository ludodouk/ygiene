import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";
import { CityData, getDepartmentBySlug, citiesData } from "@/data/cities-data";

interface CityNearbyCitiesProps {
  city: CityData;
}

const CityNearbyCities = ({ city }: CityNearbyCitiesProps) => {
  const dept = getDepartmentBySlug(city.departmentSlug);
  const neighborCities = city.neighborCities
    .map(slug => citiesData[slug])
    .filter((c): c is CityData => c !== undefined);

  const otherCitySlugs = dept?.cities.filter(s => s !== city.slug) || [];

  return (
    <section className="py-12 px-4 bg-secondary">
      <div className="container mx-auto max-w-5xl">
        {neighborCities.length > 0 && (
          <div className="mb-8">
            <h3 className="text-lg font-bold text-foreground mb-4">
              Hygiène 2000 intervient aussi à proximité de {city.name} :
            </h3>
            <div className="flex flex-wrap gap-2">
              {neighborCities.map((nc) => (
                <Link
                  key={nc.slug}
                  to={`/zone-intervention/${nc.departmentSlug}/${nc.slug}`}
                  className="inline-flex items-center gap-1 px-3 py-2 bg-card rounded-lg shadow-card text-sm font-medium text-foreground hover:bg-primary hover:text-primary-foreground transition-all"
                >
                  <MapPin className="w-3 h-3" />
                  Dératisation à {nc.name}
                </Link>
              ))}
            </div>
          </div>
        )}

        <div>
          <h3 className="text-lg font-bold text-foreground mb-4">
            Autres villes du {city.department} ({city.departmentCode}) :
          </h3>
          <div className="flex flex-wrap gap-2">
            {otherCitySlugs.map((slug) => {
              const otherCity = citiesData[slug];
              const name = otherCity?.name || slug.replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase());
              const isAvailable = !!otherCity;
              
              if (isAvailable) {
                return (
                  <Link
                    key={slug}
                    to={`/zone-intervention/${city.departmentSlug}/${slug}`}
                    className="px-3 py-1 bg-card rounded text-sm text-foreground hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    {name}
                  </Link>
                );
              }
              return (
                <span key={slug} className="px-3 py-1 bg-card rounded text-sm text-muted-foreground">
                  {name}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CityNearbyCities;
