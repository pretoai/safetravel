import { useAuth } from "@/hooks/use-auth";
import { useBeta } from "@/context/BetaContext";
import { Loader2 } from "lucide-react";
import { Navigate, useLocation } from "react-router-dom";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { user, isLoading } = useAuth();
  const { hasBetaAccess } = useBeta();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin text-border" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/auth" state={{ from: location }} replace />;
  }

  if (!hasBetaAccess) {
    return <Navigate to="/verify-beta" state={{ from: location }} replace />;
  }

  return <>{children}</>;
}