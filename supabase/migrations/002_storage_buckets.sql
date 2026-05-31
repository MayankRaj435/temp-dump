-- Run in Supabase SQL editor after 001_usc_u4_schema.sql
INSERT INTO storage.buckets (id, name, public)
VALUES ('gallery', 'gallery', true)
ON CONFLICT (id) DO NOTHING;

INSERT INTO storage.buckets (id, name, public)
VALUES ('cms-covers', 'cms-covers', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public read gallery" ON storage.objects
  FOR SELECT USING (bucket_id = 'gallery');

CREATE POLICY "Admin upload gallery" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'gallery' AND
    EXISTS (SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'admin')
  );

CREATE POLICY "Admin update gallery" ON storage.objects
  FOR UPDATE USING (
    bucket_id = 'gallery' AND
    EXISTS (SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'admin')
  );

CREATE POLICY "Admin delete gallery" ON storage.objects
  FOR DELETE USING (
    bucket_id = 'gallery' AND
    EXISTS (SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'admin')
  );

CREATE POLICY "Public read cms covers" ON storage.objects
  FOR SELECT USING (bucket_id = 'cms-covers');

CREATE POLICY "Admin upload cms covers" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'cms-covers' AND
    EXISTS (SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'admin')
  );
