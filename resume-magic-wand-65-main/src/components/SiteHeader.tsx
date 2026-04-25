import { Link } from "@tanstack/react-router";
import { FileText } from "lucide-react";

export function SiteHeader() {
  return (
    <header className="no-print sticky top-0 z-40 w-full border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-primary text-primary-foreground shadow-soft">
            <FileText className="h-4 w-4" />
          </div>
          <span className="font-serif text-lg font-bold tracking-tight">Resumely</span>
        </Link>
        <nav className="flex items-center gap-1 text-sm">
          <Link
            to="/"
            className="rounded-md px-3 py-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            activeOptions={{ exact: true }}
            activeProps={{ className: "rounded-md px-3 py-2 text-foreground bg-secondary" }}
          >
            Home
          </Link>
          <Link
            to="/analyze"
            className="rounded-md px-3 py-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            activeProps={{ className: "rounded-md px-3 py-2 text-foreground bg-secondary" }}
          >
            Analyze
          </Link>
          <Link
            to="/build"
            className="rounded-md px-3 py-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            activeProps={{ className: "rounded-md px-3 py-2 text-foreground bg-secondary" }}
          >
            Build
          </Link>
        </nav>
      </div>
    </header>
  );
}