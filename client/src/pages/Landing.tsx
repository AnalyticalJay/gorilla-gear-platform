import { useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import { ArrowRight, Lock, Zap, BarChart3, Users, CheckCircle, Shield, Truck, TrendingUp } from "lucide-react";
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
          <div className="flex items-center gap-2">
            <div className="text-2xl font-bold text-accent">🦍</div>
            <div className="text-2xl font-bold">Gorilla Gear</div>
          </div>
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
      <section className="relative overflow-hidden py-20 md:py-40">
        <div className="absolute inset-0 -z-10 opacity-5">
          <div className="absolute inset-0 bg-gradient-to-br from-accent via-background to-background" />
        </div>
        <div className="container">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-6 inline-block rounded-full border border-accent/30 bg-accent/10 px-4 py-2">
              <p className="text-sm font-semibold text-accent">Premium Wholesale Platform</p>
            </div>
            <h1 className="mb-6 text-5xl font-bold leading-tight md:text-7xl">
              Wholesale Made <span className="text-accent">Powerful</span>
            </h1>
            <p className="mb-8 text-xl text-muted-foreground md:text-2xl">
              Secure, member-only ordering. Premium pricing protection. Streamlined wholesale workflows. Complete control.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 h-12 px-8 text-base" asChild>
                <a href="/register">
                  Get Started <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button size="lg" variant="outline" className="h-12 px-8 text-base">
                Watch Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="border-t border-border py-20 md:py-32">
        <div className="container">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-4xl font-bold md:text-5xl">Why Gorilla Gear</h2>
            <p className="text-lg text-muted-foreground">
              Built for wholesale professionals who demand security, efficiency, and control.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {/* Feature 1 */}
            <Card className="border-border bg-card p-8 hover:shadow-lg transition-shadow">
              <div className="mb-4 inline-block rounded-lg bg-accent/10 p-3">
                <Lock className="h-6 w-6 text-accent" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">Member-Only Access</h3>
              <p className="text-muted-foreground">
                Your pricing and product catalogue remain private and protected from public view.
              </p>
            </Card>

            {/* Feature 2 */}
            <Card className="border-border bg-card p-8 hover:shadow-lg transition-shadow">
              <div className="mb-4 inline-block rounded-lg bg-accent/10 p-3">
                <Shield className="h-6 w-6 text-accent" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">Premium Protection</h3>
              <p className="text-muted-foreground">
                Secure EFT payments, encrypted data, and compliance with industry standards.
              </p>
            </Card>

            {/* Feature 3 */}
            <Card className="border-border bg-card p-8 hover:shadow-lg transition-shadow">
              <div className="mb-4 inline-block rounded-lg bg-accent/10 p-3">
                <Zap className="h-6 w-6 text-accent" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">Streamlined Workflows</h3>
              <p className="text-muted-foreground">
                Quote builder, order tracking, and shipment management in one platform.
              </p>
            </Card>

            {/* Feature 4 */}
            <Card className="border-border bg-card p-8 hover:shadow-lg transition-shadow">
              <div className="mb-4 inline-block rounded-lg bg-accent/10 p-3">
                <TrendingUp className="h-6 w-6 text-accent" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">Growth Tools</h3>
              <p className="text-muted-foreground">
                Ambassador program, referral codes, and commission tracking built-in.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="border-t border-border py-20 md:py-32">
        <div className="container">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-4xl font-bold md:text-5xl">How It Works</h2>
            <p className="text-lg text-muted-foreground">
              Get started in minutes. Four simple steps to wholesale success.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-4">
            {/* Step 1 */}
            <div className="relative">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-accent/20 text-2xl font-bold text-accent">
                1
              </div>
              <h3 className="mb-2 text-xl font-semibold">Register</h3>
              <p className="text-muted-foreground">
                Complete your profile and await admin approval. Takes just 5 minutes.
              </p>
              {/* Connector line */}
              <div className="absolute left-8 top-16 hidden h-24 w-1 bg-gradient-to-b from-accent to-transparent md:block" />
            </div>

            {/* Step 2 */}
            <div className="relative">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-accent/20 text-2xl font-bold text-accent">
                2
              </div>
              <h3 className="mb-2 text-xl font-semibold">Browse & Quote</h3>
              <p className="text-muted-foreground">
                Explore our product catalogue and build custom quotes with real-time pricing.
              </p>
              <div className="absolute left-8 top-16 hidden h-24 w-1 bg-gradient-to-b from-accent to-transparent md:block" />
            </div>

            {/* Step 3 */}
            <div className="relative">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-accent/20 text-2xl font-bold text-accent">
                3
              </div>
              <h3 className="mb-2 text-xl font-semibold">Pay & Ship</h3>
              <p className="text-muted-foreground">
                Secure EFT payment. We handle packing and arrange courier delivery.
              </p>
              <div className="absolute left-8 top-16 hidden h-24 w-1 bg-gradient-to-b from-accent to-transparent md:block" />
            </div>

            {/* Step 4 */}
            <div className="relative">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-accent/20 text-2xl font-bold text-accent">
                4
              </div>
              <h3 className="mb-2 text-xl font-semibold">Track & Grow</h3>
              <p className="text-muted-foreground">
                Live tracking, ambassador rewards, and commission earnings in your dashboard.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="border-t border-border py-20 md:py-32 bg-card/50">
        <div className="container">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <h2 className="mb-8 text-4xl font-bold md:text-5xl">
                Everything You Need to Succeed
              </h2>
              <div className="space-y-4">
                {[
                  "Real-time product availability and pricing",
                  "Instant quote generation and approval tracking",
                  "Secure EFT payment processing",
                  "Live shipment tracking with courier integration",
                  "Ambassador program with 5% commissions",
                  "Comprehensive order history and reporting",
                ].map((benefit, idx) => (
                  <div key={idx} className="flex gap-3">
                    <CheckCircle className="h-6 w-6 flex-shrink-0 text-accent" />
                    <span className="text-lg">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <Card className="border-border bg-background p-8">
                <Truck className="mb-4 h-8 w-8 text-accent" />
                <h3 className="mb-2 text-xl font-semibold">Fast Fulfillment</h3>
                <p className="text-muted-foreground">
                  Orders packed and shipped within 24 hours. Track every step of the journey.
                </p>
              </Card>

              <Card className="border-border bg-background p-8">
                <Users className="mb-4 h-8 w-8 text-accent" />
                <h3 className="mb-2 text-xl font-semibold">Grow Your Network</h3>
                <p className="text-muted-foreground">
                  Earn commissions by referring other businesses. Build passive income.
                </p>
              </Card>

              <Card className="border-border bg-background p-8">
                <BarChart3 className="mb-4 h-8 w-8 text-accent" />
                <h3 className="mb-2 text-xl font-semibold">Detailed Analytics</h3>
                <p className="text-muted-foreground">
                  Track orders, commissions, and referrals. Export reports anytime.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border py-20 md:py-32">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="mb-6 text-4xl font-bold md:text-5xl">
              Ready to Transform Your Wholesale Business?
            </h2>
            <p className="mb-8 text-xl text-muted-foreground">
              Join hundreds of wholesale professionals already using Gorilla Gear to streamline their operations and grow their revenue.
            </p>
            <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 h-12 px-8 text-base" asChild>
              <a href="/register">
                Start Your Free Trial <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 py-12">
        <div className="container">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <div className="mb-4 text-xl font-bold">Gorilla Gear</div>
              <p className="text-sm text-muted-foreground">
                Private wholesale performance platform for professional buyers.
              </p>
            </div>
            <div>
              <h4 className="mb-4 font-semibold">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">Features</a></li>
                <li><a href="#" className="hover:text-foreground">Pricing</a></li>
                <li><a href="#" className="hover:text-foreground">Security</a></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 font-semibold">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">About</a></li>
                <li><a href="#" className="hover:text-foreground">Blog</a></li>
                <li><a href="#" className="hover:text-foreground">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 font-semibold">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">Privacy</a></li>
                <li><a href="#" className="hover:text-foreground">Terms</a></li>
                <li><a href="#" className="hover:text-foreground">Compliance</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2026 Gorilla Gear Nutrition. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
