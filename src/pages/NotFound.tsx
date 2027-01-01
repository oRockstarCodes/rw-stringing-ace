import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import PersonalLayout from "@/components/personal/PersonalLayout";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404: route not found:", location.pathname);
  }, [location.pathname]);

  return (
    <PersonalLayout title="Not found">
      <section className="enter container max-w-5xl py-14 md:py-24">
        <h1 className="display text-4xl sm:text-6xl md:text-7xl">Page not found</h1>
        <p className="mt-6 max-w-2xl break-words text-xl leading-snug text-muted-foreground">
          Nothing lives at <span className="text-foreground">{location.pathname}</span>. It may have moved.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link
            to="/"
            className="rounded-full bg-accent px-6 py-3.5 font-bold text-accent-foreground transition-colors hover:bg-accent/90"
          >
            Go to the home page
          </Link>
          <button type="button" onClick={() => window.history.back()} className="link font-medium">
            Go back
          </button>
        </div>
      </section>
    </PersonalLayout>
  );
};

export default NotFound;
