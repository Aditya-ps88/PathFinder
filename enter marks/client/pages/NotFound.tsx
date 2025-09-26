import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div className="container py-16">
      <div className="mx-auto max-w-xl text-center">
        <h1 className="text-5xl font-extrabold tracking-tight mb-4 text-primary">404</h1>
        <p className="text-base text-muted-foreground mb-6">This page doesn’t exist yet.</p>
        <a href="/" className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">
          Go back home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
