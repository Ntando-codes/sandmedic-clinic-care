-- Fix storage bucket security: Remove ALL existing policies and recreate secure ones
-- Drop ALL existing storage policies for sandmedic-storage bucket
DROP POLICY IF EXISTS "Public can upload files" ON storage.objects;
DROP POLICY IF EXISTS "Public can read files" ON storage.objects;
DROP POLICY IF EXISTS "Staff can upload files" ON storage.objects;
DROP POLICY IF EXISTS "Staff can view files" ON storage.objects;
DROP POLICY IF EXISTS "Staff can update files" ON storage.objects;
DROP POLICY IF EXISTS "Staff can delete files" ON storage.objects;

-- Create secure policies for staff only access
CREATE POLICY "Staff can upload files"
ON storage.objects
FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'sandmedic-storage' 
  AND is_staff(auth.uid())
);

CREATE POLICY "Staff can view files"
ON storage.objects
FOR SELECT
TO authenticated
USING (
  bucket_id = 'sandmedic-storage' 
  AND is_staff(auth.uid())
);

CREATE POLICY "Staff can update files"
ON storage.objects
FOR UPDATE
TO authenticated
USING (
  bucket_id = 'sandmedic-storage' 
  AND is_staff(auth.uid())
);

CREATE POLICY "Staff can delete files"
ON storage.objects
FOR DELETE
TO authenticated
USING (
  bucket_id = 'sandmedic-storage' 
  AND is_staff(auth.uid())
);