import React, { useState } from 'react';
import { trpc } from '../lib/trpc';
import { useAuth } from '../_core/hooks/useAuth';
import { useLocation } from 'wouter';
import { AlertCircle, CheckCircle, Loader } from 'lucide-react';

export function QuoteConversion() {
  const { user } = useAuth();
  const [, navigate] = useLocation();
  const [selectedQuoteId, setSelectedQuoteId] = useState<number | null>(null);
  const [convertingQuoteId, setConvertingQuoteId] = useState<number | null>(null);

  // Fetch approved quotes
  const quotesQuery = trpc.quote.getMyQuotes.useQuery(undefined, {
    enabled: !!user,
  });

  // Convert quote to order mutation
  const convertMutation = trpc.quote.convertToOrder.useMutation();

  const approvedQuotes = quotesQuery.data?.filter(q => q.status === 'approved') || [];

  const handleConvert = async (quoteId: number) => {
    setConvertingQuoteId(quoteId);
    try {
      const result = await convertMutation.mutateAsync({ quoteId });
      if (result.success && result.orderId) {
        alert(`Order #${result.orderId} created successfully! Redirecting to payment...`);
        navigate(`/payment-details/${result.orderId}`);
      }
    } catch (error) {
      alert(`Conversion failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setConvertingQuoteId(null);
    }
  };

  if (!user) {
    return (
      <div style={{ padding: '40px 20px', textAlign: 'center' }}>
        <AlertCircle size={48} style={{ color: '#FF9800', marginBottom: '16px' }} />
        <h2>Please log in to convert quotes</h2>
      </div>
    );
  }

  if (quotesQuery.isLoading) {
    return (
      <div style={{ padding: '40px 20px', textAlign: 'center' }}>
        <Loader size={48} style={{ color: '#2196F3', marginBottom: '16px', animation: 'spin 1s linear infinite' }} />
        <p>Loading quotes...</p>
      </div>
    );
  }

  if (quotesQuery.isError) {
    return (
      <div style={{ padding: '40px 20px', textAlign: 'center' }}>
        <AlertCircle size={48} style={{ color: '#F44336', marginBottom: '16px' }} />
        <p>Error loading quotes: {quotesQuery.error.message}</p>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '40px 20px' }}>
      <h1 style={{ fontSize: '28px', fontWeight: '700', marginBottom: '8px' }}>Convert Quotes to Orders</h1>
      <p style={{ color: '#666', marginBottom: '32px' }}>
        Select an approved quote below to convert it into an order and proceed to payment.
      </p>

      {approvedQuotes.length === 0 ? (
        <div style={{
          padding: '40px',
          background: '#F5F5F5',
          borderRadius: '8px',
          textAlign: 'center',
          border: '1px solid #E0E0E0'
        }}>
          <CheckCircle size={48} style={{ color: '#4CAF50', marginBottom: '16px' }} />
          <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px' }}>No Approved Quotes</h3>
          <p style={{ color: '#666' }}>You don't have any approved quotes yet. Create a quote and wait for admin approval.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '16px' }}>
          {approvedQuotes.map((quote) => (
            <div
              key={quote.id}
              onClick={() => setSelectedQuoteId(selectedQuoteId === quote.id ? null : quote.id)}
              style={{
                padding: '20px',
                border: '1px solid #E0E0E0',
                borderRadius: '8px',
                background: selectedQuoteId === quote.id ? '#F5F5F5' : '#FFF',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '12px' }}>
                <div>
                  <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '4px' }}>
                    Quote #{quote.id}
                  </h3>
                  <p style={{ fontSize: '12px', color: '#999' }}>
                    Created {new Date(quote.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '20px', fontWeight: '700', color: '#2196F3' }}>
                    R {quote.totalAmount}
                  </div>
                  <div style={{
                    display: 'inline-block',
                    padding: '4px 8px',
                    background: '#4CAF50',
                    color: '#FFF',
                    borderRadius: '4px',
                    fontSize: '11px',
                    fontWeight: '600',
                    marginTop: '4px'
                  }}>
                    Approved
                  </div>
                </div>
              </div>

              {selectedQuoteId === quote.id && (
                <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid #E0E0E0' }}>


                  {quote.notes && (
                    <div style={{ marginBottom: '12px' }}>
                      <p style={{ fontSize: '12px', color: '#666', marginBottom: '4px' }}>Notes:</p>
                      <p style={{ fontSize: '13px', color: '#333', fontStyle: 'italic' }}>
                        {quote.notes}
                      </p>
                    </div>
                  )}

                  <div style={{ display: 'flex', gap: '8px', marginTop: '16px' }}>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleConvert(quote.id);
                      }}
                      disabled={convertingQuoteId === quote.id}
                      style={{
                        flex: 1,
                        padding: '12px',
                        background: convertingQuoteId === quote.id ? '#CCC' : '#2196F3',
                        color: '#FFF',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: convertingQuoteId === quote.id ? 'not-allowed' : 'pointer',
                        fontSize: '14px',
                        fontWeight: '600',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px'
                      }}
                    >
                      {convertingQuoteId === quote.id ? (
                        <>
                          <Loader size={16} style={{ animation: 'spin 1s linear infinite' }} />
                          Converting...
                        </>
                      ) : (
                        'Convert to Order'
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
