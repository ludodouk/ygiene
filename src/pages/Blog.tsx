import { Calendar, User, ArrowRight } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingCallButton from "@/components/FloatingCallButton";

const blogPosts = [
  {
    id: 1,
    title: "Comment reconnaître une infestation de punaises de lit ?",
    excerpt: "Découvrez les signes révélateurs d'une présence de punaises de lit dans votre logement et les premiers gestes à adopter.",
    date: "2 décembre 2024",
    author: "Hygiène 2000",
    category: "Punaises de lit",
    slug: "reconnaitre-infestation-punaises-de-lit"
  },
  {
    id: 2,
    title: "Rats et souris : les différences à connaître",
    excerpt: "Apprenez à distinguer rats et souris pour mieux adapter le traitement de dératisation à votre situation.",
    date: "28 novembre 2024",
    author: "Hygiène 2000",
    category: "Dératisation",
    slug: "rats-souris-differences"
  },
  {
    id: 3,
    title: "Prévention des nuisibles en restauration : guide HACCP",
    excerpt: "Tout ce que les professionnels de la restauration doivent savoir pour rester conformes aux normes sanitaires.",
    date: "20 novembre 2024",
    author: "Hygiène 2000",
    category: "Professionnels",
    slug: "prevention-nuisibles-restauration-haccp"
  },
  {
    id: 4,
    title: "Invasion de cafards : agir rapidement et efficacement",
    excerpt: "Les cafards se reproduisent très vite. Découvrez pourquoi une intervention rapide est cruciale.",
    date: "15 novembre 2024",
    author: "Hygiène 2000",
    category: "Désinsectisation",
    slug: "invasion-cafards-agir-rapidement"
  }
];

const Blog = () => {
  const phoneNumber = "07 82 29 67 54";
  const phoneLink = "tel:0782296754";

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-gray-section to-background py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Actualités & <span className="text-primary">Conseils</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Retrouvez nos articles d'experts sur la lutte contre les nuisibles, 
            les bonnes pratiques et l'actualité du secteur.
          </p>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            {blogPosts.map((post) => (
              <article 
                key={post.id}
                className="bg-card rounded-xl shadow-card hover:shadow-hover transition-all duration-300 overflow-hidden border-t-4 border-primary group"
              >
                <div className="p-6">
                  <span className="inline-block bg-primary/10 text-primary text-sm font-medium px-3 py-1 rounded-full mb-4">
                    {post.category}
                  </span>
                  <h2 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-muted-foreground mb-4">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {post.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <User className="w-4 h-4" />
                        {post.author}
                      </span>
                    </div>
                    <span className="flex items-center gap-1 text-primary font-medium group-hover:gap-2 transition-all">
                      Lire <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-12">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
            Un problème de nuisibles ?
          </h2>
          <p className="text-primary-foreground/90 mb-6">
            N'attendez pas, contactez-nous pour un devis gratuit
          </p>
          <a 
            href={phoneLink}
            className="inline-flex items-center gap-2 bg-black-deep text-white px-8 py-4 rounded-lg text-xl font-bold hover:bg-black-deep/90 transition-colors"
          >
            📞 {phoneNumber}
          </a>
        </div>
      </section>

      <Footer />
      <FloatingCallButton />
    </div>
  );
};

export default Blog;
