-- Allow public to view active services for booking
CREATE POLICY "Public can view active services" 
ON public.services 
FOR SELECT 
USING (is_active = true);