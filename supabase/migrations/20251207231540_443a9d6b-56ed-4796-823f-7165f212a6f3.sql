-- Add SEO fields to blog_posts table
ALTER TABLE public.blog_posts 
ADD COLUMN IF NOT EXISTS seo_title TEXT,
ADD COLUMN IF NOT EXISTS meta_description TEXT,
ADD COLUMN IF NOT EXISTS focus_keyphrase TEXT,
ADD COLUMN IF NOT EXISTS featured_image TEXT;

-- Add comment to explain fields
COMMENT ON COLUMN public.blog_posts.seo_title IS 'SEO optimized title for search engines';
COMMENT ON COLUMN public.blog_posts.meta_description IS 'Meta description for search engine results';
COMMENT ON COLUMN public.blog_posts.focus_keyphrase IS 'Main keyword/keyphrase for SEO optimization';
COMMENT ON COLUMN public.blog_posts.featured_image IS 'URL of the featured image';