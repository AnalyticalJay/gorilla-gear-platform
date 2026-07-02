import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

/**
 * Dashboard placeholder for authenticated users.
 * This will be replaced with the full customer/admin dashboard in subsequent phases.
 */
export default function Home() {
  const { user, loading, logout } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-accent" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <nav className="border-b border-border bg-card">
        <div className="container flex items-center justify-between py-4">
          <div className="text-2xl font-bold text-accent">Gorilla Gear</div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">{user?.email}</span>
            <Button variant="outline" size="sm" onClick={() => logout()}>
              Logout
            </Button>
          </div>
        </div>
      </nav>

      <main className="container py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold">Welcome to Your Dashboard</h1>
          <p className="mt-2 text-muted-foreground">
            Role: <span className="font-semibold text-foreground">{user?.role}</span>
          </p>
        </div>

        <div className="rounded-lg border border-border bg-card p-8 text-center">
          <p className="text-lg text-muted-foreground">
            Dashboard features coming soon. This is where your member profile, quotes, orders, and tracking will appear.
          </p>
        </div>
      </main>
    </div>
  );
}
