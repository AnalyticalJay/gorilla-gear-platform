import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";
import { Trash2, Plus, Send, Save } from "lucide-react";
import { toast } from "sonner";

interface QuoteItem {
  id: string;
  productId: number;
  productName: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export default function QuoteBuilder() {
  const { user, isAuthenticated } = useAuth();
  const [, navigate] = useLocation();
  const [items, setItems] = useState<QuoteItem[]>([]);
  const [referralCode, setReferralCode] = useState("");
  const [notes, setNotes] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isAuthenticated) {
    navigate("/");
    return null;
  }

  const subtotal = items.reduce((sum, item) => sum + item.total, 0);
  const freeShipping = referralCode.length > 0;
  const shippingCost = freeShipping ? 0 : 100;
  const total = subtotal + shippingCost;

  const handleAddItem = () => {
    // TODO: Open product selector modal
    toast.info("Product selector coming soon");
  };

  const handleRemoveItem = (id: string) => {
    setItems(items.filter(item => item.id !== id));
  };

  const handleUpdateQuantity = (id: string, quantity: number) => {
    setItems(items.map(item =>
      item.id === id ? { ...item, quantity, total: quantity * item.unitPrice } : item
    ));
  };

  const handleSaveDraft = async () => {
    if (items.length === 0) {
      toast.error("Add at least one item to save");
      return;
    }

    setIsSaving(true);
    try {
      // TODO: Call save draft API
      toast.success("Quote draft saved");
    } catch (error) {
      toast.error("Failed to save draft");
    } finally {
      setIsSaving(false);
    }
  };

  const handleSubmitQuote = async () => {
    if (items.length === 0) {
      toast.error("Add at least one item to submit");
      return;
    }

    setIsSubmitting(true);
    try {
      // TODO: Call submit quote API
      toast.success("Quote submitted for review");
      setTimeout(() => navigate("/dashboard"), 2000);
    } catch (error) {
      toast.error("Failed to submit quote");
    } finally {
      setIsSubmitting(false);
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
              Back to Catalogue
            </Button>
          </div>
        </div>
      </nav>

      <main className="container py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold">Quote Builder</h1>
          <p className="mt-2 text-muted-foreground">
            Build your custom wholesale order
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Quote Items */}
          <div className="lg:col-span-2">
            <Card className="border-border bg-card p-6">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-xl font-bold">Quote Items</h2>
                <Button
                  className="bg-accent text-accent-foreground hover:bg-accent/90"
                  onClick={handleAddItem}
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Add Product
                </Button>
              </div>

              {items.length === 0 ? (
                <div className="rounded-lg border border-dashed border-border p-12 text-center">
                  <p className="text-muted-foreground">
                    No items added yet. Click "Add Product" to get started.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Table Header */}
                  <div className="hidden grid-cols-12 gap-4 border-b border-border pb-4 text-sm font-semibold text-muted-foreground md:grid">
                    <div className="col-span-4">Product</div>
                    <div className="col-span-2 text-right">Unit Price</div>
                    <div className="col-span-2 text-right">Quantity</div>
                    <div className="col-span-2 text-right">Total</div>
                    <div className="col-span-1"></div>
                  </div>

                  {/* Items */}
                  {items.map(item => (
                    <div
                      key={item.id}
                      className="grid gap-4 rounded-lg border border-border bg-background p-4 md:grid-cols-12 md:items-center"
                    >
                      <div className="md:col-span-4">
                        <p className="font-semibold">{item.productName}</p>
                        <p className="text-sm text-muted-foreground">ID: {item.productId}</p>
                      </div>
                      <div className="md:col-span-2 text-right">
                        <p className="font-semibold">R{item.unitPrice.toFixed(2)}</p>
                      </div>
                      <div className="md:col-span-2">
                        <Input
                          type="number"
                          min="1"
                          value={item.quantity}
                          onChange={e => handleUpdateQuantity(item.id, parseInt(e.target.value) || 1)}
                          className="text-right"
                        />
                      </div>
                      <div className="md:col-span-2 text-right">
                        <p className="font-bold text-accent">R{item.total.toFixed(2)}</p>
                      </div>
                      <div className="md:col-span-1 flex justify-end">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRemoveItem(item.id)}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Notes Section */}
              <div className="mt-8 border-t border-border pt-8">
                <Label htmlFor="notes">Additional Notes</Label>
                <Textarea
                  id="notes"
                  placeholder="Add any special instructions or requirements..."
                  value={notes}
                  onChange={e => setNotes(e.target.value)}
                  className="mt-2"
                  rows={4}
                />
              </div>
            </Card>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="border-border bg-card sticky top-4 p-6">
              <h2 className="mb-6 text-xl font-bold">Order Summary</h2>

              {/* Referral Code */}
              <div className="mb-6">
                <Label htmlFor="referral">Referral Code (Optional)</Label>
                <Input
                  id="referral"
                  placeholder="Enter referral code"
                  value={referralCode}
                  onChange={e => setReferralCode(e.target.value)}
                  className="mt-2"
                />
                {referralCode && (
                  <p className="mt-2 text-sm text-accent">
                    ✓ Free shipping applied
                  </p>
                )}
              </div>

              {/* Summary Lines */}
              <div className="space-y-3 border-t border-border pt-4">
                <div className="flex justify-between text-sm">
                  <span>Subtotal:</span>
                  <span>R{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Shipping:</span>
                  <span className={freeShipping ? "text-accent" : ""}>
                    {freeShipping ? "FREE" : `R${shippingCost.toFixed(2)}`}
                  </span>
                </div>
              </div>

              {/* Total */}
              <div className="mt-4 border-t border-border pt-4">
                <div className="flex justify-between">
                  <span className="font-bold">Total:</span>
                  <span className="text-xl font-bold text-accent">R{total.toFixed(2)}</span>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-6 space-y-3">
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={handleSaveDraft}
                  disabled={items.length === 0 || isSaving}
                >
                  <Save className="mr-2 h-4 w-4" />
                  {isSaving ? "Saving..." : "Save Draft"}
                </Button>
                <Button
                  className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
                  onClick={handleSubmitQuote}
                  disabled={items.length === 0 || isSubmitting}
                >
                  <Send className="mr-2 h-4 w-4" />
                  {isSubmitting ? "Submitting..." : "Submit Quote"}
                </Button>
              </div>

              {/* Info */}
              <div className="mt-6 rounded-lg border border-border bg-background p-4 text-xs text-muted-foreground">
                <p>
                  Your quote will be reviewed by our team. You'll receive an email with approval or
                  feedback within 24 hours.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
