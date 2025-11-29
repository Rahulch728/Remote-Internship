import { Navigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: "admin" | "applicant";
}

const ProtectedRoute = ({ children, requiredRole }: ProtectedRouteProps) => {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) {
    toast.error("Please login to access this page");
    return <Navigate to="/register" replace />;
  }

  if (requiredRole && user?.role !== requiredRole) {
    toast.error(`Access denied. ${requiredRole === "admin" ? "Admin" : "Student"} access required.`);
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;

