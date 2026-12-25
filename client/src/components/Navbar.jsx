import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import ThemeToggle from "@/components/ThemeToggle";



const Navbar = () => {
  const location = useLocation();

  if (location.pathname === "/todo") {
    return null;
  }

  return (
    <nav className="sticky top-0 z-50 border-b border-black/60 bg-card/95 px-4 py-3 backdrop-blur dark:border-white/45 sm:px-6">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        <Link
          className="font-mono text-lg font-black tracking-[0.18em] text-foreground transition-colors hover:text-primary"
          to="/todo"
        >
          TODO APP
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

export default Navbar;
