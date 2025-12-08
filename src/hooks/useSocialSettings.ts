import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";

interface SocialSettings {
  instagram_url: string;
  facebook_url: string;
  whatsapp_number: string;
  tiktok_url: string;
  linkedin_url: string;
}

const defaultSettings: SocialSettings = {
  instagram_url: "",
  facebook_url: "",
  whatsapp_number: "33782296754",
  tiktok_url: "",
  linkedin_url: "",
};

export const useSocialSettings = () => {
  const [settings, setSettings] = useState<SocialSettings>(defaultSettings);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const { data, error } = await supabase
          .from("site_settings")
          .select("key, value");

        if (error) throw error;

        if (data) {
          const newSettings = { ...defaultSettings };
          data.forEach((item) => {
            if (item.key in newSettings) {
              newSettings[item.key as keyof SocialSettings] = item.value || "";
            }
          });
          setSettings(newSettings);
        }
      } catch (error) {
        console.error("Error fetching social settings:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchSettings();
  }, []);

  return { settings, loading };
};
