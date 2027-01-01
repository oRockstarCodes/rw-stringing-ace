import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "@/crm/AuthProvider";

export function RequireAuth() {
  const { user, profile, role, loading, profileReady, configured, signOut } = useAuth();
  const location = useLocation();

  if (!configured) {
    return <Navigate to="/crm/login" replace state={{ from: location }} />;
  }

  if (loading || !profileReady) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-muted-foreground">
        Loading…
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/crm/login" replace state={{ from: location }} />;
  }

  // the database refuses switched-off accounts anyway; this says why the screens would be empty
  if (!role) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-background p-4 text-center text-muted-foreground">
        <p>{profile ? "This account isn't switched on. Ask an admin." : "Could not load your account. Reload to try again."}</p>
        <button className="underline" onClick={() => signOut()}>
          Sign out
        </button>
      </div>
    );
  }

  return <Outlet />;
}
