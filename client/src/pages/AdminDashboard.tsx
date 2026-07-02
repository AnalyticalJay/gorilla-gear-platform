import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { useLocation } from "wouter";
import { toast } from "sonner";
import { CheckCircle, XCircle, AlertCircle, TrendingUp, Users, FileText, Package, Loader2, Download, BarChart3 } from "lucide-react";

export default function AdminDashboard() {
  const { user } = useAuth();
  const [, navigate] = useLocation();
  const [selectedTab, setSelectedTab] = useState("overview");

  // Redirect if not admin
  if (user?.role !== "admin") {
    navigate("/");
    return null;
  }

  // Fetch data
  const { data: pendingApprovals, isLoading: loadingApprovals, refetch: refetchApprovals } = trpc.admin.getPendingApprovals.useQuery();
  const { data: pendingQuotes, isLoading: loadingQuotes, refetch: refetchQuotes } = trpc.admin.getPendingQuotes.useQuery();

  // Mutations
  const approveMutation = trpc.admin.approveUser.useMutation({
    onSuccess: () => {
      toast.success("User approved!");
      refetchApprovals();
    },
    onError: (error) => {
      toast.error(error.message || "Failed to approve user");
    },
  });

  const rejectMutation = trpc.admin.rejectUser.useMutation({
    onSuccess: () => {
      toast.success("User rejected");
      refetchApprovals();
    },
    onError: (error) => {
      toast.error(error.message || "Failed to reject user");
    },
  });

  const approveQuoteMutation = trpc.admin.approveQuote.useMutation({
    onSuccess: () => {
      toast.success("Quote approved!");
      refetchQuotes();
    },
    onError: (error) => {
      toast.error(error.message || "Failed to approve quote");
    },
  });

  const rejectQuoteMutation = trpc.admin.rejectQuote.useMutation({
    onSuccess: () => {
      toast.success("Quote rejected");
      refetchQuotes();
    },
    onError: (error) => {
      toast.error(error.message || "Failed to reject quote");
    },
  });

  const handleApproveUser = (userId: number) => {
    approveMutation.mutate({ userId });
  };

  const handleRejectUser = (userId: number) => {
    rejectMutation.mutate({ userId });
  };

  const handleApproveQuote = (quoteId: number) => {
    approveQuoteMutation.mutate({ quoteId });
  };

  const handleRejectQuote = (quoteId: number) => {
    rejectQuoteMutation.mutate({ quoteId });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <div className="border-b border-border bg-card">
        <div className="container py-6">
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-muted-foreground">Manage approvals, quotes, and orders</p>
        </div>
      </div>

      {/* Content */}
      <div className="container py-8">
        <Tabs value={selectedTab} onValueChange={setSelectedTab}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="approvals">
              Pending Approvals ({pendingApprovals?.length || 0})
            </TabsTrigger>
            <TabsTrigger value="quotes">
              Pending Quotes ({pendingQuotes?.length || 0})
            </TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Pending Approvals</p>
                    <p className="text-3xl font-bold">{pendingApprovals?.length || 0}</p>
                  </div>
                  <Users className="h-8 w-8 text-accent opacity-50" />
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Pending Quotes</p>
                    <p className="text-3xl font-bold">{pendingQuotes?.length || 0}</p>
                  </div>
                  <FileText className="h-8 w-8 text-accent opacity-50" />
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Active Orders</p>
                    <p className="text-3xl font-bold">0</p>
                  </div>
                  <Package className="h-8 w-8 text-accent opacity-50" />
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Revenue</p>
                    <p className="text-3xl font-bold">R0</p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-accent opacity-50" />
                </div>
              </Card>
            </div>

            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button
                  variant="outline"
                  onClick={() => setSelectedTab("approvals")}
                  className="justify-start"
                >
                  <AlertCircle className="mr-2 h-4 w-4" />
                  Review Pending Approvals
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setSelectedTab("quotes")}
                  className="justify-start"
                >
                  <FileText className="mr-2 h-4 w-4" />
                  Review Pending Quotes
                </Button>
                <Button variant="outline" className="justify-start">
                  <Package className="mr-2 h-4 w-4" />
                  View All Orders
                </Button>
              </div>
            </Card>
          </TabsContent>

          {/* Approvals Tab */}
          <TabsContent value="approvals" className="space-y-4">
            {loadingApprovals ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-accent" />
              </div>
            ) : pendingApprovals && pendingApprovals.length > 0 ? (
              pendingApprovals.map((item) => (
                <Card key={item.user.id} className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">{item.user.name}</h3>
                      <p className="text-sm text-muted-foreground">{item.user.email}</p>
                      {item.profile && (
                        <>
                          <p className="text-sm mt-2">
                            <span className="font-medium">Company:</span> {item.profile.company || "N/A"}
                          </p>
                          <p className="text-sm">
                            <span className="font-medium">Phone:</span> {item.profile.phone}
                          </p>
                          <p className="text-sm">
                            <span className="font-medium">Address:</span> {item.profile.addressLine1}, {item.profile.city}, {item.profile.province}
                          </p>
                        </>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        className="bg-green-600 hover:bg-green-700"
                        onClick={() => handleApproveUser(item.user.id)}
                        disabled={approveMutation.isPending}
                      >
                        {approveMutation.isPending ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <CheckCircle className="h-4 w-4" />
                        )}
                        Approve
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleRejectUser(item.user.id)}
                        disabled={rejectMutation.isPending}
                      >
                        {rejectMutation.isPending ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <XCircle className="h-4 w-4" />
                        )}
                        Reject
                      </Button>
                    </div>
                  </div>
                </Card>
              ))
            ) : (
              <Card className="p-12 text-center">
                <CheckCircle className="mx-auto h-12 w-12 text-accent opacity-50 mb-4" />
                <p className="text-muted-foreground">No pending approvals</p>
              </Card>
            )}
          </TabsContent>

          {/* Quotes Tab */}
          <TabsContent value="quotes" className="space-y-4">
            {loadingQuotes ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-accent" />
              </div>
            ) : pendingQuotes && pendingQuotes.length > 0 ? (
              pendingQuotes.map((quote) => (
                <Card key={quote.id} className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">Quote #{quote.id}</h3>
                      <p className="text-sm text-muted-foreground">User ID: {quote.userId}</p>
                      <div className="grid grid-cols-3 gap-4 mt-4">
                        <div>
                          <p className="text-xs text-muted-foreground">Subtotal</p>
                          <p className="font-semibold">R{quote.subtotal}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Shipping</p>
                          <p className="font-semibold">R{quote.shippingCost}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Total</p>
                          <p className="font-semibold">R{quote.totalAmount}</p>
                        </div>
                      </div>
                      {quote.adminNotes && (
                        <p className="text-sm mt-2">
                          <span className="font-medium">Notes:</span> {quote.adminNotes}
                        </p>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        className="bg-green-600 hover:bg-green-700"
                        onClick={() => handleApproveQuote(quote.id)}
                        disabled={approveQuoteMutation.isPending}
                      >
                        {approveQuoteMutation.isPending ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <CheckCircle className="h-4 w-4" />
                        )}
                        Approve
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleRejectQuote(quote.id)}
                        disabled={rejectQuoteMutation.isPending}
                      >
                        {rejectQuoteMutation.isPending ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <XCircle className="h-4 w-4" />
                        )}
                        Reject
                      </Button>
                    </div>
                  </div>
                </Card>
              ))
            ) : (
              <Card className="p-12 text-center">
                <CheckCircle className="mx-auto h-12 w-12 text-accent opacity-50 mb-4" />
                <p className="text-muted-foreground">No pending quotes</p>
              </Card>
            )}
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              {/* Sales Chart */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-accent" />
                  Monthly Sales
                </h3>
                <div className="h-64 bg-muted rounded flex items-center justify-center">
                  <p className="text-muted-foreground">Sales chart visualization</p>
                </div>
              </Card>

              {/* Ambassador Performance */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Users className="h-5 w-5 text-accent" />
                  Top Ambassadors
                </h3>
                <div className="space-y-3">
                  {[
                    { name: "Ambassador 1", commissions: "R5,200", referrals: 12 },
                    { name: "Ambassador 2", commissions: "R3,800", referrals: 8 },
                    { name: "Ambassador 3", commissions: "R2,100", referrals: 5 },
                  ].map((amb, idx) => (
                    <div key={idx} className="flex justify-between items-center p-3 bg-muted rounded">
                      <div>
                        <p className="font-medium">{amb.name}</p>
                        <p className="text-sm text-muted-foreground">{amb.referrals} referrals</p>
                      </div>
                      <p className="font-semibold text-accent">{amb.commissions}</p>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Export Options */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Export Reports</h3>
              <div className="grid gap-3 md:grid-cols-3">
                <Button className="bg-accent text-accent-foreground hover:bg-accent/90 flex items-center gap-2">
                  <Download className="h-4 w-4" />
                  Export to Excel
                </Button>
                <Button className="bg-accent text-accent-foreground hover:bg-accent/90 flex items-center gap-2">
                  <Download className="h-4 w-4" />
                  Export to PDF
                </Button>
                <Button className="bg-accent text-accent-foreground hover:bg-accent/90 flex items-center gap-2">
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
