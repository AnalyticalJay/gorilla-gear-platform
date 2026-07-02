import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";
import {
  ShoppingCart,
  FileText,
  Truck,
  CreditCard,
  ChevronRight,
  CheckCircle,
  Clock,
  AlertCircle,
} from "lucide-react";

// Mock data
const MOCK_ORDERS = [
  {
    id: 1001,
    quoteId: 101,
    total: 15000,
    status: "delivered",
    createdAt: "2026-06-28",
    approvedAt: "2026-06-29",
    paidAt: "2026-06-30",
    shippedAt: "2026-07-01",
    deliveredAt: "2026-07-02",
    items: 5,
    courier: "Fastway",
    trackingNumber: "FW123456789",
  },
  {
    id: 1002,
    quoteId: 102,
    total: 8500,
    status: "shipped",
    createdAt: "2026-06-29",
    approvedAt: "2026-06-30",
    paidAt: "2026-07-01",
    shippedAt: "2026-07-02",
    items: 3,
    courier: "DHL",
    trackingNumber: "DHL987654321",
  },
  {
    id: 1003,
    quoteId: 103,
    total: 12000,
    status: "pending_payment",
    createdAt: "2026-07-01",
    approvedAt: "2026-07-01",
    items: 4,
    efbankingDetails: {
      accountHolder: "Gorilla Gear Nutrition",
      bankName: "Standard Bank",
      accountNumber: "123456789",
      branchCode: "051001",
      reference: "ORD-1003",
    },
  },
];

const STATUS_COLORS = {
  pending_approval: "bg-yellow-500/20 text-yellow-500",
  pending_payment: "bg-yellow-500/20 text-yellow-500",
  processing: "bg-blue-500/20 text-blue-500",
  packing: "bg-blue-500/20 text-blue-500",
  shipped: "bg-blue-500/20 text-blue-500",
  delivered: "bg-green-500/20 text-green-500",
};

const STATUS_LABELS = {
  pending_approval: "Pending Approval",
  pending_payment: "Awaiting Payment",
  processing: "Processing",
  packing: "Packing",
  shipped: "Shipped",
  delivered: "Delivered",
};

export default function CustomerDashboard() {
  const { user, isAuthenticated } = useAuth();
  const [, navigate] = useLocation();
  const [selectedOrder, setSelectedOrder] = useState<(typeof MOCK_ORDERS)[0] | null>(null);

  if (!isAuthenticated) {
    navigate("/");
    return null;
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "delivered":
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case "shipped":
        return <Truck className="h-5 w-5 text-blue-500" />;
      case "pending_payment":
        return <AlertCircle className="h-5 w-5 text-yellow-500" />;
      default:
        return <Clock className="h-5 w-5 text-gray-500" />;
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="border-b border-border bg-card">
        <div className="container flex items-center justify-between py-4">
          <div className="text-2xl font-bold text-accent">Gorilla Gear</div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">{user?.email}</span>
            <Button variant="outline" size="sm" onClick={() => navigate("/catalogue")}>
              Continue Shopping
            </Button>
          </div>
        </div>
      </nav>

      <main className="container py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold">My Orders</h1>
          <p className="mt-2 text-muted-foreground">
            Track your wholesale orders and manage payments
          </p>
        </div>

        <Tabs defaultValue="orders" className="space-y-6">
          <TabsList className="bg-card">
            <TabsTrigger value="orders">
              <ShoppingCart className="mr-2 h-4 w-4" />
              Orders
            </TabsTrigger>
            <TabsTrigger value="quotes">
              <FileText className="mr-2 h-4 w-4" />
              Quotes
            </TabsTrigger>
            <TabsTrigger value="tracking">
              <Truck className="mr-2 h-4 w-4" />
              Tracking
            </TabsTrigger>
          </TabsList>

          {/* Orders Tab */}
          <TabsContent value="orders">
            <div className="space-y-4">
              {MOCK_ORDERS.map(order => (
                <Card
                  key={order.id}
                  className="border-border bg-card p-6 cursor-pointer hover:shadow-lg transition-shadow"
                  onClick={() => setSelectedOrder(order)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <h3 className="text-lg font-bold">Order #{order.id}</h3>
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            STATUS_COLORS[order.status as keyof typeof STATUS_COLORS] ||
                            "bg-gray-500/20 text-gray-500"
                          }`}
                        >
                          {STATUS_LABELS[order.status as keyof typeof STATUS_LABELS]}
                        </span>
                      </div>
                      <p className="mt-2 text-sm text-muted-foreground">
                        {order.items} items • R{order.total.toLocaleString()}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Ordered: {order.createdAt}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      {getStatusIcon(order.status)}
                      <ChevronRight className="h-5 w-5 text-muted-foreground" />
                    </div>
                  </div>

                  {/* EFT Banking Details (only for pending payment) */}
                  {order.status === "pending_payment" && order.efbankingDetails && (
                    <div className="mt-4 rounded-lg border border-accent/20 bg-accent/5 p-4">
                      <p className="mb-3 text-sm font-semibold text-accent">
                        EFT Payment Details
                      </p>
                      <div className="grid gap-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Account Holder:</span>
                          <span>{order.efbankingDetails.accountHolder}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Bank:</span>
                          <span>{order.efbankingDetails.bankName}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Account Number:</span>
                          <span className="font-mono">{order.efbankingDetails.accountNumber}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Branch Code:</span>
                          <span className="font-mono">{order.efbankingDetails.branchCode}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Reference:</span>
                          <span className="font-mono font-bold">{order.efbankingDetails.reference}</span>
                        </div>
                      </div>
                      <Button className="mt-4 w-full bg-accent text-accent-foreground hover:bg-accent/90">
                        <CreditCard className="mr-2 h-4 w-4" />
                        Confirm Payment Sent
                      </Button>
                    </div>
                  )}
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Quotes Tab */}
          <TabsContent value="quotes">
            <Card className="border-border bg-card p-6">
              <p className="text-muted-foreground">
                Your submitted quotes will appear here. Create a new quote to get started.
              </p>
              <Button
                className="mt-4 bg-accent text-accent-foreground hover:bg-accent/90"
                onClick={() => navigate("/catalogue")}
              >
                Build New Quote
              </Button>
            </Card>
          </TabsContent>

          {/* Tracking Tab */}
          <TabsContent value="tracking">
            {selectedOrder && (selectedOrder.status === "shipped" || selectedOrder.status === "delivered") ? (
              <Card className="border-border bg-card p-6">
                <h2 className="mb-6 text-xl font-bold">Order #{selectedOrder.id} Tracking</h2>

                {/* Tracking Timeline */}
                <div className="space-y-6">
                  {/* Order Placed */}
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <CheckCircle className="h-6 w-6 text-green-500" />
                      <div className="mt-2 h-12 w-0.5 bg-green-500"></div>
                    </div>
                    <div>
                      <p className="font-semibold">Order Placed</p>
                      <p className="text-sm text-muted-foreground">{selectedOrder.createdAt}</p>
                    </div>
                  </div>

                  {/* Approved */}
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <CheckCircle className="h-6 w-6 text-green-500" />
                      <div className="mt-2 h-12 w-0.5 bg-green-500"></div>
                    </div>
                    <div>
                      <p className="font-semibold">Quote Approved</p>
                      <p className="text-sm text-muted-foreground">{selectedOrder.approvedAt}</p>
                    </div>
                  </div>

                  {/* Payment Received */}
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <CheckCircle className="h-6 w-6 text-green-500" />
                      <div className="mt-2 h-12 w-0.5 bg-green-500"></div>
                    </div>
                    <div>
                      <p className="font-semibold">Payment Received</p>
                      <p className="text-sm text-muted-foreground">{selectedOrder.paidAt}</p>
                    </div>
                  </div>

                  {/* Packing */}
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <CheckCircle className="h-6 w-6 text-green-500" />
                      <div className="mt-2 h-12 w-0.5 bg-green-500"></div>
                    </div>
                    <div>
                      <p className="font-semibold">Packing</p>
                      <p className="text-sm text-muted-foreground">In progress</p>
                    </div>
                  </div>

                  {/* Shipped */}
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <CheckCircle className="h-6 w-6 text-green-500" />
                      <div className="mt-2 h-12 w-0.5 bg-green-500"></div>
                    </div>
                    <div>
                      <p className="font-semibold">Shipped</p>
                      <p className="text-sm text-muted-foreground">{selectedOrder.shippedAt}</p>
                      <div className="mt-2 rounded-lg bg-background p-3">
                        <p className="text-xs text-muted-foreground">Courier</p>
                        <p className="font-semibold">{selectedOrder.courier}</p>
                        <p className="text-xs text-muted-foreground">Tracking Number</p>
                        <p className="font-mono font-semibold">{selectedOrder.trackingNumber}</p>
                      </div>
                    </div>
                  </div>

                  {/* Delivered */}
                  {selectedOrder.status === "delivered" && (
                    <div className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <CheckCircle className="h-6 w-6 text-green-500" />
                      </div>
                      <div>
                        <p className="font-semibold">Delivered</p>
                        <p className="text-sm text-muted-foreground">{selectedOrder.deliveredAt}</p>
                      </div>
                    </div>
                  )}
                </div>
              </Card>
            ) : (
              <Card className="border-border bg-card p-6">
                <p className="text-muted-foreground">
                  Select an order to view tracking information.
                </p>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
