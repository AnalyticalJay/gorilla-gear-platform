import { Button } from "@/components/ui/button";
import { useEffect } from "react";
import { Card } from "@/components/ui/card";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import { ArrowRight, Lock, Zap, BarChart3, Users } from "lucide-react";
import { useLocation } from "wouter";

export default function Landing() {
  const { isAuthenticated } = useAuth();
  const [, navigate] = useLocation();

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/dashboard");
    }
  }, [isAuthenticated, navigate]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
        <div className="container flex items-center justify-between py-4">
          <div className="text-2xl font-bold text-accent">Gorilla Gear</div>
          <div className="flex gap-4">
            <Button variant="ghost" asChild>
              <a href={getLoginUrl()}>Login</a>
            </Button>
            <Button className="bg-accent text-accent-foreground hover:bg-accent/90" asChild>
              <a href="/register">Register</a>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-5xl font-bold leading-tight md:text-6xl">
              Private Wholesale Performance Platform
            </h1>
            <p className="mb-8 text-xl text-muted-foreground">
              Secure, member-only ordering. Premium pricing protection. Streamlined wholesale workflows.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90" asChild>
              <a href="/register">
                Get Started <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
              <Button size="lg" variant="outline">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="border-t border-border py-20 md:py-32">
        <div className="container">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-4xl font-bold">Why Gorilla Gear</h2>
            <p className="text-lg text-muted-foreground">
              Built for wholesale professionals who demand security, efficiency, and control.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {/* Feature 1 */}
            <Card className="border-border bg-card p-8">
              <Lock className="mb-4 h-8 w-8 text-accent" />
              <h3 className="mb-2 text-xl font-semibold">Member-Only Access</h3>
              <p className="text-muted-foreground">
                Your pricing and product catalogue remain private and protected from public view.
              </p>
            </Card>

            {/* Feature 2 */}
            <Card className="border-border bg-card p-8">
              <Zap className="mb-4 h-8 w-8 text-accent" />
              <h3 className="mb-2 text-xl font-semibold">Streamlined Ordering</h3>
              <p className="text-muted-foreground">
                Build quotes, submit requests, and track orders—all in one secure platform.
              </p>
            </Card>

            {/* Feature 3 */}
            <Card className="border-border bg-card p-8">
              <BarChart3 className="mb-4 h-8 w-8 text-accent" />
              <h3 className="mb-2 text-xl font-semibold">Complete Control</h3>
              <p className="text-muted-foreground">
                Admins have full visibility into inventory, orders, payments, and shipments.
              </p>
            </Card>

            {/* Feature 4 */}
            <Card className="border-border bg-card p-8">
              <Users className="mb-4 h-8 w-8 text-accent" />
              <h3 className="mb-2 text-xl font-semibold">Ambassador Program</h3>
              <p className="text-muted-foreground">
                Reward referral partners with automated commission tracking and payouts.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="border-t border-border py-20 md:py-32">
        <div className="container">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-4xl font-bold">How It Works</h2>
            <p className="text-lg text-muted-foreground">
              From registration to delivery in four simple steps.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-4">
            {/* Step 1 */}
            <div className="relative">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-accent text-accent-foreground font-bold">
                1
              </div>
              <h3 className="mb-2 text-lg font-semibold">Register & Approve</h3>
              <p className="text-muted-foreground">
                Sign up and wait for admin approval to access the member-only catalogue.
              </p>
            </div>

            {/* Step 2 */}
            <div className="relative">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-accent text-accent-foreground font-bold">
                2
              </div>
              <h3 className="mb-2 text-lg font-semibold">Build & Submit</h3>
              <p className="text-muted-foreground">
                Browse products, build your quote, and submit for admin review.
              </p>
            </div>

            {/* Step 3 */}
            <div className="relative">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-accent text-accent-foreground font-bold">
                3
              </div>
              <h3 className="mb-2 text-lg font-semibold">Pay via EFT</h3>
              <p className="text-muted-foreground">
                Receive approved quote with EFT banking details and submit payment.
              </p>
            </div>

            {/* Step 4 */}
            <div className="relative">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-accent text-accent-foreground font-bold">
                4
              </div>
              <h3 className="mb-2 text-lg font-semibold">Track & Receive</h3>
              <p className="text-muted-foreground">
                Monitor shipment status and receive your order with full tracking.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="border-t border-border bg-card py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="mb-4 text-3xl font-bold">Ready to Get Started?</h2>
            <p className="mb-8 text-lg text-muted-foreground">
              Join our member community and experience premium wholesale ordering.
            </p>
            <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90" asChild>
              <a href="/register">
                Create Your Account <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-background py-8">
        <div className="container">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <div className="text-muted-foreground">
              &copy; 2026 Gorilla Gear Nutrition. All rights reserved.
            </div>
            <div className="flex gap-6 text-muted-foreground">
              <a href="#" className="hover:text-foreground">Privacy</a>
              <a href="#" className="hover:text-foreground">Terms</a>
              <a href="#" className="hover:text-foreground">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
