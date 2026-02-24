
-- Auto-assign 'receptionist' role (acts as generic staff) to every new user on signup
CREATE OR REPLACE FUNCTION public.auto_assign_staff_role()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.user_roles (user_id, role)
  VALUES (NEW.id, 'receptionist')
  ON CONFLICT DO NOTHING;
  RETURN NEW;
END;
$$;

-- Attach trigger to auth.users
CREATE TRIGGER on_auth_user_created_assign_role
AFTER INSERT ON auth.users
FOR EACH ROW
EXECUTE FUNCTION public.auto_assign_staff_role();

-- Also backfill: give all existing users without a role the 'receptionist' role
INSERT INTO public.user_roles (user_id, role)
SELECT id, 'receptionist' FROM auth.users
WHERE id NOT IN (SELECT user_id FROM public.user_roles)
ON CONFLICT DO NOTHING;
