import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const location = useLocation();
  const hasBetaAccess = localStorage.getItem('betaAccess') === 'true';

  if (!hasBetaAccess) {
    // Redirect to the beta access verification page
    return <Navigate to="/verify-beta" state={{ from: location }} replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute; 