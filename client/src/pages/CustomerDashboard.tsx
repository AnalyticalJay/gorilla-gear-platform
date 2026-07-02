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
  const { user, logout } = useAuth();
  const [, navigate] = useLocation();
  const [selectedTab, setSelectedTab] = useState("overview");
  const [isLoading, setIsLoading] = useState(true);

  // Redirect if not authenticated
  if (!user) {
    navigate("/");
    return null;
  }

  // Simulate loading state
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  // Show skeleton while loading
  if (isLoading) {
    return <CustomerDashboardSkeleton />;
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
        notes: "Urgent restock needed",
      },
      {
        id: 3,
        date: "2026-06-28",
        status: "approved",
        items: 8,
        total: 22000,
        notes: "Regular monthly order",
      },
    ],
    orders: [
      {
        id: "ORD-001",
        date: "2026-07-02",
        status: "shipped",
        total: 15000,
        items: 5,
        tracking: "TRK123456789",
        courier: "Fastway",
        estimatedDelivery: "2026-07-05",
      },
      {
        id: "ORD-002",
        date: "2026-06-28",
        status: "delivered",
        total: 22000,
        items: 8,
        tracking: "TRK987654321",
        courier: "Fastway",
        deliveryDate: "2026-07-01",
      },
      {
        id: "ORD-003",
        date: "2026-06-20",
        status: "delivered",
        total: 18500,
        items: 6,
        tracking: "TRK456789123",
        courier: "Fastway",
        deliveryDate: "2026-06-24",
      },
    ],
    payments: [
      {
        id: "PAY-001",
        orderId: "ORD-001",
        amount: 15000,
        status: "pending",
        bankDetails: {
          accountName: "Gorilla Gear Nutrition",
          accountNumber: "1234567890",
          bankName: "Standard Bank",
          branchCode: "051001",
          reference: "ORD-001",
        },
      },
      {
        id: "PAY-002",
        orderId: "ORD-002",
        amount: 22000,
        status: "paid",
        paidDate: "2026-06-29",
      },
    ],
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved":
      case "paid":
      case "delivered":
        return "text-green-500";
      case "pending":
      case "awaiting_payment":
        return "text-yellow-500";
      case "rejected":
      case "cancelled":
        return "text-red-500";
      case "shipped":
      case "packing":
        return "text-blue-500";
      default:
        return "text-muted-foreground";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "approved":
      case "paid":
      case "delivered":
        return <CheckCircle className="h-4 w-4" />;
      case "pending":
      case "awaiting_payment":
        return <Clock className="h-4 w-4" />;
      case "rejected":
      case "cancelled":
        return <AlertCircle className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard!");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-card">
        <div className="container py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold">My Dashboard</h1>
              <p className="text-muted-foreground mt-2">Manage your profile, quotes, orders, and payments</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Welcome back,</p>
              <p className="font-semibold">{user.name}</p>
              <Button
                variant="outline"
                size="sm"
                className="mt-2"
                onClick={() => logout()}
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container py-8">
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
          <TabsList className="grid w-full grid-cols-5 mb-8">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="quotes">Quotes ({customerData.stats.pendingQuotes})</TabsTrigger>
            <TabsTrigger value="orders">Orders ({customerData.stats.activeOrders})</TabsTrigger>
            <TabsTrigger value="payments">Payments</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-8">
            {/* KPI Cards */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <Card className="border-border bg-card p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Orders</p>
                    <p className="text-3xl font-bold mt-2">{customerData.stats.totalOrders}</p>
                  </div>
                  <ShoppingCart className="h-8 w-8 text-accent opacity-50" />
                </div>
              </Card>

              <Card className="border-border bg-card p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Spent</p>
                    <p className="text-3xl font-bold mt-2">R{(customerData.stats.totalSpent / 1000).toFixed(0)}k</p>
                  </div>
                  <CreditCard className="h-8 w-8 text-accent opacity-50" />
                </div>
              </Card>

              <Card className="border-border bg-card p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Pending Quotes</p>
                    <p className="text-3xl font-bold mt-2 text-yellow-500">{customerData.stats.pendingQuotes}</p>
                  </div>
                  <FileText className="h-8 w-8 text-yellow-500 opacity-50" />
                </div>
              </Card>

              <Card className="border-border bg-card p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Active Orders</p>
                    <p className="text-3xl font-bold mt-2 text-blue-500">{customerData.stats.activeOrders}</p>
                  </div>
                  <Truck className="h-8 w-8 text-blue-500 opacity-50" />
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
                  {customerData.quotes.slice(0, 3).map(quote => (
                    <div key={quote.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition">
                      <div>
                        <p className="font-medium">Quote #{quote.id}</p>
                        <p className="text-sm text-muted-foreground">{quote.date}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">R{quote.total.toFixed(2)}</p>
                        <p className={`text-xs ${getStatusColor(quote.status)}`}>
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
                  <ShoppingCart className="h-5 w-5 text-accent" />
                  Recent Orders
                </h3>
                <div className="space-y-3">
                  {customerData.orders.slice(0, 3).map(order => (
                    <div key={order.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition">
                      <div>
                        <p className="font-medium">{order.id}</p>
                        <p className="text-sm text-muted-foreground">{order.date}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">R{order.total.toFixed(2)}</p>
                        <p className={`text-xs ${getStatusColor(order.status)} flex items-center gap-1 justify-end`}>
                          {getStatusIcon(order.status)}
                          {order.status === "shipped" ? "Shipped" : order.status === "delivered" ? "Delivered" : "Packing"}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </TabsContent>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-6">
            <h2 className="text-2xl font-bold">My Profile</h2>

            <Card className="border-border bg-card p-8">
              <div className="grid gap-8 md:grid-cols-2">
                <div>
                  <h3 className="text-lg font-semibold mb-4">Personal Information</h3>
                  <div className="space-y-4">
                    <div>
                      <Label className="text-xs text-muted-foreground">First Name</Label>
                      <p className="font-medium mt-1">{customerData.profile.firstName}</p>
                    </div>
                    <div>
                      <Label className="text-xs text-muted-foreground">Last Name</Label>
                      <p className="font-medium mt-1">{customerData.profile.lastName}</p>
                    </div>
                    <div>
                      <Label className="text-xs text-muted-foreground">Email</Label>
                      <p className="font-medium mt-1">{customerData.profile.email}</p>
                    </div>
                    <div>
                      <Label className="text-xs text-muted-foreground">Phone</Label>
                      <p className="font-medium mt-1">{customerData.profile.phone}</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-4">Business Information</h3>
                  <div className="space-y-4">
                    <div>
                      <Label className="text-xs text-muted-foreground">Company</Label>
                      <p className="font-medium mt-1">{customerData.profile.company}</p>
                    </div>
                    <div>
                      <Label className="text-xs text-muted-foreground">Address</Label>
                      <p className="font-medium mt-1">{customerData.profile.address}</p>
                    </div>
                    <div>
                      <Label className="text-xs text-muted-foreground">City / Province</Label>
                      <p className="font-medium mt-1">{customerData.profile.city}, {customerData.profile.province}</p>
                    </div>
                    <div>
                      <Label className="text-xs text-muted-foreground">Postal Code</Label>
                      <p className="font-medium mt-1">{customerData.profile.postalCode}</p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Quotes Tab */}
          <TabsContent value="quotes" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">My Quotes</h2>
              <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
                <ShoppingCart className="h-4 w-4 mr-2" />
                Create New Quote
              </Button>
            </div>

            <div className="space-y-4">
              {customerData.quotes.map(quote => (
                <Card key={quote.id} className="border-border bg-card p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold">Quote #{quote.id}</h3>
                      <p className="text-sm text-muted-foreground">{quote.date}</p>
                      <div className="mt-4 grid gap-4 md:grid-cols-3">
                        <div>
                          <p className="text-xs text-muted-foreground">Items</p>
                          <p className="font-medium">{quote.items} products</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Total Amount</p>
                          <p className="font-medium text-accent">R{quote.total.toFixed(2)}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Status</p>
                          <p className={`font-medium ${getStatusColor(quote.status)}`}>
                            {quote.status === "approved" ? "Approved" : "Pending"}
                          </p>
                        </div>
                      </div>
                      {quote.notes && (
                        <div className="mt-4 p-3 rounded-lg bg-muted/50">
                          <p className="text-xs text-muted-foreground mb-1">Notes</p>
                          <p className="text-sm">{quote.notes}</p>
                        </div>
                      )}
                    </div>
                    <div className="flex gap-2 ml-4">
                      <Button size="sm" variant="outline">
                        <Eye className="h-4 w-4 mr-2" />
                        View
                      </Button>
                      {quote.status === "approved" && (
                        <Button size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90">
                          <CreditCard className="h-4 w-4 mr-2" />
                          Pay Now
                        </Button>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Orders Tab */}
          <TabsContent value="orders" className="space-y-6">
            <h2 className="text-2xl font-bold">My Orders</h2>

            <div className="space-y-4">
              {customerData.orders.map(order => (
                <Card key={order.id} className="border-border bg-card p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold">{order.id}</h3>
                      <p className="text-sm text-muted-foreground">{order.date}</p>
                    </div>
                    <div className={`text-sm font-semibold ${getStatusColor(order.status)}`}>
                      {order.status === "shipped" ? "🚚 Shipped" : order.status === "delivered" ? "✓ Delivered" : "📦 Packing"}
                    </div>
                  </div>

                  {/* Order Details */}
                  <div className="grid gap-4 md:grid-cols-4 mb-4">
                    <div>
                      <p className="text-xs text-muted-foreground">Items</p>
                      <p className="font-medium">{order.items} products</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Total</p>
                      <p className="font-medium text-accent">R{order.total.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Courier</p>
                      <p className="font-medium">{order.courier}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Tracking</p>
                      <p className="font-medium">{order.tracking}</p>
                    </div>
                  </div>

                  {/* Tracking */}
                  {order.status !== "delivered" && (
                    <div className="mb-4 p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
                      <p className="text-sm font-semibold text-blue-500 mb-2">Estimated Delivery</p>
                      <p className="text-sm">{order.estimatedDelivery}</p>
                    </div>
                  )}

                  {order.status === "delivered" && (
                    <div className="mb-4 p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                      <p className="text-sm font-semibold text-green-500 mb-2">Delivered</p>
                      <p className="text-sm">{order.deliveryDate}</p>
                    </div>
                  )}

                  <Dialog>
                    <DialogTrigger asChild>
                      <Button size="sm" variant="outline">
                        <Truck className="h-4 w-4 mr-2" />
                        Track Order
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Track Order {order.id}</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div className="flex items-center gap-4">
                          <div className="flex-1">
                            <p className="text-sm font-semibold">Order Placed</p>
                            <p className="text-xs text-muted-foreground">{order.date}</p>
                          </div>
                          <CheckCircle className="h-5 w-5 text-green-500" />
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="flex-1">
                            <p className="text-sm font-semibold">Payment Received</p>
                            <p className="text-xs text-muted-foreground">2026-06-29</p>
                          </div>
                          <CheckCircle className="h-5 w-5 text-green-500" />
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="flex-1">
                            <p className="text-sm font-semibold">Packing</p>
                            <p className="text-xs text-muted-foreground">2026-06-30</p>
                          </div>
                          <CheckCircle className="h-5 w-5 text-green-500" />
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="flex-1">
                            <p className="text-sm font-semibold">Shipped</p>
                            <p className="text-xs text-muted-foreground">{order.date}</p>
                          </div>
                          {order.status === "shipped" ? (
                            <Clock className="h-5 w-5 text-yellow-500" />
                          ) : (
                            <CheckCircle className="h-5 w-5 text-green-500" />
                          )}
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="flex-1">
                            <p className="text-sm font-semibold">Delivered</p>
                            <p className="text-xs text-muted-foreground">{order.status === "delivered" ? order.deliveryDate : "In transit"}</p>
                          </div>
                          {order.status === "delivered" ? (
                            <CheckCircle className="h-5 w-5 text-green-500" />
                          ) : (
                            <Clock className="h-5 w-5 text-gray-400" />
                          )}
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Payments Tab */}
          <TabsContent value="payments" className="space-y-6">
            <h2 className="text-2xl font-bold">Payment Information</h2>

            <div className="space-y-4">
              {customerData.payments.map(payment => (
                <Card key={payment.id} className="border-border bg-card p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold">{payment.id}</h3>
                      <p className="text-sm text-muted-foreground">Order: {payment.orderId}</p>
                    </div>
                    <div className={`text-sm font-semibold ${payment.status === "paid" ? "text-green-500" : "text-yellow-500"}`}>
                      {payment.status === "paid" ? "✓ Paid" : "⏳ Pending"}
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="text-xs text-muted-foreground">Amount</p>
                    <p className="text-2xl font-bold text-accent">R{payment.amount.toFixed(2)}</p>
                  </div>

                  {payment.status === "pending" && payment.bankDetails && (
                    <div className="p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/20 mb-4">
                      <p className="text-sm font-semibold text-yellow-600 mb-3">EFT Banking Details</p>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-xs text-muted-foreground">Account Name</p>
                            <p className="font-medium">{payment.bankDetails.accountName}</p>
                          </div>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => copyToClipboard(payment.bankDetails.accountName)}
                          >
                            <Copy className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-xs text-muted-foreground">Account Number</p>
                            <p className="font-medium">{payment.bankDetails.accountNumber}</p>
                          </div>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => copyToClipboard(payment.bankDetails.accountNumber)}
                          >
                            <Copy className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-xs text-muted-foreground">Bank Name</p>
                            <p className="font-medium">{payment.bankDetails.bankName}</p>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-xs text-muted-foreground">Branch Code</p>
                            <p className="font-medium">{payment.bankDetails.branchCode}</p>
                          </div>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => copyToClipboard(payment.bankDetails.branchCode)}
                          >
                            <Copy className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-xs text-muted-foreground">Reference</p>
                            <p className="font-medium">{payment.bankDetails.reference}</p>
                          </div>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => copyToClipboard(payment.bankDetails.reference)}
                          >
                            <Copy className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}

                  {payment.status === "paid" && payment.paidDate && (
                    <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20 mb-4">
                      <p className="text-sm font-semibold text-green-600">Payment Confirmed</p>
                      <p className="text-xs text-muted-foreground mt-1">Paid on {payment.paidDate}</p>
                    </div>
                  )}

                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Download Invoice
                  </Button>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
