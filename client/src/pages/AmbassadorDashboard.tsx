import { useState } from "react";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";
import {
  Copy,
  TrendingUp,
  Users,
  DollarSign,
  Link as LinkIcon,
  Calendar,
} from "lucide-react";
import { toast } from "sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Mock data
const AMBASSADOR_DATA = {
  referralCode: "GORILLA_AMBASSADOR_001",
  referralUrl: "https://gorilla.gear/ref/GORILLA_AMBASSADOR_001",
  totalReferrals: 12,
  activeCustomers: 8,
  totalCommissions: 45000,
  pendingCommissions: 5000,
  commissionRate: 5,
};

const COMMISSION_HISTORY = [
  {
    id: 1,
    orderId: 1001,
    customerName: "Smith Trading",
    orderTotal: 15000,
    commission: 750,
    status: "paid",
    date: "2026-07-02",
  },
  {
    id: 2,
    orderId: 1002,
    customerName: "Doe Enterprises",
    orderTotal: 8500,
    commission: 425,
    status: "paid",
    date: "2026-07-01",
  },
  {
    id: 3,
    orderId: 1003,
    customerName: "Johnson Corp",
    orderTotal: 12000,
    commission: 600,
    status: "pending",
    date: "2026-07-02",
  },
  {
    id: 4,
    orderId: 1004,
    customerName: "Williams Ltd",
    orderTotal: 6500,
    commission: 325,
    status: "pending",
    date: "2026-06-30",
  },
];

const REFERRALS = [
  {
    id: 1,
    name: "Smith Trading",
    email: "john@smith.com",
    referredDate: "2026-06-15",
    status: "active",
    totalOrders: 2,
    totalSpent: 23500,
  },
  {
    id: 2,
    name: "Doe Enterprises",
    email: "jane@doe.com",
    referredDate: "2026-06-20",
    status: "active",
    totalOrders: 1,
    totalSpent: 8500,
  },
  {
    id: 3,
    name: "Johnson Corp",
    email: "bob@johnson.com",
    referredDate: "2026-06-25",
    status: "pending",
    totalOrders: 0,
    totalSpent: 0,
  },
];

export default function AmbassadorDashboard() {
  const { user, logout, loading: authLoading } = useAuth();
  const [, navigate] = useLocation();

  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/");
    }
  }, [user, authLoading, navigate]);

  if (!user) {
    return null;
  }

  const handleCopyCode = () => {
    navigator.clipboard.writeText(AMBASSADOR_DATA.referralCode);
    toast.success("Referral code copied!");
  };

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(AMBASSADOR_DATA.referralUrl);
    toast.success("Referral URL copied!");
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="border-b border-border bg-card">
        <div className="container flex items-center justify-between py-4">
          <div className="text-2xl font-bold text-accent">Gorilla Gear Ambassador</div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">{user?.email}</span>
            <Button variant="outline" size="sm" onClick={() => {
              logout();
              navigate("/");
            }}>
              Logout
            </Button>
          </div>
        </div>
      </nav>

      <main className="container py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold">Ambassador Dashboard</h1>
          <p className="mt-2 text-muted-foreground">
            Track your referrals and earn commissions
          </p>
        </div>

        {/* KPI Cards */}
        <div className="mb-8 grid gap-4 md:grid-cols-4">
          <Card className="border-border bg-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Referrals</p>
                <p className="mt-2 text-3xl font-bold">{AMBASSADOR_DATA.totalReferrals}</p>
              </div>
              <Users className="h-8 w-8 text-accent" />
            </div>
          </Card>

          <Card className="border-border bg-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Customers</p>
                <p className="mt-2 text-3xl font-bold">{AMBASSADOR_DATA.activeCustomers}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-accent" />
            </div>
          </Card>

          <Card className="border-border bg-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Earned</p>
                <p className="mt-2 text-3xl font-bold">
                  R{AMBASSADOR_DATA.totalCommissions.toLocaleString()}
                </p>
              </div>
              <DollarSign className="h-8 w-8 text-accent" />
            </div>
          </Card>

          <Card className="border-border bg-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending Payout</p>
                <p className="mt-2 text-3xl font-bold">
                  R{AMBASSADOR_DATA.pendingCommissions.toLocaleString()}
                </p>
              </div>
              <Calendar className="h-8 w-8 text-accent" />
            </div>
          </Card>
        </div>

        {/* Referral Code Section */}
        <Card className="mb-8 border-border bg-card p-6">
          <h2 className="mb-6 text-xl font-bold">Your Referral Code</h2>

          <div className="grid gap-6 md:grid-cols-2">
            {/* Referral Code */}
            <div>
              <Label className="text-sm text-muted-foreground">Referral Code</Label>
              <div className="mt-2 flex gap-2">
                <Input
                  value={AMBASSADOR_DATA.referralCode}
                  readOnly
                  className="font-mono"
                />
                <Button
                  size="sm"
                  variant="outline"
                  onClick={handleCopyCode}
                >
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                Share this code with potential customers to earn {AMBASSADOR_DATA.commissionRate}% commission
              </p>
            </div>

            {/* Referral URL */}
            <div>
              <Label className="text-sm text-muted-foreground">Referral URL</Label>
              <div className="mt-2 flex gap-2">
                <Input
                  value={AMBASSADOR_DATA.referralUrl}
                  readOnly
                  className="font-mono text-xs"
                />
                <Button
                  size="sm"
                  variant="outline"
                  onClick={handleCopyUrl}
                >
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                Direct link for social media and email campaigns
              </p>
            </div>
          </div>
        </Card>

        {/* Tabs */}
        <Tabs defaultValue="commissions" className="space-y-6">
          <TabsList className="bg-card">
            <TabsTrigger value="commissions">Commission History</TabsTrigger>
            <TabsTrigger value="referrals">My Referrals</TabsTrigger>
          </TabsList>

          {/* Commission History Tab */}
          <TabsContent value="commissions">
            <Card className="border-border bg-card p-6">
              <h2 className="mb-6 text-xl font-bold">Commission History</h2>

              <div className="space-y-4">
                {COMMISSION_HISTORY.map(commission => (
                  <div
                    key={commission.id}
                    className="flex items-center justify-between rounded-lg border border-border bg-background p-4"
                  >
                    <div>
                      <p className="font-semibold">Order #{commission.orderId}</p>
                      <p className="text-sm text-muted-foreground">{commission.customerName}</p>
                      <p className="text-xs text-muted-foreground">
                        Order Total: R{commission.orderTotal.toLocaleString()}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">{commission.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-accent">
                        R{commission.commission.toLocaleString()}
                      </p>
                      <span
                        className={`inline-block rounded-full px-3 py-1 text-xs font-semibold mt-2 ${
                          commission.status === "paid"
                            ? "bg-green-500/20 text-green-500"
                            : "bg-yellow-500/20 text-yellow-500"
                        }`}
                      >
                        {commission.status === "paid" ? "Paid" : "Pending"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Referrals Tab */}
          <TabsContent value="referrals">
            <Card className="border-border bg-card p-6">
              <h2 className="mb-6 text-xl font-bold">My Referrals</h2>

              <div className="space-y-4">
                {REFERRALS.map(referral => (
                  <div
                    key={referral.id}
                    className="rounded-lg border border-border bg-background p-4"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-semibold">{referral.name}</p>
                        <p className="text-sm text-muted-foreground">{referral.email}</p>
                        <p className="mt-2 text-xs text-muted-foreground">
                          Referred: {referral.referredDate}
                        </p>
                      </div>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          referral.status === "active"
                            ? "bg-green-500/20 text-green-500"
                            : "bg-yellow-500/20 text-yellow-500"
                        }`}
                      >
                        {referral.status === "active" ? "Active" : "Pending"}
                      </span>
                    </div>

                    {referral.status === "active" && (
                      <div className="mt-4 grid gap-4 md:grid-cols-3 border-t border-border pt-4">
                        <div>
                          <p className="text-xs text-muted-foreground">Total Orders</p>
                          <p className="font-semibold">{referral.totalOrders}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Total Spent</p>
                          <p className="font-semibold">R{referral.totalSpent.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Your Commission</p>
                          <p className="font-semibold text-accent">
                            R{Math.round(referral.totalSpent * 0.05).toLocaleString()}
                          </p>
                        </div>
                      </div>
                    )}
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
