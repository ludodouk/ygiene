import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Instagram, Facebook, MessageCircle, Loader2, Save } from "lucide-react";

interface SocialSetting {
  id: string;
  key: string;
  value: string | null;
  label: string;
}

const socialIcons: Record<string, React.ReactNode> = {
  instagram_url: <Instagram className="w-5 h-5 text-pink-500" />,
  facebook_url: <Facebook className="w-5 h-5 text-blue-600" />,
  whatsapp_number: <MessageCircle className="w-5 h-5 text-green-500" />,
  tiktok_url: (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  ),
  linkedin_url: (
    <svg className="w-5 h-5 text-blue-700" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  ),
};

const AdminSocialMedia = () => {
  const [settings, setSettings] = useState<SocialSetting[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const { data, error } = await supabase
        .from("site_settings")
        .select("*")
        .order("label");

      if (error) throw error;
      setSettings(data || []);
    } catch (error) {
      console.error("Error fetching settings:", error);
      toast({
        variant: "destructive",
        title: "Erreur",
        description: "Impossible de charger les paramètres.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (key: string, value: string) => {
    setSettings((prev) =>
      prev.map((s) => (s.key === key ? { ...s, value } : s))
    );
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      for (const setting of settings) {
        const { error } = await supabase
          .from("site_settings")
          .update({ value: setting.value })
          .eq("key", setting.key);

        if (error) throw error;
      }

      toast({
        title: "Sauvegardé !",
        description: "Les liens des réseaux sociaux ont été mis à jour.",
      });
    } catch (error) {
      console.error("Error saving settings:", error);
      toast({
        variant: "destructive",
        title: "Erreur",
        description: "Impossible de sauvegarder les paramètres.",
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Réseaux Sociaux</CardTitle>
        <CardDescription>
          Configurez les liens vers vos comptes de réseaux sociaux affichés sur le site.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {settings.map((setting) => (
          <div key={setting.key} className="flex items-center gap-4">
            <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
              {socialIcons[setting.key] || null}
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium text-foreground mb-1">
                {setting.label}
              </label>
              <Input
                type="text"
                placeholder={
                  setting.key === "whatsapp_number"
                    ? "33612345678 (sans +)"
                    : "https://..."
                }
                value={setting.value || ""}
                onChange={(e) => handleChange(setting.key, e.target.value)}
              />
              {setting.key === "whatsapp_number" && (
                <p className="text-xs text-muted-foreground mt-1">
                  Numéro avec indicatif pays sans le + (ex: 33612345678)
                </p>
              )}
            </div>
          </div>
        ))}

        <Button onClick={handleSave} disabled={saving} className="w-full">
          {saving ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Sauvegarde...
            </>
          ) : (
            <>
              <Save className="w-4 h-4 mr-2" />
              Sauvegarder
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  );
};

export default AdminSocialMedia;
