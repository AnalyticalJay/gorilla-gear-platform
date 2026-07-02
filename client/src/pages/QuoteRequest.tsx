import { useState } from 'react';
import { useAuth } from '../_core/hooks/useAuth';
import { useQuoteCart } from '../hooks/useQuoteCart';
import { trpc } from '../lib/trpc';
import { useLocation } from 'wouter';

export default function QuoteRequest() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const { items, updateQuantity, removeItem, clearCart, getSubtotal } = useQuoteCart();
  const [notes, setNotes] = useState('');
  const [referralCode, setReferralCode] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const submitQuoteMutation = trpc.quote.create.useMutation();

  // Redirect to login if not authenticated
  if (!user) {
    return (
      <div style={{ padding: '40px 20px', textAlign: 'center' }}>
        <h1>Please Log In</h1>
        <p>You need to be logged in to submit a quote request.</p>
        <button
          onClick={() => setLocation('/login')}
          style={{
            padding: '12px 24px',
            backgroundColor: '#000',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '16px',
          }}
        >
          Log In
        </button>
      </div>
    );
  }

  // Show empty state
  if (items.length === 0 && !submitSuccess) {
    return (
      <div style={{ padding: '40px 20px', maxWidth: '1200px', margin: '0 auto' }}>
        <h1>Quote Request</h1>
        <div
          style={{
            padding: '40px',
            textAlign: 'center',
            backgroundColor: '#f5f5f5',
            borderRadius: '8px',
            marginTop: '20px',
          }}
        >
          <p style={{ fontSize: '18px', marginBottom: '20px' }}>
            Your quote is empty. Add products from the catalogue to get started.
          </p>
          <button
            onClick={() => setLocation('/catalogue')}
            style={{
              padding: '12px 24px',
              backgroundColor: '#000',
              color: '#fff',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '16px',
            }}
          >
            Browse Products
          </button>
        </div>
      </div>
    );
  }

  // Show success state
  if (submitSuccess) {
    return (
      <div style={{ padding: '40px 20px', maxWidth: '1200px', margin: '0 auto' }}>
        <div
          style={{
            padding: '40px',
            textAlign: 'center',
            backgroundColor: '#f0f9ff',
            borderRadius: '8px',
            border: '2px solid #000',
          }}
        >
          <h2 style={{ marginBottom: '10px' }}>Quote Submitted Successfully!</h2>
          <p style={{ marginBottom: '20px', color: '#666' }}>
            Your quote request has been submitted. Our team will review it and get back to you shortly.
          </p>
          <button
            onClick={() => {
              clearCart();
              setLocation('/');
            }}
            style={{
              padding: '12px 24px',
              backgroundColor: '#000',
              color: '#fff',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '16px',
            }}
          >
            Return to Home
          </button>
        </div>
      </div>
    );
  }

  const subtotal = getSubtotal();
  const shippingEstimate = subtotal > 5000 ? 0 : 250; // Free shipping over R5000
  const total = subtotal + shippingEstimate;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError('');

    try {
      await submitQuoteMutation.mutateAsync({
        items: items.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
          unitPrice: item.price,
        })),
        notes,
        referralCode: referralCode || undefined,
      });
      setSubmitSuccess(true);
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : 'Failed to submit quote. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{ padding: '40px 20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1>Quote Request</h1>
      <p style={{ color: '#666', marginBottom: '30px' }}>
        Review your selected products and submit your quote request
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '30px' }}>
        {/* Products Table */}
        <div>
          <div style={{ overflowX: 'auto' }}>
            <table
              style={{
                width: '100%',
                borderCollapse: 'collapse',
                marginBottom: '30px',
              }}
            >
              <thead>
                <tr style={{ borderBottom: '2px solid #000' }}>
                  <th style={{ textAlign: 'left', padding: '12px', fontWeight: 'bold' }}>
                    Product
                  </th>
                  <th style={{ textAlign: 'center', padding: '12px', fontWeight: 'bold' }}>
                    SKU
                  </th>
                  <th style={{ textAlign: 'right', padding: '12px', fontWeight: 'bold' }}>
                    Price
                  </th>
                  <th style={{ textAlign: 'center', padding: '12px', fontWeight: 'bold' }}>
                    Qty
                  </th>
                  <th style={{ textAlign: 'right', padding: '12px', fontWeight: 'bold' }}>
                    Total
                  </th>
                  <th style={{ textAlign: 'center', padding: '12px', fontWeight: 'bold' }}>
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.productId} style={{ borderBottom: '1px solid #eee' }}>
                    <td style={{ padding: '12px' }}>
                      <div>
                        <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>
                          {item.name}
                        </div>
                        <div style={{ fontSize: '12px', color: '#999' }}>
                          {item.brandName}
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '12px', textAlign: 'center', fontSize: '12px' }}>
                      {item.sku}
                    </td>
                    <td style={{ padding: '12px', textAlign: 'right' }}>
                      R{item.price.toFixed(2)}
                    </td>
                    <td style={{ padding: '12px', textAlign: 'center' }}>
                      <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) =>
                          updateQuantity(item.productId, parseInt(e.target.value) || 1)
                        }
                        style={{
                          width: '50px',
                          padding: '6px',
                          textAlign: 'center',
                          border: '1px solid #ddd',
                          borderRadius: '4px',
                        }}
                      />
                    </td>
                    <td style={{ padding: '12px', textAlign: 'right', fontWeight: 'bold' }}>
                      R{(item.price * item.quantity).toFixed(2)}
                    </td>
                    <td style={{ padding: '12px', textAlign: 'center' }}>
                      <button
                        onClick={() => removeItem(item.productId)}
                        style={{
                          padding: '6px 12px',
                          backgroundColor: '#f5f5f5',
                          border: '1px solid #ddd',
                          borderRadius: '4px',
                          cursor: 'pointer',
                          fontSize: '12px',
                        }}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Notes Section */}
          <div style={{ marginBottom: '30px' }}>
            <h3 style={{ marginBottom: '12px' }}>Additional Notes</h3>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add any special requests or notes about your order..."
              style={{
                width: '100%',
                minHeight: '120px',
                padding: '12px',
                border: '1px solid #ddd',
                borderRadius: '4px',
                fontFamily: 'inherit',
                fontSize: '14px',
                resize: 'vertical',
              }}
            />
          </div>

          {/* Referral Code Section */}
          <div style={{ marginBottom: '30px' }}>
            <h3 style={{ marginBottom: '12px' }}>Referral Code (Optional)</h3>
            <input
              type="text"
              value={referralCode}
              onChange={(e) => setReferralCode(e.target.value)}
              placeholder="Enter referral code if applicable"
              style={{
                width: '100%',
                padding: '12px',
                border: '1px solid #ddd',
                borderRadius: '4px',
                fontSize: '14px',
              }}
            />
          </div>

          {submitError && (
            <div
              style={{
                padding: '12px',
                backgroundColor: '#fee',
                color: '#c00',
                borderRadius: '4px',
                marginBottom: '20px',
                fontSize: '14px',
              }}
            >
              {submitError}
            </div>
          )}
        </div>

        {/* Summary Sidebar */}
        <div>
          <div
            style={{
              backgroundColor: '#f5f5f5',
              padding: '20px',
              borderRadius: '8px',
              position: 'sticky',
              top: '20px',
            }}
          >
            <h3 style={{ marginBottom: '20px' }}>Order Summary</h3>

            <div style={{ marginBottom: '12px', display: 'flex', justifyContent: 'space-between' }}>
              <span>Subtotal ({items.length} items)</span>
              <span style={{ fontWeight: 'bold' }}>R{subtotal.toFixed(2)}</span>
            </div>

            <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'space-between' }}>
              <span>Shipping (Estimate)</span>
              <span style={{ fontWeight: 'bold' }}>
                {shippingEstimate === 0 ? 'FREE' : `R${shippingEstimate.toFixed(2)}`}
              </span>
            </div>

            <div
              style={{
                borderTop: '2px solid #ddd',
                paddingTop: '12px',
                marginBottom: '20px',
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '18px',
              }}
            >
              <span style={{ fontWeight: 'bold' }}>Total</span>
              <span style={{ fontWeight: 'bold' }}>R{total.toFixed(2)}</span>
            </div>

            <button
              onClick={handleSubmit}
              disabled={isSubmitting || items.length === 0}
              style={{
                width: '100%',
                padding: '12px',
                backgroundColor: isSubmitting ? '#ccc' : '#000',
                color: '#fff',
                border: 'none',
                borderRadius: '4px',
                cursor: isSubmitting ? 'not-allowed' : 'pointer',
                fontSize: '16px',
                fontWeight: 'bold',
                marginBottom: '10px',
              }}
            >
              {isSubmitting ? 'Submitting...' : 'Submit Quote Request'}
            </button>

            <button
              onClick={() => setLocation('/catalogue')}
              style={{
                width: '100%',
                padding: '12px',
                backgroundColor: '#fff',
                color: '#000',
                border: '2px solid #000',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: 'bold',
              }}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
