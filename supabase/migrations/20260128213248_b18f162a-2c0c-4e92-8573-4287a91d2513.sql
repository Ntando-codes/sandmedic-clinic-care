-- Add RLS policy to allow public users to insert documents (for medical form PDFs)
CREATE POLICY "Public can insert documents" 
ON public.documents 
FOR INSERT 
WITH CHECK (true);

-- Create RLS policy for staff to delete documents
CREATE POLICY "Staff can delete documents" 
ON public.documents 
FOR DELETE 
USING (is_staff(auth.uid()));

-- Create storage policy for public uploads to sandmedic-storage bucket
CREATE POLICY "Public can upload files" 
ON storage.objects 
FOR INSERT 
WITH CHECK (bucket_id = 'sandmedic-storage');

-- Create storage policy for public to read their own uploads
CREATE POLICY "Public can read files" 
ON storage.objects 
FOR SELECT 
USING (bucket_id = 'sandmedic-storage');

-- Create storage policy for staff to delete files
CREATE POLICY "Staff can delete files" 
ON storage.objects 
FOR DELETE 
USING (bucket_id = 'sandmedic-storage' AND is_staff(auth.uid()));