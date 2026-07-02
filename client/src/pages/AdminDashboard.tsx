import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { useLocation } from "wouter";
import { toast } from "sonner";
import {
  CheckCircle,
  XCircle,
  AlertCircle,
  TrendingUp,
  Users,
  FileText,
  Package,
  Loader2,
  Download,
  BarChart3,
  Eye,
  Trash2,
  Edit,
  ArrowUpRight,
  ArrowDownLeft,
} from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { AdminDashboardSkeleton, TabContentSkeleton } from "@/components/SkeletonLoader";

export default function AdminDashboard() {
  const { user } = useAuth();
  const [, navigate] = useLocation();
  const [selectedTab, setSelectedTab] = useState("overview");
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [selectedQuote, setSelectedQuote] = useState<any>(null);
  const [rejectReason, setRejectReason] = useState("");

  // Redirect if not admin
  if (user?.role !== "admin") {
    navigate("/");
    return null;
  }

  // Fetch data
  const { data: pendingApprovals, isLoading: loadingApprovals, refetch: refetchApprovals } = trpc.admin.getPendingApprovals.useQuery();
  const { data: pendingQuotes, isLoading: loadingQuotes, refetch: refetchQuotes } = trpc.admin.getPendingQuotes.useQuery();

  // Show skeleton while loading
  if (loadingApprovals || loadingQuotes) {
    return <AdminDashboardSkeleton />;
  }

  // Mutations
  const approveMutation = trpc.admin.approveUser.useMutation({
    onSuccess: () => {
      toast.success("User approved!");
      setSelectedUser(null);
      refetchApprovals();
    },
    onError: (error) => {
      toast.error(error.message || "Failed to approve user");
    },
  });

  const rejectMutation = trpc.admin.rejectUser.useMutation({
    onSuccess: () => {
      toast.success("User rejected");
      setSelectedUser(null);
      refetchApprovals();
    },
    onError: (error) => {
      toast.error(error.message || "Failed to reject user");
    },
  });

  const approveQuoteMutation = trpc.admin.approveQuote.useMutation({
    onSuccess: () => {
      toast.success("Quote approved!");
      setSelectedQuote(null);
      refetchQuotes();
    },
    onError: (error) => {
      toast.error(error.message || "Failed to approve quote");
    },
  });

  const rejectQuoteMutation = trpc.admin.rejectQuote.useMutation({
    onSuccess: () => {
      toast.success("Quote rejected");
      setSelectedQuote(null);
      refetchQuotes();
    },
    onError: (error) => {
      toast.error(error.message || "Failed to reject quote");
    },
  });

  // Mock KPI data
  const kpiData = {
    totalMembers: 156,
    pendingApprovals: pendingApprovals?.length || 0,
    totalQuotes: 342,
    totalRevenue: 125000,
    revenueChange: 12.5,
    ordersThisMonth: 45,
    ordersChange: 8.3,
    ambassadors: 23,
    ambassadorsChange: 3,
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-card">
        <div className="container py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold">Admin Dashboard</h1>
              <p className="text-muted-foreground mt-2">Manage approvals, quotes, orders, and platform analytics</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Welcome back,</p>
              <p className="font-semibold">{user?.name}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container py-8">
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="approvals">
              Approvals <span className="ml-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-red-500/20 text-xs text-red-500">{kpiData.pendingApprovals}</span>
            </TabsTrigger>
            <TabsTrigger value="quotes">
              Quotes <span className="ml-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-yellow-500/20 text-xs text-yellow-500">{pendingQuotes?.length || 0}</span>
            </TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-8">
            {/* KPI Cards */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <Card className="border-border bg-card p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Members</p>
                    <p className="text-3xl font-bold mt-2">{kpiData.totalMembers}</p>
                  </div>
                  <Users className="h-8 w-8 text-accent opacity-50" />
                </div>
              </Card>

              <Card className="border-border bg-card p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Pending Approvals</p>
                    <p className="text-3xl font-bold mt-2 text-red-500">{kpiData.pendingApprovals}</p>
                  </div>
                  <AlertCircle className="h-8 w-8 text-red-500 opacity-50" />
                </div>
              </Card>

              <Card className="border-border bg-card p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Revenue</p>
                    <p className="text-3xl font-bold mt-2">R{(kpiData.totalRevenue / 1000).toFixed(0)}k</p>
                    <p className="text-xs text-green-500 mt-1 flex items-center gap-1">
                      <ArrowUpRight className="h-3 w-3" />
                      {kpiData.revenueChange}% this month
                    </p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-accent opacity-50" />
                </div>
              </Card>

              <Card className="border-border bg-card p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Active Ambassadors</p>
                    <p className="text-3xl font-bold mt-2">{kpiData.ambassadors}</p>
                    <p className="text-xs text-green-500 mt-1 flex items-center gap-1">
                      <ArrowUpRight className="h-3 w-3" />
                      +{kpiData.ambassadorsChange} this month
                    </p>
                  </div>
                  <Users className="h-8 w-8 text-accent opacity-50" />
                </div>
              </Card>
            </div>

            {/* Recent Activity */}
            <div className="grid gap-8 md:grid-cols-2">
              {/* Recent Quotes */}
              <Card className="border-border bg-card p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <FileText className="h-5 w-5 text-accent" />
                  Recent Quotes
                </h3>
                <div className="space-y-3">
                  {[
                    { id: 1, customer: "John Doe", amount: "R 15,000", status: "pending", date: "Today" },
                    { id: 2, customer: "Jane Smith", amount: "R 8,500", status: "approved", date: "Yesterday" },
                    { id: 3, customer: "Bob Johnson", amount: "R 22,000", status: "pending", date: "2 days ago" },
                  ].map(quote => (
                    <div key={quote.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition">
                      <div>
                        <p className="font-medium">{quote.customer}</p>
                        <p className="text-sm text-muted-foreground">{quote.date}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">{quote.amount}</p>
                        <p className={`text-xs ${quote.status === "approved" ? "text-green-500" : "text-yellow-500"}`}>
                          {quote.status === "approved" ? "Approved" : "Pending"}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Recent Orders */}
              <Card className="border-border bg-card p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Package className="h-5 w-5 text-accent" />
                  Recent Orders
                </h3>
                <div className="space-y-3">
                  {[
                    { id: 1, customer: "Alice Brown", status: "shipped", date: "Today" },
                    { id: 2, customer: "Charlie Davis", status: "packing", date: "Yesterday" },
                    { id: 3, customer: "Diana Evans", status: "payment_received", date: "2 days ago" },
                  ].map(order => (
                    <div key={order.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition">
                      <div>
                        <p className="font-medium">{order.customer}</p>
                        <p className="text-sm text-muted-foreground">{order.date}</p>
                      </div>
                      <div className="text-right">
                        <p className={`text-xs font-semibold ${
                          order.status === "shipped" ? "text-blue-500" :
                          order.status === "packing" ? "text-yellow-500" :
                          "text-green-500"
                        }`}>
                          {order.status === "shipped" ? "Shipped" : order.status === "packing" ? "Packing" : "Payment Received"}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </TabsContent>

          {/* Approvals Tab */}
          <TabsContent value="approvals" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Pending Member Approvals</h2>
              <p className="text-sm text-muted-foreground">{kpiData.pendingApprovals} pending</p>
            </div>

            {loadingApprovals ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-accent" />
              </div>
            ) : pendingApprovals && pendingApprovals.length > 0 ? (
              <div className="space-y-4">
                {pendingApprovals.map(({ user: u, profile }) => (
                  <Card key={u.id} className="border-border bg-card p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold">{profile?.firstName} {profile?.lastName}</h3>
                        <p className="text-sm text-muted-foreground">{u.email}</p>
                        <div className="mt-4 grid gap-4 md:grid-cols-2">
                          <div>
                            <p className="text-xs text-muted-foreground">Phone</p>
                            <p className="font-medium">{profile?.phone}</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Company</p>
                            <p className="font-medium">{profile?.company || "N/A"}</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Address</p>
                            <p className="font-medium">{profile?.city}, {profile?.province}</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Applied</p>
                            <p className="font-medium">{new Date(u.createdAt).toLocaleDateString()}</p>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2 ml-4">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button
                              size="sm"
                              className="bg-accent text-accent-foreground hover:bg-accent/90"
                              onClick={() => setSelectedUser(u)}
                            >
                              <CheckCircle className="h-4 w-4 mr-2" />
                              Approve
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Approve Member</DialogTitle>
                            </DialogHeader>
                            <div className="space-y-4">
                              <p>Are you sure you want to approve <strong>{profile?.firstName} {profile?.lastName}</strong>?</p>
                              <div className="flex gap-2">
                                <Button
                                  variant="outline"
                                  onClick={() => setSelectedUser(null)}
                                >
                                  Cancel
                                </Button>
                                <Button
                                  className="bg-accent text-accent-foreground hover:bg-accent/90"
                                  onClick={() => {
                                    approveMutation.mutate({ userId: u.id });
                                  }}
                                  disabled={approveMutation.isPending}
                                >
                                  {approveMutation.isPending ? "Approving..." : "Approve"}
                                </Button>
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>

                        <Dialog>
                          <DialogTrigger asChild>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => setSelectedUser(u)}
                            >
                              <XCircle className="h-4 w-4 mr-2" />
                              Reject
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Reject Member</DialogTitle>
                            </DialogHeader>
                            <div className="space-y-4">
                              <p>Are you sure you want to reject <strong>{profile?.firstName} {profile?.lastName}</strong>?</p>
                              <div>
                                <Label htmlFor="reason">Reason (optional)</Label>
                                <Textarea
                                  id="reason"
                                  placeholder="Provide a reason for rejection..."
                                  value={rejectReason}
                                  onChange={(e) => setRejectReason(e.target.value)}
                                  className="mt-2"
                                />
                              </div>
                              <div className="flex gap-2">
                                <Button
                                  variant="outline"
                                  onClick={() => {
                                    setSelectedUser(null);
                                    setRejectReason("");
                                  }}
                                >
                                  Cancel
                                </Button>
                                <Button
                                  variant="destructive"
                                  onClick={() => {
                                    rejectMutation.mutate({ userId: u.id, reason: rejectReason });
                                    setRejectReason("");
                                  }}
                                  disabled={rejectMutation.isPending}
                                >
                                  {rejectMutation.isPending ? "Rejecting..." : "Reject"}
                                </Button>
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="border-border bg-card p-12 text-center">
                <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
                <p className="text-lg font-semibold">All caught up!</p>
                <p className="text-muted-foreground">No pending approvals at the moment.</p>
              </Card>
            )}
          </TabsContent>

          {/* Quotes Tab */}
          <TabsContent value="quotes" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Pending Quote Reviews</h2>
              <p className="text-sm text-muted-foreground">{pendingQuotes?.length || 0} pending</p>
            </div>

            {loadingQuotes ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-accent" />
              </div>
            ) : pendingQuotes && pendingQuotes.length > 0 ? (
              <div className="space-y-4">
                {pendingQuotes.map(quote => (
                  <Card key={quote.id} className="border-border bg-card p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold">Quote #{quote.id}</h3>
                        <p className="text-sm text-muted-foreground">Status: {quote.status}</p>
                        <div className="mt-4 grid gap-4 md:grid-cols-3">
                          <div>
                            <p className="text-xs text-muted-foreground">Quote ID</p>
                            <p className="font-medium">#{quote.id}</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Total Amount</p>
                            <p className="font-medium text-accent">R{(typeof quote.totalAmount === 'string' ? parseFloat(quote.totalAmount) : quote.totalAmount || 0).toFixed(2)}</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Submitted</p>
                            <p className="font-medium">{new Date(quote.createdAt).toLocaleDateString()}</p>
                          </div>
                        </div>
                        {quote.notes && (
                          <div className="mt-4 p-3 rounded-lg bg-muted/50">
                            <p className="text-xs text-muted-foreground mb-1">Customer Notes</p>
                            <p className="text-sm">{quote.notes}</p>
                          </div>
                        )}
                      </div>
                      <div className="flex gap-2 ml-4">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button
                              size="sm"
                              className="bg-accent text-accent-foreground hover:bg-accent/90"
                            >
                              <CheckCircle className="h-4 w-4 mr-2" />
                              Approve
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Approve Quote</DialogTitle>
                            </DialogHeader>
                            <div className="space-y-4">
                              <p>Approve Quote #{quote.id} for R{(typeof quote.totalAmount === 'string' ? parseFloat(quote.totalAmount) : quote.totalAmount || 0).toFixed(2)}?</p>
                              <div className="flex gap-2">
                                <Button variant="outline">Cancel</Button>
                                <Button
                                  className="bg-accent text-accent-foreground hover:bg-accent/90"
                                  onClick={() => approveQuoteMutation.mutate({ quoteId: quote.id })}
                                  disabled={approveQuoteMutation.isPending}
                                >
                                  {approveQuoteMutation.isPending ? "Approving..." : "Approve"}
                                </Button>
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>

                        <Dialog>
                          <DialogTrigger asChild>
                            <Button size="sm" variant="outline">
                              <XCircle className="h-4 w-4 mr-2" />
                              Reject
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Reject Quote</DialogTitle>
                            </DialogHeader>
                            <div className="space-y-4">
                              <p>Are you sure you want to reject Quote #{quote.id}?</p>
                              <div>
                                <Label htmlFor="quote-reason">Reason (optional)</Label>
                                <Textarea
                                  id="quote-reason"
                                  placeholder="Provide a reason for rejection..."
                                  value={rejectReason}
                                  onChange={(e) => setRejectReason(e.target.value)}
                                  className="mt-2"
                                />
                              </div>
                              <div className="flex gap-2">
                                <Button
                                  variant="outline"
                                  onClick={() => setRejectReason("")}
                                >
                                  Cancel
                                </Button>
                                <Button
                                  variant="destructive"
                                  onClick={() => {
                                    rejectQuoteMutation.mutate({ quoteId: quote.id, reason: rejectReason });
                                    setRejectReason("");
                                  }}
                                  disabled={rejectQuoteMutation.isPending}
                                >
                                  {rejectQuoteMutation.isPending ? "Rejecting..." : "Reject"}
                                </Button>
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="border-border bg-card p-12 text-center">
                <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
                <p className="text-lg font-semibold">All quotes reviewed!</p>
                <p className="text-muted-foreground">No pending quotes at the moment.</p>
              </Card>
            )}
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <h2 className="text-2xl font-bold">Platform Analytics</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <Card className="border-border bg-card p-6">
                <h3 className="font-semibold mb-4">Monthly Revenue</h3>
                <p className="text-3xl font-bold text-accent">R{(kpiData.totalRevenue / 1000).toFixed(0)}k</p>
                <p className="text-sm text-green-500 mt-2 flex items-center gap-1">
                  <ArrowUpRight className="h-4 w-4" />
                  +{kpiData.revenueChange}% vs last month
                </p>
              </Card>

              <Card className="border-border bg-card p-6">
                <h3 className="font-semibold mb-4">Orders This Month</h3>
                <p className="text-3xl font-bold text-accent">{kpiData.ordersThisMonth}</p>
                <p className="text-sm text-green-500 mt-2 flex items-center gap-1">
                  <ArrowUpRight className="h-4 w-4" />
                  +{kpiData.ordersChange}% vs last month
                </p>
              </Card>

              <Card className="border-border bg-card p-6">
                <h3 className="font-semibold mb-4">Average Order Value</h3>
                <p className="text-3xl font-bold text-accent">R{(kpiData.totalRevenue / kpiData.ordersThisMonth).toFixed(0)}</p>
                <p className="text-sm text-muted-foreground mt-2">Per order</p>
              </Card>

              <Card className="border-border bg-card p-6">
                <h3 className="font-semibold mb-4">Commission Paid</h3>
                <p className="text-3xl font-bold text-accent">R{(kpiData.totalRevenue * 0.05 / 1000).toFixed(1)}k</p>
                <p className="text-sm text-muted-foreground mt-2">5% of total revenue</p>
              </Card>

              <Card className="border-border bg-card p-6">
                <h3 className="font-semibold mb-4">Active Customers</h3>
                <p className="text-3xl font-bold text-accent">{kpiData.totalMembers}</p>
                <p className="text-sm text-green-500 mt-2 flex items-center gap-1">
                  <ArrowUpRight className="h-4 w-4" />
                  Growing
                </p>
              </Card>

              <Card className="border-border bg-card p-6">
                <h3 className="font-semibold mb-4">Referral Conversions</h3>
                <p className="text-3xl font-bold text-accent">34%</p>
                <p className="text-sm text-muted-foreground mt-2">From ambassador codes</p>
              </Card>
            </div>

            {/* Export Options */}
            <Card className="border-border bg-card p-6">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Download className="h-5 w-5 text-accent" />
                Export Reports
              </h3>
              <div className="flex flex-wrap gap-3">
                <Button variant="outline" className="flex items-center gap-2">
                  <Download className="h-4 w-4" />
                  Export to Excel
                </Button>
                <Button variant="outline" className="flex items-center gap-2">
                  <Download className="h-4 w-4" />
                  Export to PDF
                </Button>
                <Button variant="outline" className="flex items-center gap-2">
                  <Download className="h-4 w-4" />
                  Commission Report
                </Button>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
