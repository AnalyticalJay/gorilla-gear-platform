import { useState } from 'react';
import { trpc } from '@/lib/trpc';
import { Download, Check, X, Eye } from 'lucide-react';

export default function PaymentProofVerification() {
  const [activeTab, setActiveTab] = useState<'pending' | 'verified'>('pending');
  const [selectedProof, setSelectedProof] = useState<any>(null);
  const [verifying, setVerifying] = useState(false);

  const pendingProofsQuery = trpc.payment.getPendingProofs.useQuery();
  const verifiedProofsQuery = trpc.payment.getVerifiedProofs.useQuery();
  const verifyProofMutation = trpc.payment.verifyProof.useMutation();

  const proofs = activeTab === 'pending' ? pendingProofsQuery.data : verifiedProofsQuery.data;
  const isLoading = activeTab === 'pending' ? pendingProofsQuery.isLoading : verifiedProofsQuery.isLoading;

  const handleVerify = (orderId: number) => {
    setVerifying(true);
    verifyProofMutation.mutate(
      { orderId },
      {
        onSuccess: () => {
          pendingProofsQuery.refetch();
          verifiedProofsQuery.refetch();
          setSelectedProof(null);
          alert('Payment proof verified successfully');
        },
        onError: (error) => {
          alert(`Error verifying proof: ${error.message}`);
        },
        onSettled: () => {
          setVerifying(false);
        }
      }
    );
  };

  const handleDownload = (proofUrl: string, fileName: string) => {
    const link = document.createElement('a');
    link.href = proofUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div style={{ padding: '24px' }}>
      <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '24px' }}>
        Payment Proof Verification
      </h2>

      {/* Tab Navigation */}
      <div style={{ display: 'flex', gap: '16px', marginBottom: '24px', borderBottom: '1px solid #E0E0E0' }}>
        <button
          onClick={() => setActiveTab('pending')}
          style={{
            padding: '12px 16px',
            background: 'none',
            border: 'none',
            borderBottom: activeTab === 'pending' ? '2px solid #000' : 'none',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: activeTab === 'pending' ? '700' : '500',
            color: activeTab === 'pending' ? '#000' : '#999'
          }}
        >
          Pending Verification
        </button>
        <button
          onClick={() => setActiveTab('verified')}
          style={{
            padding: '12px 16px',
            background: 'none',
            border: 'none',
            borderBottom: activeTab === 'verified' ? '2px solid #000' : 'none',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: activeTab === 'verified' ? '700' : '500',
            color: activeTab === 'verified' ? '#000' : '#999'
          }}
        >
          Verified
        </button>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div style={{ textAlign: 'center', padding: '40px', color: '#999' }}>
          Loading payment proofs...
        </div>
      )}

      {/* Empty State */}
      {!isLoading && (!proofs || proofs.length === 0) && (
        <div style={{ textAlign: 'center', padding: '40px', color: '#999' }}>
          No {activeTab === 'pending' ? 'pending' : 'verified'} payment proofs
        </div>
      )}

      {/* Proofs Table */}
      {!isLoading && proofs && proofs.length > 0 && (
        <div style={{ overflowX: 'auto' }}>
          <table style={{
            width: '100%',
            borderCollapse: 'collapse',
            fontSize: '13px'
          }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #E0E0E0', background: '#FAFAFA' }}>
                <th style={{ padding: '12px', textAlign: 'left', fontWeight: '700' }}>Order ID</th>
                <th style={{ padding: '12px', textAlign: 'left', fontWeight: '700' }}>Customer</th>
                <th style={{ padding: '12px', textAlign: 'left', fontWeight: '700' }}>Amount</th>
                <th style={{ padding: '12px', textAlign: 'left', fontWeight: '700' }}>File</th>
                <th style={{ padding: '12px', textAlign: 'left', fontWeight: '700' }}>Submitted</th>
                <th style={{ padding: '12px', textAlign: 'center', fontWeight: '700' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {proofs.map((item: any, idx: number) => (
                <tr key={idx} style={{ borderBottom: '1px solid #E0E0E0' }}>
                  <td style={{ padding: '12px' }}>#{item.payment?.orderId}</td>
                  <td style={{ padding: '12px' }}>{item.customer?.name || 'N/A'}</td>
                  <td style={{ padding: '12px' }}>R {item.payment?.amount}</td>
                  <td style={{ padding: '12px' }}>
                    <span style={{
                      display: 'inline-block',
                      padding: '4px 8px',
                      background: '#F0F0F0',
                      borderRadius: '4px',
                      fontSize: '12px'
                    }}>
                      {item.payment?.proofFileName || 'N/A'}
                    </span>
                  </td>
                  <td style={{ padding: '12px' }}>
                    {item.payment?.createdAt ? new Date(item.payment.createdAt).toLocaleDateString() : 'N/A'}
                  </td>
                  <td style={{ padding: '12px', textAlign: 'center' }}>
                    <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                      {item.payment?.proofFileUrl && (
                        <>
                          <button
                            onClick={() => setSelectedProof(item)}
                            style={{
                              background: '#E8F5E9',
                              border: 'none',
                              padding: '6px 10px',
                              borderRadius: '4px',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '4px',
                              fontSize: '12px'
                            }}
                            title="View proof"
                          >
                            <Eye size={14} />
                          </button>
                          <button
                            onClick={() => handleDownload(item.payment.proofFileUrl, item.payment.proofFileName)}
                            style={{
                              background: '#E3F2FD',
                              border: 'none',
                              padding: '6px 10px',
                              borderRadius: '4px',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '4px',
                              fontSize: '12px'
                            }}
                            title="Download proof"
                          >
                            <Download size={14} />
                          </button>
                        </>
                      )}
                      {activeTab === 'pending' && (
                        <button
                          onClick={() => handleVerify(item.payment.orderId)}
                          disabled={verifying}
                          style={{
                            background: '#C8E6C9',
                            border: 'none',
                            padding: '6px 10px',
                            borderRadius: '4px',
                            cursor: verifying ? 'not-allowed' : 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px',
                            fontSize: '12px',
                            opacity: verifying ? 0.6 : 1
                          }}
                          title="Verify payment"
                        >
                          <Check size={14} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Proof Preview Modal */}
      {selectedProof && (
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
            maxWidth: '90%',
            maxHeight: '90%',
            overflow: 'auto',
            position: 'relative',
            padding: '24px'
          }}>
            <button
              onClick={() => setSelectedProof(null)}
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
              Payment Proof - Order #{selectedProof.payment?.orderId}
            </h3>

            <div style={{ marginBottom: '16px' }}>
              <p style={{ fontSize: '12px', color: '#666', marginBottom: '8px' }}>
                <strong>File:</strong> {selectedProof.payment?.proofFileName}
              </p>
              <p style={{ fontSize: '12px', color: '#666', marginBottom: '8px' }}>
                <strong>Type:</strong> {selectedProof.payment?.proofMimeType}
              </p>
              <p style={{ fontSize: '12px', color: '#666', marginBottom: '16px' }}>
                <strong>Submitted:</strong> {selectedProof.payment?.createdAt ? new Date(selectedProof.payment.createdAt).toLocaleString() : 'N/A'}
              </p>
            </div>

            {/* Preview based on file type */}
            {selectedProof.payment?.proofMimeType?.includes('pdf') ? (
              <iframe
                src={selectedProof.payment.proofFileUrl}
                style={{
                  width: '100%',
                  height: '500px',
                  border: '1px solid #E0E0E0',
                  borderRadius: '4px'
                }}
              />
            ) : selectedProof.payment?.proofMimeType?.includes('image') ? (
              <img
                src={selectedProof.payment.proofFileUrl}
                style={{
                  maxWidth: '100%',
                  maxHeight: '500px',
                  borderRadius: '4px',
                  border: '1px solid #E0E0E0'
                }}
                alt="Payment proof"
              />
            ) : (
              <div style={{
                padding: '40px',
                textAlign: 'center',
                background: '#F5F5F5',
                borderRadius: '4px',
                color: '#999'
              }}>
                Preview not available for this file type
              </div>
            )}

            <div style={{ marginTop: '16px', display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
              <button
                onClick={() => handleDownload(selectedProof.payment.proofFileUrl, selectedProof.payment.proofFileName)}
                style={{
                  padding: '8px 16px',
                  background: '#E3F2FD',
                  border: '1px solid #90CAF9',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '13px',
                  fontWeight: '600'
                }}
              >
                Download
              </button>
              {activeTab === 'pending' && (
                <button
                  onClick={() => {
                    handleVerify(selectedProof.payment.orderId);
                    setSelectedProof(null);
                  }}
                  disabled={verifying}
                  style={{
                    padding: '8px 16px',
                    background: verifying ? '#CCC' : '#C8E6C9',
                    border: '1px solid #81C784',
                    borderRadius: '4px',
                    cursor: verifying ? 'not-allowed' : 'pointer',
                    fontSize: '13px',
                    fontWeight: '600'
                  }}
                >
                  {verifying ? 'Verifying...' : 'Verify Payment'}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
