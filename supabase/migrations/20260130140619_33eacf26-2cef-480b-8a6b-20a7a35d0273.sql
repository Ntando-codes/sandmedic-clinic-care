-- Add missing columns to patients table for comprehensive medical file
ALTER TABLE public.patients ADD COLUMN IF NOT EXISTS title text;
ALTER TABLE public.patients ADD COLUMN IF NOT EXISTS occupation text;
ALTER TABLE public.patients ADD COLUMN IF NOT EXISTS home_language text;
ALTER TABLE public.patients ADD COLUMN IF NOT EXISTS marital_status text;
ALTER TABLE public.patients ADD COLUMN IF NOT EXISTS tel_home text;
ALTER TABLE public.patients ADD COLUMN IF NOT EXISTS tel_business text;
ALTER TABLE public.patients ADD COLUMN IF NOT EXISTS account_number text;

-- Person responsible for account - additional fields
ALTER TABLE public.patients ADD COLUMN IF NOT EXISTS account_holder_title text;
ALTER TABLE public.patients ADD COLUMN IF NOT EXISTS account_holder_home_address text;
ALTER TABLE public.patients ADD COLUMN IF NOT EXISTS account_holder_home_code text;
ALTER TABLE public.patients ADD COLUMN IF NOT EXISTS account_holder_postal_address text;
ALTER TABLE public.patients ADD COLUMN IF NOT EXISTS account_holder_postal_code text;
ALTER TABLE public.patients ADD COLUMN IF NOT EXISTS account_holder_employer text;
ALTER TABLE public.patients ADD COLUMN IF NOT EXISTS account_holder_work_address text;
ALTER TABLE public.patients ADD COLUMN IF NOT EXISTS account_holder_work_code text;
ALTER TABLE public.patients ADD COLUMN IF NOT EXISTS account_holder_tel_home text;
ALTER TABLE public.patients ADD COLUMN IF NOT EXISTS account_holder_tel_business text;
ALTER TABLE public.patients ADD COLUMN IF NOT EXISTS account_holder_email text;

-- Medical aid - additional fields
ALTER TABLE public.patients ADD COLUMN IF NOT EXISTS medical_aid_member_name text;
ALTER TABLE public.patients ADD COLUMN IF NOT EXISTS medical_aid_member_id text;
ALTER TABLE public.patients ADD COLUMN IF NOT EXISTS medical_aid_tel_home text;
ALTER TABLE public.patients ADD COLUMN IF NOT EXISTS medical_aid_tel_business text;
ALTER TABLE public.patients ADD COLUMN IF NOT EXISTS medical_aid_cell text;

-- Emergency contact - additional fields
ALTER TABLE public.patients ADD COLUMN IF NOT EXISTS emergency_contact_address text;
ALTER TABLE public.patients ADD COLUMN IF NOT EXISTS emergency_contact_code text;
ALTER TABLE public.patients ADD COLUMN IF NOT EXISTS emergency_contact_tel_home text;
ALTER TABLE public.patients ADD COLUMN IF NOT EXISTS emergency_contact_tel_business text;

-- Referral info
ALTER TABLE public.patients ADD COLUMN IF NOT EXISTS referred_by_name text;
ALTER TABLE public.patients ADD COLUMN IF NOT EXISTS referred_by_tel text;

-- Family members (JSONB array for flexibility)
ALTER TABLE public.patients ADD COLUMN IF NOT EXISTS family_members jsonb DEFAULT '[]'::jsonb;

-- Enable realtime for documents table
ALTER PUBLICATION supabase_realtime ADD TABLE public.documents;