-- Fix patients policies: change from RESTRICTIVE to PERMISSIVE
DROP POLICY IF EXISTS "Staff can view patients" ON public.patients;
DROP POLICY IF EXISTS "Staff can insert patients" ON public.patients;
DROP POLICY IF EXISTS "Staff can update patients" ON public.patients;

CREATE POLICY "Staff can view patients"
ON public.patients FOR SELECT
USING (is_staff(auth.uid()));

CREATE POLICY "Staff can insert patients"
ON public.patients FOR INSERT
WITH CHECK (is_staff(auth.uid()));

CREATE POLICY "Staff can update patients"
ON public.patients FOR UPDATE
USING (is_staff(auth.uid()));

-- Fix appointments policies
DROP POLICY IF EXISTS "Staff can view appointments" ON public.appointments;
DROP POLICY IF EXISTS "Staff can insert appointments" ON public.appointments;
DROP POLICY IF EXISTS "Staff can update appointments" ON public.appointments;

CREATE POLICY "Staff can view appointments"
ON public.appointments FOR SELECT
USING (is_staff(auth.uid()));

CREATE POLICY "Staff can insert appointments"
ON public.appointments FOR INSERT
WITH CHECK (is_staff(auth.uid()));

CREATE POLICY "Staff can update appointments"
ON public.appointments FOR UPDATE
USING (is_staff(auth.uid()));

-- Fix documents policies
DROP POLICY IF EXISTS "Staff can view documents" ON public.documents;
DROP POLICY IF EXISTS "Staff can insert documents" ON public.documents;
DROP POLICY IF EXISTS "Staff can delete documents" ON public.documents;

CREATE POLICY "Staff can view documents"
ON public.documents FOR SELECT
USING (is_staff(auth.uid()));

CREATE POLICY "Staff can insert documents"
ON public.documents FOR INSERT
WITH CHECK (is_staff(auth.uid()));

CREATE POLICY "Staff can delete documents"
ON public.documents FOR DELETE
USING (is_staff(auth.uid()));

-- Fix conversations policies
DROP POLICY IF EXISTS "Staff can view conversations" ON public.conversations;
DROP POLICY IF EXISTS "Staff can insert conversations" ON public.conversations;
DROP POLICY IF EXISTS "Staff can update conversations" ON public.conversations;

CREATE POLICY "Staff can view conversations"
ON public.conversations FOR SELECT
USING (is_staff(auth.uid()));

CREATE POLICY "Staff can insert conversations"
ON public.conversations FOR INSERT
WITH CHECK (is_staff(auth.uid()));

CREATE POLICY "Staff can update conversations"
ON public.conversations FOR UPDATE
USING (is_staff(auth.uid()));

-- Fix other tables
DROP POLICY IF EXISTS "Staff can view services" ON public.services;
DROP POLICY IF EXISTS "Public can view active services" ON public.services;
DROP POLICY IF EXISTS "Developers can manage services" ON public.services;

CREATE POLICY "Staff can view services"
ON public.services FOR SELECT
USING (is_staff(auth.uid()));

CREATE POLICY "Public can view active services"
ON public.services FOR SELECT
USING (is_active = true);

CREATE POLICY "Developers can manage services"
ON public.services FOR ALL
USING (has_role(auth.uid(), 'developer'));

-- Fix profiles
DROP POLICY IF EXISTS "Authenticated users can view profiles" ON public.profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;

CREATE POLICY "Authenticated users can view profiles"
ON public.profiles FOR SELECT
USING (is_staff(auth.uid()));

CREATE POLICY "Users can update own profile"
ON public.profiles FOR UPDATE
USING (user_id = auth.uid());

-- Fix other tables
DROP POLICY IF EXISTS "Staff can view availability" ON public.availability_slots;
DROP POLICY IF EXISTS "Developers can manage availability" ON public.availability_slots;

CREATE POLICY "Staff can view availability"
ON public.availability_slots FOR SELECT
USING (is_staff(auth.uid()));

CREATE POLICY "Developers can manage availability"
ON public.availability_slots FOR ALL
USING (has_role(auth.uid(), 'developer'));

DROP POLICY IF EXISTS "Staff can view statistics" ON public.monthly_statistics;
DROP POLICY IF EXISTS "Developers can manage statistics" ON public.monthly_statistics;

CREATE POLICY "Staff can view statistics"
ON public.monthly_statistics FOR SELECT
USING (is_staff(auth.uid()));

CREATE POLICY "Developers can manage statistics"
ON public.monthly_statistics FOR ALL
USING (has_role(auth.uid(), 'developer'));

DROP POLICY IF EXISTS "Developers can manage settings" ON public.system_settings;

CREATE POLICY "Developers can manage settings"
ON public.system_settings FOR ALL
USING (has_role(auth.uid(), 'developer'));

DROP POLICY IF EXISTS "Developers can view audit logs" ON public.audit_logs;

CREATE POLICY "Developers can view audit logs"
ON public.audit_logs FOR SELECT
USING (has_role(auth.uid(), 'developer'));
