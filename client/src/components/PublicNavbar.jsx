import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import ThemeToggle from "@/components/ThemeToggle";
import { USER_API_URL } from "@/lib/api";

const PublicNavbar = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let ignore = false;

    fetch(`${USER_API_URL}/me`, { credentials: "include" })
      .then(async (response) => {
        const data = await response.json();

        if (!ignore && response.ok && data.success) {
          setUser(data.user);
        }
      })
      .catch(() => {
        if (!ignore) {
          setUser(null);
        }
      })
      .finally(() => {
        if (!ignore) {
          setLoading(false);
        }
      });

    return () => {
      ignore = true;
    };
  }, []);

  const handleLogout = async () => {
    await fetch(`${USER_API_URL}/logout`, { credentials: "include" });
    setUser(null);
    navigate("/login");
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background/95 px-4 py-3 backdrop-blur dark:border-white/25 sm:px-6">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        <Link className="text-lg font-semibold text-foreground" to="/">
          Todo App
        </Link>

        <div className="flex items-center gap-2">
          <ThemeToggle />

          {!loading && user ? (
            <>
              <span className="text-sm font-medium text-foreground">
                {user.fullName}
              </span>
              <Button
                variant="outline"
                size="sm"
                type="button"
                onClick={handleLogout}
              >
                Logout
              </Button>
            </>
          ) : (
            <>
              <Button asChild variant="ghost" size="sm">
                <Link to="/login">Sign in</Link>
              </Button>

              <Button asChild size="sm">
                <Link to="/register">Create account</Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default PublicNavbar;
