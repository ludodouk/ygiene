import { useState, useEffect } from "react";
import { Calendar, User, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingCallButton from "@/components/FloatingCallButton";
import { supabase } from "@/integrations/supabase/client";

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  slug: string;
  author: string;
  created_at: string;
}

const Blog = () => {
  const phoneNumber = "07 82 29 67 54";
  const phoneLink = "tel:0782296754";
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      const { data, error } = await supabase
        .from("blog_posts")
        .select("id, title, excerpt, category, slug, author, created_at")
        .eq("published", true)
        .order("created_at", { ascending: false });

      if (!error && data) {
        setPosts(data);
      }
      setIsLoading(false);
    };

    fetchPosts();
  }, []);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("fr-FR", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  };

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
          {isLoading ? (
            <p className="text-center text-muted-foreground">Chargement...</p>
          ) : posts.length === 0 ? (
            <p className="text-center text-muted-foreground">Aucun article publié pour le moment.</p>
          ) : (
            <div className="grid md:grid-cols-2 gap-8">
              {posts.map((post) => (
                <Link 
                  key={post.id}
                  to={`/blog/${post.slug}`}
                  className="block"
                >
                  <article className="bg-card rounded-xl shadow-card hover:shadow-hover transition-all duration-300 overflow-hidden border-t-4 border-primary group h-full">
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
                            {formatDate(post.created_at)}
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
                </Link>
              ))}
            </div>
          )}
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
