import { useEffect, useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import ScrollToTop from "@/components/ScrollToTop";
import { me, personalNav, type NavItem } from "@/data/personal";
import { cn } from "@/lib/utils";

interface PersonalLayoutProps {
  title?: string;
  /** Home page: the header floats over a full-screen hero and turns solid once scrolled. */
  overlay?: boolean;
  children: ReactNode;
}

const NavLink = ({ item, active, className }: { item: NavItem; active: boolean; className?: string }) => {
  const cls = cn(
    "text-sm font-medium transition-colors",
    active ? "text-accent" : "text-foreground/75 hover:text-accent",
    className,
  );
  return item.external ? (
    <a href={item.href} className={cls}>
      {item.label}
    </a>
  ) : (
    <Link to={item.href} className={cls}>
      {item.label}
    </Link>
  );
};

const PersonalLayout = ({ title, overlay, children }: PersonalLayoutProps) => {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (!overlay) return;
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [overlay]);
  const clear = overlay && !scrolled && !open;
  const caps = overlay && "font-mono text-[11px] font-semibold uppercase tracking-[0.2em]";

  useEffect(() => {
    document.title = title ? `${title} · ${me.name}` : me.name;
  }, [title]);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <ScrollToTop />
      <header
        className={cn(
          "top-0 z-50 border-b transition-colors",
          overlay ? "fixed inset-x-0" : "sticky",
          clear ? "border-transparent" : "border-border/60 bg-background/90 backdrop-blur-sm",
        )}
      >
        <div className={cn("flex h-16 items-center justify-between", overlay ? "px-6 md:h-20 md:px-12" : "container")}>
          {overlay ? (
            <Link to="/" className={cn("flex items-center gap-2.5 hover:text-accent transition-colors", caps)}>
              <span className="grid h-7 w-7 place-items-center rounded-full bg-accent font-display text-sm font-bold text-accent-foreground">
                {me.name[0]}
              </span>
              {me.name}
            </Link>
          ) : (
            <Link to="/" className="font-display text-lg font-bold tracking-tight hover:text-accent transition-colors">
              {me.handle}
              <span className="text-accent">.</span>
            </Link>
          )}

          <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
            {personalNav.map((item) => (
              <NavLink key={item.href} item={item} active={pathname === item.href} className={cn(caps)} />
            ))}
          </nav>

          {overlay && (
            <a
              href={me.links[0].href}
              target="_blank"
              rel="noreferrer"
              className={cn("hidden md:flex items-center gap-2 rounded-full border border-border px-4 py-2 hover:border-accent/50 transition-colors", caps)}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              {me.links[0].label}
            </a>
          )}

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 hover:text-accent transition-colors"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {open && (
          <nav className="md:hidden container pb-4 flex flex-col" aria-label="Mobile navigation">
            {personalNav.map((item) => (
              <NavLink key={item.href} item={item} active={pathname === item.href} className="py-3 text-base" />
            ))}
          </nav>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-border">
        <div className="container py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} {me.name} · {me.location}
          </p>
          <div className="flex gap-5">
            {me.links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="hover:text-accent transition-colors">
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PersonalLayout;
