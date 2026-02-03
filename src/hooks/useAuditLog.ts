import { useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { Json } from "@/integrations/supabase/types";

interface AuditLogParams {
  action: string;
  tableName: string;
  recordId?: string;
  details?: Record<string, string | number | boolean | null>;
}

/**
 * Hook to log audit events for sensitive data access.
 * Logs are only created if the user has staff permissions.
 */
export function useAuditLog() {
  const logEvent = useCallback(async ({
    action,
    tableName,
    recordId,
    details = {},
  }: AuditLogParams) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) return;
      
      // Use RPC to insert audit log (only service role or authenticated users can call)
      await supabase.rpc("log_audit_event", {
        _user_id: user.id,
        _action: action,
        _table_name: tableName,
        _record_id: recordId || null,
        _details: details as Json,
        _ip_address: null, // Can't get client IP from browser
      });
    } catch (error) {
      // Silently fail - don't interrupt user operations for audit logging
      console.error("Audit log failed:", error);
    }
  }, []);

  return { logEvent };
}
