import { Link, useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Briefcase, Settings, UserCircle, Home, LogOut } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/context/AuthContext";

interface NavigationProps {
  variant?: "header" | "sidebar";
}

export const Navigation = ({ variant = "header" }: NavigationProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, user, logout } = useAuth();
  const isAdminPage = location.pathname === "/admin";
  const isStudentPage = location.pathname === "/student-portal";

  const navItems = [
    { to: "/", label: "Home", icon: Home },
    { to: "/internships", label: "Internships", icon: Briefcase },
    { to: "/student-portal", label: "Student Portal", icon: UserCircle },
    { to: "/admin", label: "Admin Portal", icon: Settings },
  ];

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully!");
    navigate("/");
  };

  if (variant === "sidebar") {
    return (
      <nav className="flex flex-col space-y-2 p-4">
        {navItems.map(({ to, label, icon: Icon }) => (
          <Link key={to} to={to}>
            <Button variant="navigation" className="w-full justify-start">
              <Icon className="mr-2 h-4 w-4" />
              {label}
            </Button>
          </Link>
        ))}
      </nav>
    );
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
      <div className="container flex h-16 max-w-screen-2xl items-center justify-between px-4">
        <Link to="/" className="flex items-center space-x-2">
          <Briefcase className="h-8 w-8 text-primary" />
          <span className="text-xl font-bold bg-gradient-hero bg-clip-text text-transparent">
            InternHub
          </span>
        </Link>

        <nav className="hidden md:flex items-center space-x-2">
          {navItems.slice(1).map(({ to, label }) => (
            <Link key={to} to={to}>
              <Button variant="ghost" size="sm">
                {label}
              </Button>
            </Link>
          ))}
        </nav>

        <div className="flex items-center space-x-2">
          {isAuthenticated && (isAdminPage || isStudentPage) && (
            <>
              <span className="text-sm text-muted-foreground hidden md:block">
                {user?.name} ({user?.role === "admin" ? "Admin" : "Student"})
              </span>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </>
          )}
          {!isAuthenticated && (
            <>
              <Link to="/register">
                <Button variant="student" size="sm">
                  Login / Register
                </Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};