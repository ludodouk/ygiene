import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { CityData } from "@/data/cities-data";

interface CityBreadcrumbProps {
  city: CityData;
}

const CityBreadcrumb = ({ city }: CityBreadcrumbProps) => {
  return (
    <nav aria-label="Fil d'Ariane" className="py-3 px-4 bg-secondary">
      <div className="container mx-auto max-w-5xl">
        <ol className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
          <li>
            <Link to="/" className="hover:text-primary transition-colors">Accueil</Link>
          </li>
          <li><ChevronRight className="w-3 h-3" /></li>
          <li>
            <Link to="/zone-intervention" className="hover:text-primary transition-colors">Zone d'intervention</Link>
          </li>
          <li><ChevronRight className="w-3 h-3" /></li>
          <li>
            <Link to={`/zone-intervention/${city.departmentSlug}`} className="hover:text-primary transition-colors">
              {city.department} ({city.departmentCode})
            </Link>
          </li>
          <li><ChevronRight className="w-3 h-3" /></li>
          <li className="text-foreground font-semibold">{city.name}</li>
        </ol>
      </div>
    </nav>
  );
};

export default CityBreadcrumb;
