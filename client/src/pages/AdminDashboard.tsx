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
  const { user, loading: authLoading } = useAuth();
  const [, navigate] = useLocation();
  const [selectedTab, setSelectedTab] = useState("overview");
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [selectedQuote, setSelectedQuote] = useState<any>(null);
  const [rejectReason, setRejectReason] = useState("");

  // All hooks must be called at the top level, unconditionally
  const { data: pendingApprovals, isLoading: loadingApprovals, refetch: refetchApprovals } = trpc.admin.getPendingApprovals.useQuery(undefined, { enabled: !authLoading });
  const { data: pendingQuotes, isLoading: loadingQuotes, refetch: refetchQuotes } = trpc.admin.getPendingQuotes.useQuery(undefined, { enabled: !authLoading });

  const logoutMutation = trpc.auth.logout.useMutation({
    onSuccess: () => {
      navigate("/");
    },
  });

  const approveMutation = trpc.admin.approveUser.useMutation({
    onSuccess: () => {
      toast.success("User approved!");
      setSelectedUser(null);
      refetchApprovals();
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to approve user");
    },
  });

  const rejectMutation = trpc.admin.rejectUser.useMutation({
    onSuccess: () => {
      toast.success("User rejected");
      setSelectedUser(null);
      refetchApprovals();
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to reject user");
    },
  });

  const approveQuoteMutation = trpc.admin.approveQuote.useMutation({
    onSuccess: () => {
      toast.success("Quote approved!");
      setSelectedQuote(null);
      refetchQuotes();
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to approve quote");
    },
  });

  const rejectQuoteMutation = trpc.admin.rejectQuote.useMutation({
    onSuccess: () => {
      toast.success("Quote rejected");
      setSelectedQuote(null);
      refetchQuotes();
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to reject quote");
    },
  });

  // Use useEffect for side effects (redirects)
  useEffect(() => {
    if (!authLoading && user?.role !== "admin") {
      navigate("/");
    }
  }, [user, authLoading, navigate]);

  // Show skeleton while loading
  if (authLoading || loadingApprovals || loadingQuotes) {
    return <AdminDashboardSkeleton />;
  }

  // Don't render if not admin (after auth loading)
  if (user?.role !== "admin") {
    return null;
  }

  // Mock KPI data
  const kpiData = [
    {
      title: "Pending Approvals",
      value: pendingApprovals?.length || 0,
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      title: "Pending Quotes",
      value: pendingQuotes?.length || 0,
      icon: FileText,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      title: "Monthly Revenue",
      value: "$45,230",
      icon: TrendingUp,
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      title: "Active Orders",
      value: "128",
      icon: Package,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="border-b border-border bg-card sticky top-0 z-40">
        <div className="container flex items-center justify-between py-4">
          <h1 className="text-2xl font-bold text-accent">Admin Dashboard</h1>
          <Button variant="outline" onClick={() => logoutMutation.mutate()}>
            Logout
          </Button>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container py-8">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {kpiData.map((kpi, index) => {
            const Icon = kpi.icon;
            return (
              <Card key={index} className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">{kpi.title}</p>
                    <p className="text-3xl font-bold">{kpi.value}</p>
                  </div>
                  <div className={`${kpi.bgColor} p-3 rounded-lg`}>
                    <Icon className={`${kpi.color} w-6 h-6`} />
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Tabs */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="approvals">Approvals</TabsTrigger>
            <TabsTrigger value="quotes">Quotes</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-4">
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center justify-between border-b pb-4 last:border-0">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-accent rounded-full"></div>
                      <div>
                        <p className="font-medium">User registration approved</p>
                        <p className="text-xs text-muted-foreground">2 hours ago</p>
                      </div>
                    </div>
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Approvals Tab */}
          <TabsContent value="approvals" className="space-y-4">
            {loadingApprovals ? (
              <TabContentSkeleton />
            ) : pendingApprovals && pendingApprovals.length > 0 ? (
              <div className="space-y-4">
                {pendingApprovals.map((approval: any) => (
                  <Card key={approval.id} className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold">{approval.name}</h4>
                        <p className="text-sm text-muted-foreground">{approval.email}</p>
                        <p className="text-xs text-muted-foreground mt-2">Company: {approval.company || "N/A"}</p>
                      </div>
                      <div className="flex gap-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => setSelectedUser(approval)}
                            >
                              <Eye className="w-4 h-4 mr-2" />
                              View
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>User Details</DialogTitle>
                            </DialogHeader>
                            {selectedUser && (
                              <div className="space-y-4">
                                <div>
                                  <Label>Name</Label>
                                  <p className="text-sm">{selectedUser.name}</p>
                                </div>
                                <div>
                                  <Label>Email</Label>
                                  <p className="text-sm">{selectedUser.email}</p>
                                </div>
                                <div>
                                  <Label>Company</Label>
                                  <p className="text-sm">{selectedUser.company || "N/A"}</p>
                                </div>
                                <div className="flex gap-2 pt-4">
                                  <Button
                                    className="flex-1"
                                    onClick={() => approveMutation.mutate({ userId: selectedUser.id })}
                                    disabled={approveMutation.isPending}
                                  >
                                    {approveMutation.isPending && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                                    Approve
                                  </Button>
                                  <Button
                                    variant="destructive"
                                    className="flex-1"
                                    onClick={() => rejectMutation.mutate({ userId: selectedUser.id, reason: rejectReason })}
                                    disabled={rejectMutation.isPending}
                                  >
                                    {rejectMutation.isPending && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                                    Reject
                                  </Button>
                                </div>
                              </div>
                            )}
                          </DialogContent>
                        </Dialog>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="p-6 text-center">
                <p className="text-muted-foreground">No pending approvals</p>
              </Card>
            )}
          </TabsContent>

          {/* Quotes Tab */}
          <TabsContent value="quotes" className="space-y-4">
            {loadingQuotes ? (
              <TabContentSkeleton />
            ) : pendingQuotes && pendingQuotes.length > 0 ? (
              <div className="space-y-4">
                {pendingQuotes.map((quote: any) => (
                  <Card key={quote.id} className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold">Quote #{quote.id}</h4>
                        <p className="text-sm text-muted-foreground">Customer: {quote.customerName || "Unknown"}</p>
                        <p className="text-xs text-muted-foreground mt-2">Total: ${quote.total || 0}</p>
                      </div>
                      <div className="flex gap-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => setSelectedQuote(quote)}
                            >
                              <Eye className="w-4 h-4 mr-2" />
                              Review
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Quote Details</DialogTitle>
                            </DialogHeader>
                            {selectedQuote && (
                              <div className="space-y-4">
                                <div>
                                  <Label>Quote ID</Label>
                                  <p className="text-sm">{selectedQuote.id}</p>
                                </div>
                                <div>
                                  <Label>Total Amount</Label>
                                  <p className="text-sm">${selectedQuote.total || 0}</p>
                                </div>
                                <div>
                                  <Label>Notes</Label>
                                  <p className="text-sm">{selectedQuote.notes || "No notes"}</p>
                                </div>
                                <div className="flex gap-2 pt-4">
                                  <Button
                                    className="flex-1"
                                    onClick={() => approveQuoteMutation.mutate({ quoteId: selectedQuote.id })}
                                    disabled={approveQuoteMutation.isPending}
                                  >
                                    {approveQuoteMutation.isPending && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                                    Approve
                                  </Button>
                                  <Button
                                    variant="destructive"
                                    className="flex-1"
                                    onClick={() => rejectQuoteMutation.mutate({ quoteId: selectedQuote.id, reason: rejectReason })}
                                    disabled={rejectQuoteMutation.isPending}
                                  >
                                    {rejectQuoteMutation.isPending && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                                    Reject
                                  </Button>
                                </div>
                              </div>
                            )}
                          </DialogContent>
                        </Dialog>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="p-6 text-center">
                <p className="text-muted-foreground">No pending quotes</p>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
