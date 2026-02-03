-- Remove the overly permissive public patient registration policy
-- All patient creation must now go through the secure register-patient edge function
DROP POLICY IF EXISTS "Public can register as patients" ON public.patients;

-- Also remove the public documents insert policy for the same reason
-- Document uploads should go through the edge function with service role
DROP POLICY IF EXISTS "Public can insert documents" ON public.documents;