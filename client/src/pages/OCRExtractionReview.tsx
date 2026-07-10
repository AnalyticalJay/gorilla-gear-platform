import { useState } from 'react';
import { trpc } from '@/lib/trpc';
import { Zap, CheckCircle, AlertCircle, Eye } from 'lucide-react';

export default function OCRExtractionReview() {
  const [selectedPayment, setSelectedPayment] = useState<any>(null);
  const [extracting, setExtracting] = useState(false);
  const [historyTab, setHistoryTab] = useState<'pending' | 'success' | 'manual_review' | 'failed'>('pending');
  const [sortBy, setSortBy] = useState<'date' | 'confidence' | 'amount'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [confidenceFilter, setConfidenceFilter] = useState<'all' | 'high' | 'medium' | 'low'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [verificationFilter, setVerificationFilter] = useState<'all' | 'verified' | 'unverified'>('all');
  const [showCorrectionForm, setShowCorrectionForm] = useState(false);
  const [correctionData, setCorrectionData] = useState({ amount: '', date: '', notes: '' });

  const pendingQuery = trpc.payment.getPendingExtractions.useQuery();
  const historyQuery = trpc.payment.getExtractionHistory.useQuery(
    { status: historyTab as 'success' | 'manual_review' | 'failed' },
    { enabled: historyTab !== 'pending' }
  );
  const extractMutation = trpc.payment.extractPaymentDetails.useMutation();
  const correctMutation = trpc.payment.correctOCRExtraction.useMutation();

  const handleExtract = (orderId: number) => {
    setExtracting(true);
    extractMutation.mutate(
      { orderId },
      {
        onSuccess: (result) => {
          setSelectedPayment(result);
          pendingQuery.refetch();
          alert('OCR extraction completed successfully');
        },
        onError: (error) => {
          alert(`Extraction failed: ${error.message}`);
        },
        onSettled: () => {
          setExtracting(false);
        }
      }
    );
  };

  const payments = historyTab === 'pending' ? (pendingQuery.data || []) : (historyQuery.data || []);
  const isLoading = historyTab === 'pending' ? pendingQuery.isLoading : historyQuery.isLoading;

  // Apply filters and sorting
  const filteredPayments = payments
    .filter((p: any) => {
      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        if (!(
          p.orderId?.toString().includes(query) ||
          p.extractedAmount?.toString().includes(query) ||
          p.customerName?.toLowerCase().includes(query) ||
          p.customerEmail?.toLowerCase().includes(query)
        )) {
          return false;
        }
      }

      // Confidence filter
      if (confidenceFilter !== 'all' && p.confidence) {
        const conf = p.confidence;
        if (confidenceFilter === 'high' && conf < 0.8) return false;
        if (confidenceFilter === 'medium' && (conf < 0.5 || conf >= 0.8)) return false;
        if (confidenceFilter === 'low' && conf >= 0.5) return false;
      }

      // Verification filter
      if (verificationFilter === 'verified' && !p.proofVerified) return false;
      if (verificationFilter === 'unverified' && p.proofVerified) return false;

      return true;
    })
    .sort((a: any, b: any) => {
      let compareValue = 0;
      if (sortBy === 'date') {
        compareValue = new Date(a.createdAt || 0).getTime() - new Date(b.createdAt || 0).getTime();
      } else if (sortBy === 'confidence') {
        compareValue = (a.confidence || 0) - (b.confidence || 0);
      } else if (sortBy === 'amount') {
        compareValue = (a.extractedAmount || 0) - (b.extractedAmount || 0);
      }
      return sortOrder === 'desc' ? -compareValue : compareValue;
    });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success':
        return '#D4EDDA';
      case 'manual_review':
        return '#FFF3CD';
      case 'failed':
        return '#F8D7DA';
      default:
        return '#E8F5E9';
    }
  };

  const getStatusTextColor = (status: string) => {
    switch (status) {
      case 'success':
        return '#155724';
      case 'manual_review':
        return '#856404';
      case 'failed':
        return '#721C24';
      default:
        return '#1B5E20';
    }
  };

  return (
    <div style={{ padding: '24px' }}>
      <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '24px' }}>
        OCR Payment Extraction Review
      </h2>

      {/* Tab Navigation */}
      <div style={{ display: 'flex', gap: '16px', marginBottom: '24px', borderBottom: '1px solid #E0E0E0', overflowX: 'auto' }}>
        {(['pending', 'success', 'manual_review', 'failed'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setHistoryTab(tab)}
            style={{
              padding: '12px 16px',
              background: 'none',
              border: 'none',
              borderBottom: historyTab === tab ? '2px solid #000' : 'none',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: historyTab === tab ? '700' : '500',
              color: historyTab === tab ? '#000' : '#999',
              whiteSpace: 'nowrap'
            }}
          >
            {tab === 'manual_review' ? 'Manual Review' : tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Filter and Sort Controls */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '24px', padding: '16px', backgroundColor: '#F5F5F5', borderRadius: '8px' }}>
        {/* Search Input */}
        <div>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', marginBottom: '6px', color: '#666' }}>Search</label>
          <input
            type="text"
            placeholder="Order ID, Amount, Name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: '100%',
              padding: '8px 12px',
              border: '1px solid #DDD',
              borderRadius: '4px',
              fontSize: '14px',
              boxSizing: 'border-box'
            }}
          />
        </div>

        {/* Confidence Filter */}
        <div>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', marginBottom: '6px', color: '#666' }}>Confidence</label>
          <select
            value={confidenceFilter}
            onChange={(e) => setConfidenceFilter(e.target.value as any)}
            style={{
              width: '100%',
              padding: '8px 12px',
              border: '1px solid #DDD',
              borderRadius: '4px',
              fontSize: '14px',
              boxSizing: 'border-box'
            }}
          >
            <option value="all">All Confidence Levels</option>
            <option value="high">High (80%+)</option>
            <option value="medium">Medium (50-80%)</option>
            <option value="low">Low (&lt;50%)</option>
          </select>
        </div>

        {/* Verification Filter */}
        <div>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', marginBottom: '6px', color: '#666' }}>Verification Status</label>
          <select
            value={verificationFilter}
            onChange={(e) => setVerificationFilter(e.target.value as any)}
            style={{
              width: '100%',
              padding: '8px 12px',
              border: '1px solid #DDD',
              borderRadius: '4px',
              fontSize: '14px',
              boxSizing: 'border-box'
            }}
          >
            <option value="all">All Statuses</option>
            <option value="verified">Verified</option>
            <option value="unverified">Unverified</option>
          </select>
        </div>

        {/* Sort By */}
        <div>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', marginBottom: '6px', color: '#666' }}>Sort By</label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            style={{
              width: '100%',
              padding: '8px 12px',
              border: '1px solid #DDD',
              borderRadius: '4px',
              fontSize: '14px',
              boxSizing: 'border-box'
            }}
          >
            <option value="date">Date</option>
            <option value="confidence">Confidence Score</option>
            <option value="amount">Amount</option>
          </select>
        </div>

        {/* Sort Order */}
        <div>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', marginBottom: '6px', color: '#666' }}>Order</label>
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value as any)}
            style={{
              width: '100%',
              padding: '8px 12px',
              border: '1px solid #DDD',
              borderRadius: '4px',
              fontSize: '14px',
              boxSizing: 'border-box'
            }}
          >
            <option value="desc">Descending</option>
            <option value="asc">Ascending</option>
          </select>
        </div>

        {/* Reset Filters */}
        <div style={{ display: 'flex', alignItems: 'flex-end' }}>
          <button
            onClick={() => {
              setSearchQuery('');
              setConfidenceFilter('all');
              setVerificationFilter('all');
              setSortBy('date');
              setSortOrder('desc');
            }}
            style={{
              width: '100%',
              padding: '8px 12px',
              backgroundColor: '#E0E0E0',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '600',
              color: '#333'
            }}
          >
            Reset Filters
          </button>
        </div>
      </div>

      {/* Results Count */}
      <div style={{ marginBottom: '16px', fontSize: '14px', color: '#666' }}>
        Showing {filteredPayments.length} of {payments.length} results
      </div>

      {/* Loading State */}
      {isLoading && (
        <div style={{ textAlign: 'center', padding: '40px', color: '#999' }}>
          Loading extractions...
        </div>
      )}

      {/* Empty State */}
      {!isLoading && payments.length === 0 && (
        <div style={{ textAlign: 'center', padding: '40px', color: '#999' }}>
          No {historyTab} extractions
        </div>
      )}

      {/* Empty Filtered Results */}
      {!isLoading && payments.length > 0 && filteredPayments.length === 0 && (
        <div style={{ textAlign: 'center', padding: '40px', color: '#999' }}>
          No results match your filters. Try adjusting your search criteria.
        </div>
      )}

      {/* Payments Table */}
      {!isLoading && filteredPayments.length > 0 && (
        <div style={{ overflowX: 'auto', marginBottom: '24px' }}>
          <table style={{
            width: '100%',
            borderCollapse: 'collapse',
            fontSize: '13px'
          }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #E0E0E0', background: '#FAFAFA' }}>
                <th style={{ padding: '12px', textAlign: 'left', fontWeight: '700' }}>Order ID</th>
                <th style={{ padding: '12px', textAlign: 'left', fontWeight: '700' }}>Amount</th>
                <th style={{ padding: '12px', textAlign: 'left', fontWeight: '700' }}>Extracted</th>
                <th style={{ padding: '12px', textAlign: 'left', fontWeight: '700' }}>Confidence</th>
                <th style={{ padding: '12px', textAlign: 'left', fontWeight: '700' }}>Status</th>
                <th style={{ padding: '12px', textAlign: 'center', fontWeight: '700' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredPayments.map((item: any, idx: number) => (
                <tr key={idx} style={{ borderBottom: '1px solid #E0E0E0' }}>
                  <td style={{ padding: '12px' }}>#{item.payment?.orderId}</td>
                  <td style={{ padding: '12px' }}>R {item.payment?.amount}</td>
                  <td style={{ padding: '12px' }}>
                    {item.payment?.extractedAmount ? `R ${item.payment.extractedAmount}` : '-'}
                  </td>
                  <td style={{ padding: '12px' }}>
                    {item.payment?.extractionConfidence ? `${(item.payment.extractionConfidence * 100).toFixed(0)}%` : '-'}
                  </td>
                  <td style={{ padding: '12px' }}>
                    <span style={{
                      display: 'inline-block',
                      padding: '4px 8px',
                      background: getStatusColor(item.payment?.extractionStatus),
                      borderRadius: '4px',
                      fontSize: '12px',
                      fontWeight: '600',
                      color: getStatusTextColor(item.payment?.extractionStatus)
                    }}>
                      {item.payment?.extractionStatus === 'manual_review' ? 'Manual Review' : item.payment?.extractionStatus}
                    </span>
                  </td>
                  <td style={{ padding: '12px', textAlign: 'center' }}>
                    {historyTab === 'pending' ? (
                      <button
                        onClick={() => handleExtract(item.payment.orderId)}
                        disabled={extracting}
                        style={{
                          background: extracting ? '#CCC' : '#FFC107',
                          border: 'none',
                          padding: '6px 12px',
                          borderRadius: '4px',
                          cursor: extracting ? 'not-allowed' : 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px',
                          fontSize: '12px',
                          fontWeight: '600',
                          margin: '0 auto',
                          opacity: extracting ? 0.6 : 1
                        }}
                      >
                        <Zap size={14} />
                        {extracting ? 'Extracting...' : 'Extract'}
                      </button>
                    ) : (
                      <button
                        onClick={() => setSelectedPayment(item)}
                        style={{
                          background: '#E3F2FD',
                          border: '1px solid #90CAF9',
                          padding: '6px 12px',
                          borderRadius: '4px',
                          cursor: 'pointer',
                          fontSize: '12px',
                          fontWeight: '600',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px',
                          margin: '0 auto'
                        }}
                      >
                        <Eye size={14} />
                        View
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Extraction Result Modal */}
      {selectedPayment && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.7)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            background: '#FFF',
            borderRadius: '8px',
            maxWidth: '600px',
            width: '90%',
            padding: '24px',
            maxHeight: '90vh',
            overflowY: 'auto',
            position: 'relative'
          }}>
            <button
              onClick={() => setSelectedPayment(null)}
              style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                background: 'none',
                border: 'none',
                fontSize: '24px',
                cursor: 'pointer',
                color: '#999'
              }}
            >
              ×
            </button>

            <h3 style={{ marginBottom: '16px', fontSize: '16px', fontWeight: '700' }}>
              OCR Extraction Results - Order #{selectedPayment.payment?.orderId}
            </h3>

            {/* Extraction Data */}
            {selectedPayment.payment?.extractionStatus !== 'pending' && (
              <div style={{ marginBottom: '24px', padding: '16px', background: '#F5F5F5', borderRadius: '4px' }}>
                <h4 style={{ fontSize: '13px', fontWeight: '700', marginBottom: '12px' }}>Extracted Data</h4>
                
                <div style={{ marginBottom: '12px' }}>
                  <label style={{ fontSize: '12px', fontWeight: '600', color: '#666' }}>Amount</label>
                  <div style={{ fontSize: '16px', fontWeight: '700', color: '#000', marginTop: '4px' }}>
                    R {selectedPayment.payment?.extractedAmount || 'Not found'}
                  </div>
                </div>

                <div style={{ marginBottom: '12px' }}>
                  <label style={{ fontSize: '12px', fontWeight: '600', color: '#666' }}>Date</label>
                  <div style={{ fontSize: '16px', fontWeight: '700', color: '#000', marginTop: '4px' }}>
                    {selectedPayment.payment?.extractedDate || 'Not found'}
                  </div>
                </div>

                <div style={{ marginBottom: '12px' }}>
                  <label style={{ fontSize: '12px', fontWeight: '600', color: '#666' }}>Confidence</label>
                  <div style={{ fontSize: '14px', fontWeight: '700', marginTop: '4px' }}>
                    <span style={{
                      display: 'inline-block',
                      padding: '4px 8px',
                      background: selectedPayment.payment?.extractionConfidence >= 0.8 ? '#D4EDDA' : selectedPayment.payment?.extractionConfidence >= 0.5 ? '#FFF3CD' : '#F8D7DA',
                      borderRadius: '4px',
                      color: selectedPayment.payment?.extractionConfidence >= 0.8 ? '#155724' : selectedPayment.payment?.extractionConfidence >= 0.5 ? '#856404' : '#721C24'
                    }}>
                      {(selectedPayment.payment?.extractionConfidence * 100).toFixed(0)}%
                    </span>
                  </div>
                </div>

                {selectedPayment.payment?.extractionNotes && (
                  <div>
                    <label style={{ fontSize: '12px', fontWeight: '600', color: '#666' }}>Notes</label>
                    <div style={{ fontSize: '12px', color: '#666', marginTop: '4px', fontStyle: 'italic', lineHeight: '1.5' }}>
                      {selectedPayment.payment.extractionNotes}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Order Details */}
            <div style={{ marginBottom: '24px', padding: '16px', background: '#F5F5F5', borderRadius: '4px' }}>
              <h4 style={{ fontSize: '13px', fontWeight: '700', marginBottom: '12px' }}>Order Details</h4>
              
              <div style={{ marginBottom: '8px' }}>
                <label style={{ fontSize: '12px', fontWeight: '600', color: '#666' }}>Order Amount</label>
                <div style={{ fontSize: '14px', color: '#000', marginTop: '2px' }}>
                  R {selectedPayment.payment?.amount}
                </div>
              </div>

              <div>
                <label style={{ fontSize: '12px', fontWeight: '600', color: '#666' }}>Created Date</label>
                <div style={{ fontSize: '14px', color: '#000', marginTop: '2px' }}>
                  {selectedPayment.order?.createdAt ? new Date(selectedPayment.order.createdAt).toLocaleDateString() : 'N/A'}
                </div>
              </div>
            </div>

            {/* Manual Correction Form */}
            {selectedPayment.payment?.extractionConfidence < 0.8 && selectedPayment.payment?.extractionStatus !== 'pending' && (
              <div style={{ marginBottom: '24px', padding: '16px', background: '#FFF3CD', borderRadius: '4px', border: '1px solid #FFE69C' }}>
                <h4 style={{ fontSize: '13px', fontWeight: '700', marginBottom: '12px', color: '#856404' }}>Manual Correction</h4>
                
                <div style={{ marginBottom: '12px' }}>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', marginBottom: '4px', color: '#666' }}>Corrected Amount (R)</label>
                  <input
                    type="number"
                    value={correctionData.amount}
                    onChange={(e) => setCorrectionData({ ...correctionData, amount: e.target.value })}
                    placeholder={selectedPayment.payment?.extractedAmount || '0'}
                    style={{
                      width: '100%',
                      padding: '8px',
                      border: '1px solid #DDD',
                      borderRadius: '4px',
                      fontSize: '13px',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                <div style={{ marginBottom: '12px' }}>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', marginBottom: '4px', color: '#666' }}>Corrected Date</label>
                  <input
                    type="date"
                    value={correctionData.date}
                    onChange={(e) => setCorrectionData({ ...correctionData, date: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '8px',
                      border: '1px solid #DDD',
                      borderRadius: '4px',
                      fontSize: '13px',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                <div style={{ marginBottom: '12px' }}>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', marginBottom: '4px', color: '#666' }}>Correction Notes</label>
                  <textarea
                    value={correctionData.notes}
                    onChange={(e) => setCorrectionData({ ...correctionData, notes: e.target.value })}
                    placeholder="Explain why this correction was needed..."
                    style={{
                      width: '100%',
                      padding: '8px',
                      border: '1px solid #DDD',
                      borderRadius: '4px',
                      fontSize: '13px',
                      boxSizing: 'border-box',
                      minHeight: '60px',
                      fontFamily: 'inherit'
                    }}
                  />
                </div>

                <button
                  onClick={() => {
                    if (!correctionData.amount || !correctionData.date) {
                      alert('Please fill in amount and date');
                      return;
                    }
                    correctMutation.mutate(
                      {
                        orderId: selectedPayment.payment.orderId,
                        correctedAmount: parseFloat(correctionData.amount),
                        correctedDate: correctionData.date,
                        correctionNotes: correctionData.notes
                      },
                      {
                        onSuccess: () => {
                          alert('Correction submitted successfully');
                          setSelectedPayment(null);
                          setCorrectionData({ amount: '', date: '', notes: '' });
                          historyQuery.refetch();
                        },
                        onError: (error) => {
                          alert(`Correction failed: ${error.message}`);
                        }
                      }
                    );
                  }}
                  disabled={correctMutation.isPending}
                  style={{
                    width: '100%',
                    padding: '8px',
                    background: correctMutation.isPending ? '#CCC' : '#FFC107',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: correctMutation.isPending ? 'not-allowed' : 'pointer',
                    fontSize: '13px',
                    fontWeight: '600',
                    color: '#000'
                  }}
                >
                  {correctMutation.isPending ? 'Submitting...' : 'Submit Correction'}
                </button>
              </div>
            )}

            <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
              <button
                onClick={() => setSelectedPayment(null)}
                style={{
                  padding: '8px 16px',
                  background: '#E0E0E0',
                  border: 'none',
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
