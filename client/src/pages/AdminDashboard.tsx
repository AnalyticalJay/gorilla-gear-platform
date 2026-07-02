import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";
import { Users, FileText, Package, TrendingUp, CheckCircle, XCircle } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";

// Mock data
const PENDING_APPROVALS = [
  {
    id: 1,
    name: "John Smith",
    email: "john@example.com",
    company: "Smith Trading",
    submittedAt: "2026-07-01",
  },
  {
    id: 2,
    name: "Jane Doe",
    email: "jane@example.com",
    company: "Doe Enterprises",
    submittedAt: "2026-07-02",
  },
];

const PENDING_QUOTES = [
  {
    id: 101,
    customer: "Smith Trading",
    items: 5,
    total: 15000,
    submittedAt: "2026-07-02",
    status: "pending",
  },
  {
    id: 102,
    customer: "Doe Enterprises",
    items: 3,
    total: 8500,
    submittedAt: "2026-07-01",
    status: "pending",
  },
];

const RECENT_ORDERS = [
  {
    id: 1001,
    customer: "Smith Trading",
    total: 15000,
    status: "shipped",
    createdAt: "2026-06-28",
  },
  {
    id: 1002,
    customer: "Doe Enterprises",
    total: 8500,
    status: "processing",
    createdAt: "2026-06-29",
  },
];

export default function AdminDashboard() {
  const { user, isAuthenticated } = useAuth();
  const [, navigate] = useLocation();

  if (!isAuthenticated || user?.role !== "admin") {
    navigate("/");
    return null;
  }

  const handleApproveUser = (userId: number) => {
    // TODO: Call approve user API
    toast.success("User approved");
  };

  const handleRejectUser = (userId: number) => {
    // TODO: Call reject user API
    toast.success("User rejected");
  };

  const handleApproveQuote = (quoteId: number) => {
    // TODO: Call approve quote API
    toast.success("Quote approved");
  };

  const handleRejectQuote = (quoteId: number) => {
    // TODO: Call reject quote API
    toast.success("Quote rejected");
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="border-b border-border bg-card">
        <div className="container flex items-center justify-between py-4">
          <div className="text-2xl font-bold text-accent">Gorilla Gear Admin</div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">{user?.email}</span>
            <Button variant="outline" size="sm">
              Logout
            </Button>
          </div>
        </div>
      </nav>

      <main className="container py-8">
        {/* KPI Cards */}
        <div className="mb-8 grid gap-4 md:grid-cols-4">
          <Card className="border-border bg-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending Approvals</p>
                <p className="mt-2 text-3xl font-bold">{PENDING_APPROVALS.length}</p>
              </div>
              <Users className="h-8 w-8 text-accent" />
            </div>
          </Card>

          <Card className="border-border bg-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending Quotes</p>
                <p className="mt-2 text-3xl font-bold">{PENDING_QUOTES.length}</p>
              </div>
              <FileText className="h-8 w-8 text-accent" />
            </div>
          </Card>

          <Card className="border-border bg-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Recent Orders</p>
                <p className="mt-2 text-3xl font-bold">{RECENT_ORDERS.length}</p>
              </div>
              <Package className="h-8 w-8 text-accent" />
            </div>
          </Card>

          <Card className="border-border bg-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Revenue</p>
                <p className="mt-2 text-3xl font-bold">R47.5K</p>
              </div>
              <TrendingUp className="h-8 w-8 text-accent" />
            </div>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="approvals" className="space-y-6">
          <TabsList className="bg-card">
            <TabsTrigger value="approvals">Member Approvals</TabsTrigger>
            <TabsTrigger value="quotes">Quote Review</TabsTrigger>
            <TabsTrigger value="orders">Recent Orders</TabsTrigger>
          </TabsList>

          {/* Member Approvals Tab */}
          <TabsContent value="approvals">
            <Card className="border-border bg-card p-6">
              <h2 className="mb-6 text-xl font-bold">Pending Member Approvals</h2>

              {PENDING_APPROVALS.length === 0 ? (
                <p className="text-muted-foreground">No pending approvals</p>
              ) : (
                <div className="space-y-4">
                  {PENDING_APPROVALS.map(user => (
                    <div
                      key={user.id}
                      className="flex items-center justify-between rounded-lg border border-border bg-background p-4"
                    >
                      <div>
                        <p className="font-semibold">{user.name}</p>
                        <p className="text-sm text-muted-foreground">{user.email}</p>
                        <p className="text-sm text-muted-foreground">{user.company}</p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          Submitted: {user.submittedAt}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          className="bg-accent text-accent-foreground hover:bg-accent/90"
                          onClick={() => handleApproveUser(user.id)}
                        >
                          <CheckCircle className="mr-1 h-4 w-4" />
                          Approve
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleRejectUser(user.id)}
                        >
                          <XCircle className="mr-1 h-4 w-4" />
                          Reject
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </TabsContent>

          {/* Quote Review Tab */}
          <TabsContent value="quotes">
            <Card className="border-border bg-card p-6">
              <h2 className="mb-6 text-xl font-bold">Pending Quote Review</h2>

              {PENDING_QUOTES.length === 0 ? (
                <p className="text-muted-foreground">No pending quotes</p>
              ) : (
                <div className="space-y-4">
                  {PENDING_QUOTES.map(quote => (
                    <div
                      key={quote.id}
                      className="flex items-center justify-between rounded-lg border border-border bg-background p-4"
                    >
                      <div>
                        <p className="font-semibold">Quote #{quote.id}</p>
                        <p className="text-sm text-muted-foreground">{quote.customer}</p>
                        <p className="text-sm text-muted-foreground">
                          {quote.items} items • R{quote.total.toLocaleString()}
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          Submitted: {quote.submittedAt}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          className="bg-accent text-accent-foreground hover:bg-accent/90"
                          onClick={() => handleApproveQuote(quote.id)}
                        >
                          <CheckCircle className="mr-1 h-4 w-4" />
                          Approve
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleRejectQuote(quote.id)}
                        >
                          <XCircle className="mr-1 h-4 w-4" />
                          Reject
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </TabsContent>

          {/* Recent Orders Tab */}
          <TabsContent value="orders">
            <Card className="border-border bg-card p-6">
              <h2 className="mb-6 text-xl font-bold">Recent Orders</h2>

              <div className="space-y-4">
                {RECENT_ORDERS.map(order => (
                  <div
                    key={order.id}
                    className="flex items-center justify-between rounded-lg border border-border bg-background p-4"
                  >
                    <div>
                      <p className="font-semibold">Order #{order.id}</p>
                      <p className="text-sm text-muted-foreground">{order.customer}</p>
                      <p className="text-sm text-muted-foreground">
                        R{order.total.toLocaleString()} • {order.createdAt}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          order.status === "shipped"
                            ? "bg-accent/20 text-accent"
                            : "bg-yellow-500/20 text-yellow-500"
                        }`}
                      >
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </span>
                      <Button size="sm" variant="outline">
                        View Details
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
