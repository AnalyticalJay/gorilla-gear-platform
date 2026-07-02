import { useState, useEffect } from 'react';
import { useAuth } from '@/_core/hooks/useAuth';
import { trpc } from '@/lib/trpc';
import { useLocation } from 'wouter';
import { ChevronLeft, Eye, Download, Plus } from 'lucide-react';

export default function MyQuotes() {
  const { isAuthenticated, user } = useAuth();
  const [, setLocation] = useLocation();
  const [selectedQuote, setSelectedQuote] = useState<any>(null);
  const [filterStatus, setFilterStatus] = useState('all');
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1024);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowWidth < 768;
  const isTablet = windowWidth < 1024;

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      setLocation('/');
    }
  }, [isAuthenticated, setLocation]);

  const { data: quotes, isLoading, error } = trpc.quote.getMyQuotes.useQuery();

  const filteredQuotes = quotes?.filter((q: any) => 
    filterStatus === 'all' ? true : q.status === filterStatus
  ) || [];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return { bg: '#FFF3CD', text: '#856404', label: 'Pending' };
      case 'approved':
        return { bg: '#D4EDDA', text: '#155724', label: 'Approved' };
      case 'rejected':
        return { bg: '#F8D7DA', text: '#721C24', label: 'Rejected' };
      default:
        return { bg: '#E9ECEF', text: '#383D41', label: 'Submitted' };
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return '⏳';
      case 'approved':
        return '✓';
      case 'rejected':
        return '✕';
      default:
        return '•';
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#FFFFFF' }}>
      {/* Header */}
      <div style={{
        background: '#FFFFFF',
        borderBottom: '1px solid #E0E0E0',
        padding: isMobile ? '16px' : '24px',
        position: 'sticky',
        top: 0,
        zIndex: 100
      }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <button
                onClick={() => setLocation('/')}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: '8px',
                  display: 'flex',
                  alignItems: 'center'
                }}
              >
                <ChevronLeft size={24} color="#000000" />
              </button>
              <h1 style={{ fontSize: isMobile ? '20px' : '28px', fontWeight: '700', color: '#000000', margin: 0 }}>
                My Quotes
              </h1>
            </div>
            <button
              onClick={() => setLocation('/catalogue')}
              style={{
                padding: isMobile ? '8px 12px' : '10px 16px',
                background: '#000000',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: isMobile ? '12px' : '13px',
                fontWeight: '600',
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              <Plus size={16} />
              {!isMobile && 'New Quote'}
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: isMobile ? '16px' : '32px 24px' }}>
        {/* Filter */}
        <div style={{ marginBottom: '24px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <select 
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            style={{
              padding: '8px 12px',
              border: '1px solid #E0E0E0',
              borderRadius: '6px',
              fontSize: '14px',
              background: '#FFFFFF',
              cursor: 'pointer',
              fontWeight: '500'
            }}
          >
            <option value="all">All Quotes</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
          <div style={{ fontSize: '13px', color: '#999999', display: 'flex', alignItems: 'center' }}>
            {filteredQuotes.length} quote{filteredQuotes.length !== 1 ? 's' : ''}
          </div>
        </div>

        {/* Quotes List */}
        {isLoading ? (
          <div style={{ padding: '40px', textAlign: 'center', color: '#999999' }}>
            Loading your quotes...
          </div>
        ) : error ? (
          <div style={{ padding: '40px', textAlign: 'center', color: '#FF0000' }}>
            Error loading quotes. Please try again.
          </div>
        ) : filteredQuotes.length === 0 ? (
          <div style={{
            padding: '60px 24px',
            textAlign: 'center',
            background: '#F5F5F5',
            borderRadius: '8px',
            border: '1px solid #E0E0E0'
          }}>
            <p style={{ fontSize: '16px', color: '#999999', margin: '0 0 16px 0' }}>
              No quotes found
            </p>
            <button
              onClick={() => setLocation('/catalogue')}
              style={{
                padding: '10px 20px',
                background: '#000000',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: '600'
              }}
            >
              Create Your First Quote
            </button>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)',
            gap: isMobile ? '12px' : '16px'
          }}>
            {filteredQuotes.map((quote: any, idx: number) => {
              const statusInfo = getStatusColor(quote.status);
              return (
                <div key={idx} 
                style={{
                  background: '#FFFFFF',
                  border: '1px solid #E0E0E0',
                  borderRadius: '8px',
                  padding: '16px',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = 'none';
                }}
                onClick={() => setSelectedQuote(quote)}
                >
                  {/* Header */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                    <div>
                      <p style={{ fontSize: '12px', color: '#999999', margin: '0 0 4px 0' }}>
                        Quote #{quote.id}
                      </p>
                      <p style={{ fontSize: '13px', color: '#666666', margin: 0 }}>
                        {new Date(quote.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <span style={{
                      padding: '4px 8px',
                      borderRadius: '4px',
                      fontSize: '11px',
                      fontWeight: '600',
                      background: statusInfo.bg,
                      color: statusInfo.text,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}>
                      {getStatusIcon(quote.status)} {statusInfo.label}
                    </span>
                  </div>

                  {/* Items */}
                  <div style={{ marginBottom: '12px', paddingBottom: '12px', borderBottom: '1px solid #E0E0E0' }}>
                    <p style={{ fontSize: '12px', color: '#999999', margin: '0 0 6px 0' }}>
                      {quote.items?.length || 0} item{quote.items?.length !== 1 ? 's' : ''}
                    </p>
                    {quote.items?.slice(0, 2).map((item: any, i: number) => (
                      <p key={i} style={{ fontSize: '12px', color: '#666666', margin: '4px 0' }}>
                        • {item.productName} x{item.quantity}
                      </p>
                    ))}
                    {quote.items?.length > 2 && (
                      <p style={{ fontSize: '12px', color: '#999999', margin: '4px 0', fontStyle: 'italic' }}>
                        +{quote.items.length - 2} more item{quote.items.length - 2 !== 1 ? 's' : ''}
                      </p>
                    )}
                  </div>

                  {/* Total */}
                  <div style={{ marginBottom: '12px' }}>
                    <p style={{ fontSize: '11px', color: '#999999', margin: '0 0 4px 0' }}>
                      Total Amount
                    </p>
                    <p style={{ fontSize: '18px', fontWeight: '700', color: '#000000', margin: 0 }}>
                      R{quote.totalAmount?.toFixed(2) || '0.00'}
                    </p>
                  </div>

                  {/* Actions */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedQuote(quote);
                    }}
                    style={{
                      width: '100%',
                      padding: '8px',
                      background: '#F5F5F5',
                      border: '1px solid #E0E0E0',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontSize: '12px',
                      fontWeight: '600',
                      color: '#000000',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px'
                    }}
                  >
                    <Eye size={14} />
                    View Details
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Quote Details Modal */}
      {selectedQuote && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '16px'
        }}>
          <div style={{
            background: '#FFFFFF',
            borderRadius: '8px',
            padding: isMobile ? '16px' : '24px',
            maxWidth: '600px',
            width: '100%',
            maxHeight: '80vh',
            overflow: 'auto'
          }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#000000', margin: 0 }}>
                Quote #{selectedQuote.id}
              </h3>
              <button
                onClick={() => setSelectedQuote(null)}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '24px',
                  cursor: 'pointer',
                  color: '#999999'
                }}
              >
                ×
              </button>
            </div>

            {/* Status Badge */}
            <div style={{ marginBottom: '16px' }}>
              {(() => {
                const statusInfo = getStatusColor(selectedQuote.status);
                return (
                  <span style={{
                    padding: '6px 12px',
                    borderRadius: '4px',
                    fontSize: '12px',
                    fontWeight: '600',
                    background: statusInfo.bg,
                    color: statusInfo.text,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}>
                    {getStatusIcon(selectedQuote.status)} {statusInfo.label}
                  </span>
                );
              })()}
            </div>

            {/* Quote Info */}
            <div style={{ marginBottom: '16px', paddingBottom: '16px', borderBottom: '1px solid #E0E0E0' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <p style={{ fontSize: '12px', color: '#999999', margin: '0 0 4px 0' }}>Date Submitted</p>
                  <p style={{ fontSize: '14px', color: '#000000', margin: 0, fontWeight: '600' }}>
                    {new Date(selectedQuote.createdAt).toLocaleString()}
                  </p>
                </div>
                <div>
                  <p style={{ fontSize: '12px', color: '#999999', margin: '0 0 4px 0' }}>Total Amount</p>
                  <p style={{ fontSize: '14px', color: '#000000', margin: 0, fontWeight: '600' }}>
                    R{selectedQuote.totalAmount?.toFixed(2) || '0.00'}
                  </p>
                </div>
              </div>
              {selectedQuote.referralCode && (
                <div style={{ marginTop: '12px' }}>
                  <p style={{ fontSize: '12px', color: '#999999', margin: '0 0 4px 0' }}>Referral Code</p>
                  <p style={{ fontSize: '14px', color: '#000000', margin: 0, fontWeight: '600' }}>
                    {selectedQuote.referralCode}
                  </p>
                </div>
              )}
            </div>

            {/* Items */}
            <div style={{ marginBottom: '16px' }}>
              <h4 style={{ fontSize: '14px', fontWeight: '700', color: '#000000', marginBottom: '12px' }}>
                Items ({selectedQuote.items?.length || 0})
              </h4>
              <div style={{ maxHeight: '300px', overflow: 'auto' }}>
                {selectedQuote.items?.map((item: any, idx: number) => (
                  <div key={idx} style={{
                    padding: '12px',
                    background: '#F5F5F5',
                    borderRadius: '4px',
                    marginBottom: '8px',
                    fontSize: '13px'
                  }}>
                    <p style={{ margin: '0 0 4px 0', color: '#000000', fontWeight: '600' }}>
                      {item.productName}
                    </p>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px', fontSize: '12px', color: '#666666' }}>
                      <div>Qty: {item.quantity}</div>
                      <div>Price: R{item.price?.toFixed(2) || '0.00'}</div>
                      <div style={{ textAlign: 'right', fontWeight: '600', color: '#000000' }}>
                        R{(item.quantity * item.price)?.toFixed(2) || '0.00'}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Notes */}
            {selectedQuote.notes && (
              <div style={{ marginBottom: '16px', paddingBottom: '16px', borderBottom: '1px solid #E0E0E0' }}>
                <h4 style={{ fontSize: '14px', fontWeight: '700', color: '#000000', marginBottom: '8px' }}>
                  Notes
                </h4>
                <p style={{ fontSize: '13px', color: '#666666', margin: 0, lineHeight: '1.5' }}>
                  {selectedQuote.notes}
                </p>
              </div>
            )}

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', flexWrap: 'wrap' }}>
              {selectedQuote.status === 'approved' && (
                <button
                  style={{
                    padding: '10px 16px',
                    background: '#000000',
                    color: '#FFFFFF',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '13px',
                    fontWeight: '600',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  <Download size={14} />
                  Convert to Order
                </button>
              )}
              <button
                onClick={() => {
                  // Re-request quote by loading items back into cart
                  setLocation('/quote-request');
                }}
                style={{
                  padding: '10px 16px',
                  background: '#FF4444',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '13px',
                  fontWeight: '600',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <Plus size={14} />
                Re-request Quote
              </button>
              <button
                onClick={() => setSelectedQuote(null)}
                style={{
                  padding: '10px 16px',
                  background: '#F5F5F5',
                  color: '#000000',
                  border: '1px solid #E0E0E0',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '13px',
                  fontWeight: '600'
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
