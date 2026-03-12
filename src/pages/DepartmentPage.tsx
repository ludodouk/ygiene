import { useParams, Navigate, Link } from "react-router-dom";
import { MapPin, ChevronRight } from "lucide-react";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingCallButton from "@/components/FloatingCallButton";
import { getDepartmentBySlug, citiesData } from "@/data/cities-data";

const DepartmentPage = () => {
  const { deptSlug } = useParams<{ deptSlug: string }>();
  const dept = deptSlug ? getDepartmentBySlug(deptSlug) : undefined;

  if (!dept) return <Navigate to="/zone-intervention" replace />;

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>{dept.metaTitle}</title>
        <meta name="description" content={dept.metaDescription} />
      </Helmet>
      <Header />

      {/* Breadcrumb */}
      <nav aria-label="Fil d'Ariane" className="py-3 px-4 bg-secondary">
        <div className="container mx-auto max-w-5xl">
          <ol className="flex items-center gap-1 text-sm text-muted-foreground">
            <li><Link to="/" className="hover:text-primary transition-colors">Accueil</Link></li>
            <li><ChevronRight className="w-3 h-3" /></li>
            <li><Link to="/zone-intervention" className="hover:text-primary transition-colors">Zone d'intervention</Link></li>
            <li><ChevronRight className="w-3 h-3" /></li>
            <li className="text-foreground font-semibold">{dept.name} ({dept.code})</li>
          </ol>
        </div>
      </nav>

      <section className="py-12 px-4 bg-primary/10">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-3xl md:text-5xl font-black text-foreground mb-4">
            DÉRATISATION & DÉSINSECTISATION — {dept.name.toUpperCase()} ({dept.code})
          </h1>
          <p className="text-lg text-muted-foreground">
            Hygiène 2000 intervient dans {dept.cities.length} villes du {dept.name}. Sélectionnez votre ville :
          </p>
        </div>
      </section>

      <section className="py-12 px-4">
        <div className="container mx-auto max-w-5xl">
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {dept.cities.map((slug) => {
              const city = citiesData[slug];
              const name = city?.name || slug.replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase());
              const isAvailable = !!city;

              return (
                <Link
                  key={slug}
                  to={isAvailable ? `/zone-intervention/${dept.slug}/${slug}` : "#"}
                  className={`bg-card rounded-lg shadow-card p-4 flex items-center justify-between transition-all group ${
                    isAvailable ? "hover:shadow-hover hover:bg-primary hover:text-primary-foreground cursor-pointer" : "opacity-60 cursor-default"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-primary group-hover:text-primary-foreground" />
                    <span className="font-medium text-sm">{name}</span>
                  </span>
                  {isAvailable && <ChevronRight className="w-4 h-4 opacity-50 group-hover:opacity-100" />}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
      <FloatingCallButton />
    </div>
  );
};

export default DepartmentPage;
