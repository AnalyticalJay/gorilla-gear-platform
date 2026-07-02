import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";
import {
  User,
  ShoppingCart,
  FileText,
  Truck,
  CreditCard,
  Copy,
  CheckCircle,
  Clock,
  AlertCircle,
  Download,
  Edit,
  Eye,
  LogOut,
} from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { toast } from "sonner";
import { CustomerDashboardSkeleton, ProfileSkeleton, QuoteListSkeleton, OrderListSkeleton, PaymentListSkeleton } from "@/components/SkeletonLoader";

export default function CustomerDashboard() {
  const { user, logout, loading: authLoading } = useAuth();
  const [, navigate] = useLocation();
  const [selectedTab, setSelectedTab] = useState("overview");
  const [isLoading, setIsLoading] = useState(true);
  const [selectedQuote, setSelectedQuote] = useState<any>(null);
  const [selectedOrder, setSelectedOrder] = useState<any>(null);

  // Simulate loading state - all hooks at top level
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  // Handle authentication redirect - moved to useEffect
  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/");
    }
  }, [user, authLoading, navigate]);

  // Show skeleton while loading
  if (authLoading || isLoading) {
    return <CustomerDashboardSkeleton />;
  }

  // Don't render if not authenticated
  if (!user) {
    return null;
  }

  // Mock customer data
  const customerData = {
    profile: {
      firstName: user.name?.split(" ")[0] || "Customer",
      lastName: user.name?.split(" ")[1] || "",
      email: user.email || "",
      phone: "+27 (0) 21 555 0123",
      company: "ABC Trading (Pty) Ltd",
      address: "123 Main Street",
      city: "Cape Town",
      province: "Western Cape",
      postalCode: "8000",
    },
    stats: {
      totalOrders: 12,
      totalSpent: 125000,
      pendingQuotes: 2,
      activeOrders: 1,
    },
    quotes: [
      {
        id: 1,
        date: "2026-07-02",
        status: "approved",
        items: 5,
        total: 15000,
        notes: "Bulk order for monthly stock",
      },
      {
        id: 2,
        date: "2026-07-01",
        status: "pending",
        items: 3,
        total: 8500,
        notes: "Urgent restock",
      },
    ],
    orders: [
      {
        id: "ORD-001",
        date: "2026-06-28",
        status: "shipped",
        items: 5,
        total: 15000,
        courier: "Fastway",
        trackingNumber: "FW123456789",
        stages: [
          { stage: "Order Placed", completed: true, date: "2026-06-28" },
          { stage: "Approved", completed: true, date: "2026-06-28" },
          { stage: "Payment Received", completed: true, date: "2026-06-29" },
          { stage: "Packing", completed: true, date: "2026-06-30" },
          { stage: "Shipped", completed: true, date: "2026-07-01" },
          { stage: "In Transit", completed: true, date: "2026-07-02" },
          { stage: "Delivered", completed: false, date: null },
        ],
      },
    ],
    payments: [
      {
        id: "PAY-001",
        date: "2026-06-29",
        amount: 15000,
        status: "completed",
        method: "EFT",
        reference: "REF-123456",
        bankDetails: {
          accountName: "Gorilla Gear Nutrition (Pty) Ltd",
          accountNumber: "1234567890",
          bankName: "First National Bank",
          branchCode: "250155",
          reference: "REF-123456",
        },
      },
    ],
  };

  const handleCopyBankDetails = () => {
    const details = `
Account Name: ${customerData.payments[0]?.bankDetails.accountName}
Account Number: ${customerData.payments[0]?.bankDetails.accountNumber}
Bank: ${customerData.payments[0]?.bankDetails.bankName}
Branch Code: ${customerData.payments[0]?.bankDetails.branchCode}
Reference: ${customerData.payments[0]?.bankDetails.reference}
    `;
    navigator.clipboard.writeText(details);
    toast.success("Bank details copied to clipboard!");
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="border-b border-border bg-card sticky top-0 z-40">
        <div className="container flex items-center justify-between py-4">
          <h1 className="text-2xl font-bold text-accent">My Dashboard</h1>
          <Button variant="outline" onClick={() => {
            logout();
            navigate("/");
          }}>
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Total Orders</p>
                <p className="text-3xl font-bold">{customerData.stats.totalOrders}</p>
              </div>
              <ShoppingCart className="w-8 h-8 text-accent" />
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Total Spent</p>
                <p className="text-3xl font-bold">R{(customerData.stats.totalSpent / 1000).toFixed(0)}k</p>
              </div>
              <CreditCard className="w-8 h-8 text-green-600" />
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Pending Quotes</p>
                <p className="text-3xl font-bold">{customerData.stats.pendingQuotes}</p>
              </div>
              <FileText className="w-8 h-8 text-orange-600" />
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Active Orders</p>
                <p className="text-3xl font-bold">{customerData.stats.activeOrders}</p>
              </div>
              <Truck className="w-8 h-8 text-blue-600" />
            </div>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="orders">Orders</TabsTrigger>
            <TabsTrigger value="payments">Payments</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-4">
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Recent Quotes</h3>
              <div className="space-y-3">
                {customerData.quotes.map((quote) => (
                  <div key={quote.id} className="flex items-center justify-between border-b pb-3 last:border-0">
                    <div>
                      <p className="font-medium">Quote #{quote.id}</p>
                      <p className="text-xs text-muted-foreground">{quote.date} • {quote.items} items</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`text-sm font-semibold ${quote.status === 'approved' ? 'text-green-600' : 'text-orange-600'}`}>
                        {quote.status.toUpperCase()}
                      </span>
                      <span className="font-semibold">R{quote.total.toLocaleString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Recent Orders</h3>
              <div className="space-y-3">
                {customerData.orders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between border-b pb-3 last:border-0">
                    <div>
                      <p className="font-medium">{order.id}</p>
                      <p className="text-xs text-muted-foreground">{order.date} • {order.items} items</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-semibold text-blue-600">{order.status.toUpperCase()}</span>
                      <span className="font-semibold">R{order.total.toLocaleString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-4">
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-6">Personal Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label className="text-sm text-muted-foreground">First Name</Label>
                  <p className="text-base font-medium mt-1">{customerData.profile.firstName}</p>
                </div>
                <div>
                  <Label className="text-sm text-muted-foreground">Last Name</Label>
                  <p className="text-base font-medium mt-1">{customerData.profile.lastName}</p>
                </div>
                <div>
                  <Label className="text-sm text-muted-foreground">Email</Label>
                  <p className="text-base font-medium mt-1">{customerData.profile.email}</p>
                </div>
                <div>
                  <Label className="text-sm text-muted-foreground">Phone</Label>
                  <p className="text-base font-medium mt-1">{customerData.profile.phone}</p>
                </div>
                <div className="md:col-span-2">
                  <Label className="text-sm text-muted-foreground">Company</Label>
                  <p className="text-base font-medium mt-1">{customerData.profile.company}</p>
                </div>
              </div>

              <h3 className="text-lg font-semibold mt-8 mb-6">Delivery Address</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <Label className="text-sm text-muted-foreground">Address</Label>
                  <p className="text-base font-medium mt-1">{customerData.profile.address}</p>
                </div>
                <div>
                  <Label className="text-sm text-muted-foreground">City</Label>
                  <p className="text-base font-medium mt-1">{customerData.profile.city}</p>
                </div>
                <div>
                  <Label className="text-sm text-muted-foreground">Province</Label>
                  <p className="text-base font-medium mt-1">{customerData.profile.province}</p>
                </div>
                <div className="md:col-span-2">
                  <Label className="text-sm text-muted-foreground">Postal Code</Label>
                  <p className="text-base font-medium mt-1">{customerData.profile.postalCode}</p>
                </div>
              </div>

              <Button className="mt-8">
                <Edit className="w-4 h-4 mr-2" />
                Edit Profile
              </Button>
            </Card>
          </TabsContent>

          {/* Orders Tab */}
          <TabsContent value="orders" className="space-y-4">
            {customerData.orders.map((order) => (
              <Card key={order.id} className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-lg font-semibold">{order.id}</h3>
                    <p className="text-sm text-muted-foreground">{order.date}</p>
                  </div>
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
                    {order.status.toUpperCase()}
                  </span>
                </div>

                <div className="space-y-4 mb-6">
                  <h4 className="font-semibold">Order Timeline</h4>
                  <div className="space-y-3">
                    {order.stages.map((stage, index) => (
                      <div key={index} className="flex items-center gap-4">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${stage.completed ? 'bg-green-600 text-white' : 'bg-gray-300 text-gray-600'}`}>
                          {stage.completed ? <CheckCircle className="w-5 h-5" /> : <Clock className="w-5 h-5" />}
                        </div>
                        <div className="flex-1">
                          <p className="font-medium">{stage.stage}</p>
                          {stage.date && <p className="text-xs text-muted-foreground">{stage.date}</p>}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t pt-4">
                  <p className="text-sm text-muted-foreground mb-2">Courier: <span className="font-semibold text-foreground">{order.courier}</span></p>
                  <p className="text-sm text-muted-foreground">Tracking: <span className="font-semibold text-foreground">{order.trackingNumber}</span></p>
                </div>
              </Card>
            ))}
          </TabsContent>

          {/* Payments Tab */}
          <TabsContent value="payments" className="space-y-4">
            {customerData.payments.map((payment) => (
              <Card key={payment.id} className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-lg font-semibold">{payment.id}</h3>
                    <p className="text-sm text-muted-foreground">{payment.date}</p>
                  </div>
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
                    {payment.status.toUpperCase()}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <Label className="text-sm text-muted-foreground">Amount</Label>
                    <p className="text-2xl font-bold mt-1">R{payment.amount.toLocaleString()}</p>
                  </div>
                  <div>
                    <Label className="text-sm text-muted-foreground">Payment Method</Label>
                    <p className="text-base font-medium mt-1">{payment.method}</p>
                  </div>
                  <div className="md:col-span-2">
                    <Label className="text-sm text-muted-foreground">Reference</Label>
                    <p className="text-base font-medium mt-1">{payment.reference}</p>
                  </div>
                </div>

                {payment.status === "pending" && (
                  <Card className="bg-accent/10 border-accent p-6 mb-6">
                    <h4 className="font-semibold mb-4 flex items-center gap-2">
                      <AlertCircle className="w-5 h-5 text-accent" />
                      EFT Banking Details
                    </h4>
                    <div className="space-y-3 mb-4">
                      <div>
                        <Label className="text-xs text-muted-foreground">Account Name</Label>
                        <p className="text-sm font-medium">{payment.bankDetails.accountName}</p>
                      </div>
                      <div>
                        <Label className="text-xs text-muted-foreground">Account Number</Label>
                        <p className="text-sm font-medium">{payment.bankDetails.accountNumber}</p>
                      </div>
                      <div>
                        <Label className="text-xs text-muted-foreground">Bank</Label>
                        <p className="text-sm font-medium">{payment.bankDetails.bankName}</p>
                      </div>
                      <div>
                        <Label className="text-xs text-muted-foreground">Branch Code</Label>
                        <p className="text-sm font-medium">{payment.bankDetails.branchCode}</p>
                      </div>
                      <div>
                        <Label className="text-xs text-muted-foreground">Reference</Label>
                        <p className="text-sm font-medium">{payment.bankDetails.reference}</p>
                      </div>
                    </div>
                    <Button size="sm" variant="outline" onClick={handleCopyBankDetails}>
                      <Copy className="w-4 h-4 mr-2" />
                      Copy Details
                    </Button>
                  </Card>
                )}

                <Button variant="outline" className="w-full">
                  <Download className="w-4 h-4 mr-2" />
                  Download Invoice
                </Button>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
