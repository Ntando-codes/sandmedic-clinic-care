-- Create rate_limits table for persistent rate limiting
CREATE TABLE IF NOT EXISTS public.rate_limits (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    identifier text NOT NULL,
    endpoint text NOT NULL,
    request_count integer NOT NULL DEFAULT 1,
    window_start timestamp with time zone NOT NULL DEFAULT now(),
    created_at timestamp with time zone DEFAULT now(),
    UNIQUE(identifier, endpoint)
);

-- Enable RLS (only service role can access this table)
ALTER TABLE public.rate_limits ENABLE ROW LEVEL SECURITY;

-- No public policies - only service role can access
-- This ensures rate limit data can only be managed by edge functions

-- Create index for faster lookups
CREATE INDEX idx_rate_limits_identifier_endpoint ON public.rate_limits(identifier, endpoint);
CREATE INDEX idx_rate_limits_window_start ON public.rate_limits(window_start);

-- Create audit_logs table for tracking sensitive data access
CREATE TABLE IF NOT EXISTS public.audit_logs (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    timestamp timestamp with time zone NOT NULL DEFAULT now(),
    user_id uuid,
    action text NOT NULL,
    table_name text NOT NULL,
    record_id uuid,
    details jsonb DEFAULT '{}'::jsonb,
    ip_address text,
    user_agent text,
    created_at timestamp with time zone DEFAULT now()
);

-- Enable RLS on audit_logs
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

-- Only developers can view audit logs (staff can't see their own access history)
CREATE POLICY "Developers can view audit logs"
ON public.audit_logs
FOR SELECT
TO authenticated
USING (has_role(auth.uid(), 'developer'::app_role));

-- Only service role can insert audit logs (via edge functions or triggers)
-- No policy for INSERT means only service role can insert

-- Create indexes for efficient querying
CREATE INDEX idx_audit_logs_timestamp ON public.audit_logs(timestamp DESC);
CREATE INDEX idx_audit_logs_user_id ON public.audit_logs(user_id);
CREATE INDEX idx_audit_logs_action ON public.audit_logs(action);
CREATE INDEX idx_audit_logs_table_record ON public.audit_logs(table_name, record_id);

-- Create function to log audit events (for use in application code)
CREATE OR REPLACE FUNCTION public.log_audit_event(
    _user_id uuid,
    _action text,
    _table_name text,
    _record_id uuid DEFAULT NULL,
    _details jsonb DEFAULT '{}'::jsonb,
    _ip_address text DEFAULT NULL
)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    _log_id uuid;
BEGIN
    INSERT INTO public.audit_logs (user_id, action, table_name, record_id, details, ip_address)
    VALUES (_user_id, _action, _table_name, _record_id, _details, _ip_address)
    RETURNING id INTO _log_id;
    
    RETURN _log_id;
END;
$$;

-- Create cleanup function for old rate limit records
CREATE OR REPLACE FUNCTION public.cleanup_rate_limits()
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    DELETE FROM public.rate_limits
    WHERE window_start < now() - interval '1 hour';
END;
$$;