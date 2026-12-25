import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import ThemeToggle from "@/components/ThemeToggle";

const PublicNavbar = () => {
  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background/95 px-4 py-3 backdrop-blur dark:border-white/25 sm:px-6">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        <Link className="text-lg font-semibold text-foreground" to="/">
          Todo App
        </Link>

        <div className="flex items-center gap-2">
          <ThemeToggle />

          <Button asChild variant="ghost" size="sm">
            <Link to="/login">Sign in</Link>
          </Button>

          <Button asChild size="sm">
            <Link to="/register">Create account</Link>
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default PublicNavbar;
