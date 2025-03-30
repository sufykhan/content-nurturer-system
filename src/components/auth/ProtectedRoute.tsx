
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { User } from "@/lib/api/services/userService";

interface ProtectedRouteProps {
  requiredRole?: User['role'] | User['role'][];
  redirectTo?: string;
}

const ProtectedRoute = ({ 
  requiredRole, 
  redirectTo = "/login" 
}: ProtectedRouteProps) => {
  const { isAuthenticated, isLoading, hasRole } = useAuth();
  const location = useLocation();

  if (isLoading) {
    // Show loading state while checking authentication
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-lg">Loading...</p>
      </div>
    );
  }

  // Check if user is authenticated
  if (!isAuthenticated) {
    // Redirect to login page, but save the current location they were trying to access
    return <Navigate to={redirectTo} state={{ from: location }} replace />;
  }

  // If there's a required role, check if user has that role
  if (requiredRole && !hasRole(requiredRole)) {
    // User doesn't have the required role
    return <Navigate to="/unauthorized" replace />;
  }

  // User is authenticated and has required role, render the child routes
  return <Outlet />;
};

export default ProtectedRoute;
