import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { Droplets, LogOut, User } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { backend } from "../utils/backendClient";

export function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const { userToken, userName, adminToken, logoutUser, logoutAdmin } =
    useAuth();

  const handleUserLogout = async () => {
    if (userToken) {
      try {
        await backend.logoutUser(userToken);
      } catch {}
    }
    logoutUser();
    navigate({ to: "/" });
  };

  const handleAdminLogout = async () => {
    if (adminToken) {
      try {
        await backend.adminLogout(adminToken);
      } catch {}
    }
    logoutAdmin();
    navigate({ to: "/admin" });
  };

  const isAdmin = !!adminToken;
  const isUser = !!userToken;

  const navLinkClass = (path: string) =>
    cn(
      "px-3 py-2 rounded-md text-sm font-medium transition-colors",
      location.pathname === path
        ? "bg-accent text-accent-foreground"
        : "text-muted-foreground hover:text-foreground hover:bg-muted",
    );

  return (
    <header className="sticky top-0 z-50 bg-card border-b border-border shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link
            to="/"
            className="flex items-center gap-2 text-primary font-display font-bold text-xl"
          >
            <Droplets className="w-7 h-7 text-primary" />
            <span className="hidden sm:inline">Village Water Reporter</span>
            <span className="sm:hidden">VWR</span>
          </Link>

          <nav className="flex items-center gap-1 sm:gap-2 flex-wrap">
            {!isAdmin && (
              <>
                <Link
                  to="/"
                  data-ocid="nav.home.link"
                  className={navLinkClass("/")}
                >
                  Home
                </Link>
                {isUser && (
                  <>
                    <Link
                      to="/submit"
                      data-ocid="nav.submit.link"
                      className={navLinkClass("/submit")}
                    >
                      Submit Problem
                    </Link>
                    <Link
                      to="/my-reports"
                      data-ocid="nav.reports.link"
                      className={navLinkClass("/my-reports")}
                    >
                      My Reports
                    </Link>
                  </>
                )}
                <Link
                  to="/admin"
                  data-ocid="nav.admin.link"
                  className={navLinkClass("/admin")}
                >
                  Admin
                </Link>
              </>
            )}
            {isAdmin && (
              <Link
                to="/admin/dashboard"
                data-ocid="nav.dashboard.link"
                className={navLinkClass("/admin/dashboard")}
              >
                Dashboard
              </Link>
            )}

            {isUser && !isAdmin && (
              <div className="flex items-center gap-2 ml-2">
                <span className="text-sm text-muted-foreground flex items-center gap-1">
                  <User className="w-4 h-4" />
                  <span className="hidden sm:inline">{userName}</span>
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleUserLogout}
                  data-ocid="nav.logout.button"
                >
                  <LogOut className="w-4 h-4 mr-1" />
                  Logout
                </Button>
              </div>
            )}
            {isAdmin && (
              <Button
                variant="outline"
                size="sm"
                onClick={handleAdminLogout}
                data-ocid="nav.admin_logout.button"
                className="ml-2"
              >
                <LogOut className="w-4 h-4 mr-1" />
                Logout
              </Button>
            )}
            {!isUser && !isAdmin && (
              <div className="flex items-center gap-1 ml-2">
                <Link to="/login">
                  <Button
                    variant="outline"
                    size="sm"
                    data-ocid="nav.login.button"
                  >
                    Login
                  </Button>
                </Link>
                <Link to="/register">
                  <Button size="sm" data-ocid="nav.register.button">
                    Register
                  </Button>
                </Link>
              </div>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
