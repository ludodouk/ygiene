-- Add policy for authenticated users to manage posts
CREATE POLICY "Authenticated users can insert posts" 
ON public.blog_posts 
FOR INSERT 
TO authenticated
WITH CHECK (true);

CREATE POLICY "Authenticated users can update posts" 
ON public.blog_posts 
FOR UPDATE 
TO authenticated
USING (true);

CREATE POLICY "Authenticated users can delete posts" 
ON public.blog_posts 
FOR DELETE 
TO authenticated
USING (true);

CREATE POLICY "Authenticated users can view all posts" 
ON public.blog_posts 
FOR SELECT 
TO authenticated
USING (true);