-- Allow public users to register as patients (for the medical file form)
CREATE POLICY "Public can register as patients"
ON public.patients
FOR INSERT
TO anon, authenticated
WITH CHECK (true);
