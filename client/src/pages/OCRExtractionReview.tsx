import { useState } from 'react';
import { trpc } from '@/lib/trpc';
import { Zap, CheckCircle, AlertCircle, RefreshCw } from 'lucide-react';

export default function OCRExtractionReview() {
  const [selectedPayment, setSelectedPayment] = useState<any>(null);
  const [extracting, setExtracting] = useState(false);

  const pendingQuery = trpc.payment.getPendingExtractions.useQuery();
  const extractMutation = trpc.payment.extractPaymentDetails.useMutation();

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

  const payments = pendingQuery.data || [];

  return (
    <div style={{ padding: '24px' }}>
      <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '24px' }}>
        OCR Payment Extraction Review
      </h2>

      {/* Loading State */}
      {pendingQuery.isLoading && (
        <div style={{ textAlign: 'center', padding: '40px', color: '#999' }}>
          Loading pending extractions...
        </div>
      )}

      {/* Empty State */}
      {!pendingQuery.isLoading && payments.length === 0 && (
        <div style={{ textAlign: 'center', padding: '40px', color: '#999' }}>
          No pending extractions
        </div>
      )}

      {/* Payments Table */}
      {!pendingQuery.isLoading && payments.length > 0 && (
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
                <th style={{ padding: '12px', textAlign: 'left', fontWeight: '700' }}>Status</th>
                <th style={{ padding: '12px', textAlign: 'left', fontWeight: '700' }}>Extraction</th>
                <th style={{ padding: '12px', textAlign: 'center', fontWeight: '700' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((item: any, idx: number) => (
                <tr key={idx} style={{ borderBottom: '1px solid #E0E0E0' }}>
                  <td style={{ padding: '12px' }}>#{item.payment?.orderId}</td>
                  <td style={{ padding: '12px' }}>R {item.payment?.amount}</td>
                  <td style={{ padding: '12px' }}>
                    <span style={{
                      display: 'inline-block',
                      padding: '4px 8px',
                      background: item.payment?.extractionStatus === 'pending' ? '#FFF3CD' : '#D4EDDA',
                      borderRadius: '4px',
                      fontSize: '12px',
                      fontWeight: '600',
                      color: item.payment?.extractionStatus === 'pending' ? '#856404' : '#155724'
                    }}>
                      {item.payment?.extractionStatus || 'pending'}
                    </span>
                  </td>
                  <td style={{ padding: '12px', fontSize: '12px', color: '#666' }}>
                    {item.payment?.extractionConfidence ? `${(item.payment.extractionConfidence * 100).toFixed(0)}%` : '-'}
                  </td>
                  <td style={{ padding: '12px', textAlign: 'center' }}>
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
            overflowY: 'auto'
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
              OCR Extraction Results
            </h3>

            {/* Extraction Data */}
            {selectedPayment.extraction && (
              <div style={{ marginBottom: '24px', padding: '16px', background: '#F5F5F5', borderRadius: '4px' }}>
                <h4 style={{ fontSize: '13px', fontWeight: '700', marginBottom: '12px' }}>Extracted Data</h4>
                
                <div style={{ marginBottom: '12px' }}>
                  <label style={{ fontSize: '12px', fontWeight: '600', color: '#666' }}>Amount</label>
                  <div style={{ fontSize: '16px', fontWeight: '700', color: '#000', marginTop: '4px' }}>
                    R {selectedPayment.extraction.amount || 'Not found'}
                  </div>
                </div>

                <div style={{ marginBottom: '12px' }}>
                  <label style={{ fontSize: '12px', fontWeight: '600', color: '#666' }}>Date</label>
                  <div style={{ fontSize: '16px', fontWeight: '700', color: '#000', marginTop: '4px' }}>
                    {selectedPayment.extraction.date || 'Not found'}
                  </div>
                </div>

                <div style={{ marginBottom: '12px' }}>
                  <label style={{ fontSize: '12px', fontWeight: '600', color: '#666' }}>Confidence</label>
                  <div style={{ fontSize: '14px', fontWeight: '700', marginTop: '4px' }}>
                    <span style={{
                      display: 'inline-block',
                      padding: '4px 8px',
                      background: selectedPayment.extraction.confidence >= 0.8 ? '#D4EDDA' : selectedPayment.extraction.confidence >= 0.5 ? '#FFF3CD' : '#F8D7DA',
                      borderRadius: '4px',
                      color: selectedPayment.extraction.confidence >= 0.8 ? '#155724' : selectedPayment.extraction.confidence >= 0.5 ? '#856404' : '#721C24'
                    }}>
                      {(selectedPayment.extraction.confidence * 100).toFixed(0)}%
                    </span>
                  </div>
                </div>

                {selectedPayment.extraction.notes && (
                  <div>
                    <label style={{ fontSize: '12px', fontWeight: '600', color: '#666' }}>Notes</label>
                    <div style={{ fontSize: '12px', color: '#666', marginTop: '4px', fontStyle: 'italic' }}>
                      {selectedPayment.extraction.notes}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Validation Results */}
            {selectedPayment.validation && (
              <div style={{ marginBottom: '24px', padding: '16px', background: '#F5F5F5', borderRadius: '4px' }}>
                <h4 style={{ fontSize: '13px', fontWeight: '700', marginBottom: '12px' }}>Validation Against Order</h4>
                
                <div style={{ display: 'flex', gap: '12px', marginBottom: '12px' }}>
                  <div style={{
                    flex: 1,
                    padding: '12px',
                    background: selectedPayment.validation.amountMatch ? '#D4EDDA' : '#F8D7DA',
                    borderRadius: '4px',
                    textAlign: 'center'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px', marginBottom: '4px' }}>
                      {selectedPayment.validation.amountMatch ? <CheckCircle size={16} color="#155724" /> : <AlertCircle size={16} color="#721C24" />}
                      <span style={{ fontSize: '12px', fontWeight: '600' }}>Amount</span>
                    </div>
                    <div style={{ fontSize: '11px', color: selectedPayment.validation.amountMatch ? '#155724' : '#721C24' }}>
                      {selectedPayment.validation.amountMatch ? 'Match' : 'Mismatch'}
                    </div>
                  </div>

                  <div style={{
                    flex: 1,
                    padding: '12px',
                    background: selectedPayment.validation.dateMatch ? '#D4EDDA' : '#F8D7DA',
                    borderRadius: '4px',
                    textAlign: 'center'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px', marginBottom: '4px' }}>
                      {selectedPayment.validation.dateMatch ? <CheckCircle size={16} color="#155724" /> : <AlertCircle size={16} color="#721C24" />}
                      <span style={{ fontSize: '12px', fontWeight: '600' }}>Date</span>
                    </div>
                    <div style={{ fontSize: '11px', color: selectedPayment.validation.dateMatch ? '#155724' : '#721C24' }}>
                      {selectedPayment.validation.dateMatch ? 'Match' : 'Mismatch'}
                    </div>
                  </div>
                </div>

                <div style={{
                  padding: '12px',
                  background: selectedPayment.validation.validationStatus === 'match' ? '#D4EDDA' : selectedPayment.validation.validationStatus === 'partial_match' ? '#FFF3CD' : '#F8D7DA',
                  borderRadius: '4px',
                  borderLeft: `4px solid ${selectedPayment.validation.validationStatus === 'match' ? '#28A745' : selectedPayment.validation.validationStatus === 'partial_match' ? '#FFC107' : '#DC3545'}`
                }}>
                  <div style={{ fontSize: '12px', fontWeight: '600', marginBottom: '4px' }}>
                    Status: {selectedPayment.validation.validationStatus.toUpperCase()}
                  </div>
                  <div style={{ fontSize: '12px', color: '#666' }}>
                    {selectedPayment.validation.validationNotes}
                  </div>
                </div>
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
