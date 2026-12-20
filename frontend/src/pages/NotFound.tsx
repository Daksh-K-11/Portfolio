import { Link, useLocation } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const NotFound = () => {
  const { pathname } = useLocation();
  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden px-6">
      <div aria-hidden className="absolute inset-0 bg-grid mask-radial" />
      <div aria-hidden className="absolute left-1/2 top-1/3 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-lime/10 blur-[110px]" />
      <div className="relative text-center">
        <p className="font-mono text-sm text-primary">404</p>
        <h1 className="mt-4 text-5xl font-semibold tracking-[-0.04em] sm:text-7xl">
          This page <span className="serif-accent text-primary">didn't ship</span>.
        </h1>
        <p className="mx-auto mt-5 max-w-md text-muted-foreground">
          Nothing lives at <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm">{pathname}</code>. The good stuff is on the home page.
        </p>
        <Link to="/" className="mt-10 inline-flex h-12 items-center gap-2 rounded-full bg-foreground px-6 font-medium text-background transition-transform hover:scale-[1.03]">
          <ArrowLeft className="h-4 w-4" /> Back to portfolio
        </Link>
      </div>
    </main>
  );
};

export default NotFound;
