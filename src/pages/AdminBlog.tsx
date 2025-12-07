import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RichTextEditor from "@/components/blog/RichTextEditor";
import SeoFields from "@/components/blog/SeoFields";
import SeoAnalyzer from "@/components/blog/SeoAnalyzer";
import ImageUploader from "@/components/blog/ImageUploader";
import { Plus, Edit, Trash2, LogOut, FileText, ShieldAlert } from "lucide-react";

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string | null;
  category: string;
  slug: string;
  author: string;
  published: boolean;
  created_at: string;
  seo_title: string | null;
  meta_description: string | null;
  focus_keyphrase: string | null;
  featured_image: string | null;
}

const AdminBlog = () => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [checkingRole, setCheckingRole] = useState(true);
  const [formData, setFormData] = useState({
    title: "",
    excerpt: "",
    content: "",
    category: "",
    slug: "",
    author: "Hygiène 2000",
    published: false,
    seo_title: "",
    meta_description: "",
    focus_keyphrase: "",
    featured_image: ""
  });
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setLoading(false);
        if (!session?.user) {
          setIsAdmin(false);
          setCheckingRole(false);
          navigate("/auth");
        } else {
          setTimeout(() => {
            checkAdminRole(session.user.id);
          }, 0);
        }
      }
    );

    supabase.auth.getSession().then(({ data: { session } }) => {
      setLoading(false);
      if (!session?.user) {
        setCheckingRole(false);
        navigate("/auth");
      } else {
        checkAdminRole(session.user.id);
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  const checkAdminRole = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', userId)
        .eq('role', 'admin')
        .maybeSingle();

      if (error) {
        console.error('Error checking admin role:', error);
        setIsAdmin(false);
      } else {
        setIsAdmin(!!data);
        if (data) {
          fetchPosts();
        }
      }
    } catch (error) {
      console.error('Error checking admin role:', error);
      setIsAdmin(false);
    } finally {
      setCheckingRole(false);
    }
  };

  const fetchPosts = async () => {
    const { data, error } = await supabase
      .from("blog_posts")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      toast({ variant: "destructive", title: "Erreur", description: error.message });
    } else {
      setPosts(data || []);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/auth");
  };

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const slug = formData.slug || generateSlug(formData.title);
    const postData = { 
      ...formData, 
      slug,
      seo_title: formData.seo_title || null,
      meta_description: formData.meta_description || null,
      focus_keyphrase: formData.focus_keyphrase || null,
      featured_image: formData.featured_image || null
    };

    if (editingPost) {
      const { error } = await supabase
        .from("blog_posts")
        .update(postData)
        .eq("id", editingPost.id);

      if (error) {
        toast({ variant: "destructive", title: "Erreur", description: error.message });
      } else {
        toast({ title: "Succès", description: "Article modifié" });
        resetForm();
        fetchPosts();
      }
    } else {
      const { error } = await supabase
        .from("blog_posts")
        .insert([postData]);

      if (error) {
        toast({ variant: "destructive", title: "Erreur", description: error.message });
      } else {
        toast({ title: "Succès", description: "Article créé" });
        resetForm();
        fetchPosts();
      }
    }
  };

  const handleEdit = (post: BlogPost) => {
    setEditingPost(post);
    setFormData({
      title: post.title,
      excerpt: post.excerpt,
      content: post.content || "",
      category: post.category,
      slug: post.slug,
      author: post.author,
      published: post.published,
      seo_title: post.seo_title || "",
      meta_description: post.meta_description || "",
      focus_keyphrase: post.focus_keyphrase || "",
      featured_image: post.featured_image || ""
    });
    setIsEditing(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Supprimer cet article ?")) return;

    const { error } = await supabase
      .from("blog_posts")
      .delete()
      .eq("id", id);

    if (error) {
      toast({ variant: "destructive", title: "Erreur", description: error.message });
    } else {
      toast({ title: "Succès", description: "Article supprimé" });
      fetchPosts();
    }
  };

  const resetForm = () => {
    setIsEditing(false);
    setEditingPost(null);
    setFormData({
      title: "",
      excerpt: "",
      content: "",
      category: "",
      slug: "",
      author: "Hygiène 2000",
      published: false,
      seo_title: "",
      meta_description: "",
      focus_keyphrase: "",
      featured_image: ""
    });
  };

  // Strip HTML tags for SEO analysis
  const getPlainTextContent = (html: string) => {
    const div = document.createElement('div');
    div.innerHTML = html;
    return div.textContent || div.innerText || '';
  };

  if (loading || checkingRole) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Chargement...</p>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow flex items-center justify-center bg-muted/30">
          <div className="text-center p-8 max-w-md">
            <ShieldAlert className="h-16 w-16 text-destructive mx-auto mb-4" />
            <h1 className="text-2xl font-bold mb-2">Accès refusé</h1>
            <p className="text-muted-foreground mb-4">
              Vous n'avez pas les droits d'administration pour accéder à cette page.
            </p>
            <Button onClick={() => navigate('/')}>
              Retour à l'accueil
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-foreground">Gestion du Blog</h1>
            <div className="flex gap-2">
              {!isEditing && (
                <Button onClick={() => setIsEditing(true)}>
                  <Plus className="w-4 h-4 mr-2" /> Nouvel article
                </Button>
              )}
              <Button variant="outline" onClick={handleLogout}>
                <LogOut className="w-4 h-4 mr-2" /> Déconnexion
              </Button>
            </div>
          </div>

          {isEditing ? (
            <form onSubmit={handleSubmit}>
              <div className="grid lg:grid-cols-3 gap-6">
                {/* Main Content Column */}
                <div className="lg:col-span-2 space-y-6">
                  <div className="bg-card rounded-xl shadow-card p-6 border-t-4 border-primary">
                    <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                      <FileText className="w-5 h-5" />
                      {editingPost ? "Modifier l'article" : "Nouvel article"}
                    </h2>
                    
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="title">Titre de l'article</Label>
                        <Input
                          id="title"
                          value={formData.title}
                          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                          required
                          placeholder="Titre accrocheur de votre article"
                          className="text-lg"
                        />
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="category">Catégorie</Label>
                          <Input
                            id="category"
                            value={formData.category}
                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                            required
                            placeholder="Ex: Dératisation, Désinsectisation..."
                          />
                        </div>
                        <div>
                          <Label htmlFor="author">Auteur</Label>
                          <Input
                            id="author"
                            value={formData.author}
                            onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                            required
                          />
                        </div>
                      </div>
                      
                      <div>
                        <Label htmlFor="excerpt">Extrait / Résumé</Label>
                        <Textarea
                          id="excerpt"
                          value={formData.excerpt}
                          onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                          required
                          rows={2}
                          placeholder="Court résumé de l'article (affiché dans les listes)"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Rich Text Editor */}
                  <div className="bg-card rounded-xl shadow-card p-6">
                    <Tabs defaultValue="editor" className="w-full">
                      <TabsList className="mb-4">
                        <TabsTrigger value="editor" className="flex items-center gap-2">
                          <FileText className="w-4 h-4" />
                          Éditeur
                        </TabsTrigger>
                        <TabsTrigger value="html" className="flex items-center gap-2">
                          Code HTML
                        </TabsTrigger>
                      </TabsList>
                      
                      <TabsContent value="editor">
                        <Label className="mb-2 block">Contenu de l'article</Label>
                        <RichTextEditor
                          content={formData.content}
                          onChange={(content) => setFormData({ ...formData, content })}
                        />
                      </TabsContent>
                      
                      <TabsContent value="html">
                        <Label className="mb-2 block">Code HTML</Label>
                        <Textarea
                          value={formData.content}
                          onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                          rows={15}
                          className="font-mono text-sm"
                          placeholder="<p>Votre contenu HTML...</p>"
                        />
                      </TabsContent>
                    </Tabs>
                  </div>
                </div>

                {/* Sidebar Column */}
                <div className="space-y-6">
                  {/* Publish Box */}
                  <div className="bg-card rounded-xl shadow-card p-4 border-t-4 border-primary">
                    <h3 className="font-semibold mb-4">Publication</h3>
                    <div className="flex items-center justify-between mb-4">
                      <Label htmlFor="published">Publier l'article</Label>
                      <Switch
                        id="published"
                        checked={formData.published}
                        onCheckedChange={(checked) => setFormData({ ...formData, published: checked })}
                      />
                    </div>
                    <div className="flex gap-2">
                      <Button type="submit" className="flex-1">
                        {editingPost ? "Mettre à jour" : "Créer"}
                      </Button>
                      <Button type="button" variant="outline" onClick={resetForm}>
                        Annuler
                      </Button>
                    </div>
                  </div>

                  {/* Featured Image */}
                  <div className="bg-card rounded-xl shadow-card p-4">
                    <ImageUploader
                      value={formData.featured_image}
                      onChange={(url) => setFormData({ ...formData, featured_image: url })}
                    />
                  </div>

                  {/* SEO Fields */}
                  <SeoFields
                    seoTitle={formData.seo_title}
                    metaDescription={formData.meta_description}
                    slug={formData.slug}
                    focusKeyphrase={formData.focus_keyphrase}
                    onSeoTitleChange={(value) => setFormData({ ...formData, seo_title: value })}
                    onMetaDescriptionChange={(value) => setFormData({ ...formData, meta_description: value })}
                    onSlugChange={(value) => setFormData({ ...formData, slug: value })}
                    onFocusKeyphraseChange={(value) => setFormData({ ...formData, focus_keyphrase: value })}
                  />

                  {/* SEO Analyzer */}
                  <SeoAnalyzer
                    data={{
                      title: formData.title,
                      seoTitle: formData.seo_title,
                      metaDescription: formData.meta_description,
                      focusKeyphrase: formData.focus_keyphrase,
                      content: getPlainTextContent(formData.content),
                      slug: formData.slug || generateSlug(formData.title)
                    }}
                  />
                </div>
              </div>
            </form>
          ) : null}

          {/* Posts List */}
          {!isEditing && (
            <div className="grid gap-4">
              {posts.length === 0 ? (
                <p className="text-muted-foreground text-center py-8">Aucun article pour le moment</p>
              ) : (
                posts.map((post) => (
                  <div
                    key={post.id}
                    className="bg-card rounded-xl shadow-card p-4 flex justify-between items-center"
                  >
                    <div className="flex items-center gap-4">
                      {post.featured_image && (
                        <img 
                          src={post.featured_image} 
                          alt={post.title}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                      )}
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className={`px-2 py-0.5 rounded text-xs ${post.published ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"}`}>
                            {post.published ? "Publié" : "Brouillon"}
                          </span>
                          <span className="text-xs text-muted-foreground">{post.category}</span>
                          {post.focus_keyphrase && (
                            <span className="text-xs bg-primary/20 text-primary-foreground px-2 py-0.5 rounded">
                              {post.focus_keyphrase}
                            </span>
                          )}
                        </div>
                        <h3 className="font-semibold text-foreground">{post.title}</h3>
                        <p className="text-sm text-muted-foreground">{post.excerpt.substring(0, 100)}...</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" onClick={() => handleEdit(post)}>
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="destructive" onClick={() => handleDelete(post.id)}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default AdminBlog;