-- Fix user_roles policies: change from RESTRICTIVE to PERMISSIVE
-- so that either condition grants access

DROP POLICY IF EXISTS "Users can view own role" ON public.user_roles;
DROP POLICY IF EXISTS "Developers can manage roles" ON public.user_roles;

-- Recreate as PERMISSIVE (default)
CREATE POLICY "Users can view own role"
ON public.user_roles
FOR SELECT
USING (user_id = auth.uid());

CREATE POLICY "Developers can manage roles"
ON public.user_roles
FOR ALL
USING (has_role(auth.uid(), 'developer'));
