import { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Loader2 } from "lucide-react";

interface ProtectedRouteProps {
  children: ReactNode;
  requiredRole?: "receptionist" | "developer";
}

export function ProtectedRoute({ children, requiredRole }: ProtectedRouteProps) {
  const { user, isStaff, role, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted/30">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  // Not authenticated
  if (!user) {
    return <Navigate to="/staff-login" state={{ from: location }} replace />;
  }

  // Authenticated but not staff
  if (!isStaff) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-muted/30 p-4">
        <div className="text-center max-w-md">
          <h1 className="text-2xl font-bold text-foreground mb-2">Access Denied</h1>
          <p className="text-muted-foreground mb-4">
            Your account is not authorized to access the staff dashboard. 
            Please contact an administrator to get the appropriate role assigned.
          </p>
          <Navigate to="/staff-login" replace />
        </div>
      </div>
    );
  }

  // Check specific role requirement
  if (requiredRole && role !== requiredRole && role !== "developer") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-muted/30 p-4">
        <div className="text-center max-w-md">
          <h1 className="text-2xl font-bold text-foreground mb-2">Insufficient Permissions</h1>
          <p className="text-muted-foreground mb-4">
            You don't have the required permissions to access this page.
          </p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
