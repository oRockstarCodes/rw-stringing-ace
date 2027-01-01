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
    "text-[13px] transition-colors",
    active ? "text-foreground font-semibold" : "text-foreground/75 hover:text-foreground",
    className,
  );
  return item.external ? (
    <a href={item.href} className={cls}>
      {item.label}
    </a>
  ) : (
    <Link to={item.href} className={cls} aria-current={active ? "page" : undefined}>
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

  useEffect(() => {
    document.title = title ? `${title} · ${me.name}` : me.name;
  }, [title]);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <div className="personal min-h-screen flex flex-col bg-background text-foreground">
      <ScrollToTop />
      <header
        className={cn(
          "top-0 z-50 transition-colors",
          overlay ? "fixed inset-x-0" : "sticky",
          clear ? "" : "bg-background/90 backdrop-blur-xl backdrop-saturate-150",
        )}
      >
        <div className="container flex h-12 max-w-5xl items-center justify-between">
          <Link to="/" className="text-sm font-semibold tracking-tight hover:text-accent transition-colors">
            {me.name}
          </Link>

          <nav className="hidden md:flex items-center gap-9" aria-label="Main navigation">
            {personalNav.map((item) => (
              <NavLink key={item.href} item={item} active={pathname === item.href} />
            ))}
          </nav>

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden -mr-2 p-2 hover:text-accent transition-colors"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {open && (
          <nav className="md:hidden container pb-4 flex flex-col items-start" aria-label="Mobile navigation">
            {personalNav.map((item) => (
              <NavLink key={item.href} item={item} active={pathname === item.href} className="self-stretch py-3 text-lg" />
            ))}
          </nav>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="mt-24 bg-card/75 md:mt-36">
        <div className="container max-w-5xl pb-8 pt-24 text-center">
          <h2 className="display text-4xl md:text-6xl">Get in touch</h2>
          <a
            href={me.links[0].href}
            className="mt-5 inline-block break-all text-xl text-accent underline-offset-4 hover:underline md:text-2xl"
          >
            {me.links[0].href.replace("mailto:", "")} <span aria-hidden="true">›</span>
          </a>
          <div className="mt-20 flex flex-col justify-between gap-3 border-t border-border pt-5 text-xs text-muted-foreground sm:flex-row">
            <p>
              © {new Date().getFullYear()} {me.name} · {me.location}
            </p>
            <div className="flex justify-center gap-5">
              {me.links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  {...(l.href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}
                  className="hover:text-foreground"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PersonalLayout;
