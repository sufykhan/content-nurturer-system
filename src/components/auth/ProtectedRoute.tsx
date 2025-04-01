
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { User } from "@/lib/api/services/userService";
import { useState, useEffect } from "react";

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
  const [hasAccess, setHasAccess] = useState(false);
  const [checkingAccess, setCheckingAccess] = useState(true);
  
  useEffect(() => {
    // Function to check if user has the required role from either context or localStorage
    const checkUserAccess = () => {
      // First, check if authenticated via context
      if (!isAuthenticated) {
        setHasAccess(false);
        setCheckingAccess(false);
        return;
      }
      
      // If no role required, authenticated user is enough
      if (!requiredRole) {
        setHasAccess(true);
        setCheckingAccess(false);
        return;
      }
      
      // Check if user has role via context
      if (hasRole(requiredRole)) {
        setHasAccess(true);
        setCheckingAccess(false);
        return;
      }
      
      // Finally check localStorage as a backup
      try {
        const userJson = localStorage.getItem('user');
        if (userJson) {
          const userData = JSON.parse(userJson);
          const userRole = userData.role;
          
          if (Array.isArray(requiredRole)) {
            setHasAccess(requiredRole.includes(userRole));
          } else {
            setHasAccess(userRole === requiredRole);
          }
        } else {
          setHasAccess(false);
        }
      } catch (e) {
        console.error('Error checking role from localStorage:', e);
        setHasAccess(false);
      }
      
      setCheckingAccess(false);
    };
    
    if (!isLoading) {
      checkUserAccess();
    }
  }, [isAuthenticated, isLoading, hasRole, requiredRole]);

  if (isLoading || checkingAccess) {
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
  if (requiredRole && !hasAccess) {
    // User doesn't have the required role
    return <Navigate to="/unauthorized" replace />;
  }

  // User is authenticated and has required role, render the child routes
  return <Outlet />;
};

export default ProtectedRoute;
