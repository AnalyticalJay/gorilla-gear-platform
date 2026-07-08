import { useState } from 'react';
import { useLocation } from 'wouter';
import { ArrowLeft, Copy, Check, Upload, X } from 'lucide-react';
import { trpc } from '@/lib/trpc';

export default function PaymentDetails() {
  const [, setLocation] = useLocation();
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [referenceNumber, setReferenceNumber] = useState('');
  const [paymentDate, setPaymentDate] = useState('');
  const [amount, setAmount] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [proofFile, setProofFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);

  const confirmPaymentMutation = trpc.payment.confirmPayment.useMutation();

  const bankingDetails = {
    bankName: 'First National Bank',
    accountHolder: 'Gorilla Gear Nutrition (Pty) Ltd',
    accountNumber: '1234567890',
    branchCode: '250155',
    accountType: 'Business Cheque Account',
    reference: 'Quote #12345'
  };

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const maxSize = 10 * 1024 * 1024; // 10MB
      if (file.size > maxSize) {
        alert('File size must be less than 10MB');
        return;
      }
      const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/gif'];
      if (!allowedTypes.includes(file.type)) {
        alert('Please upload a PDF or image file (JPEG, PNG, GIF)');
        return;
      }
      setProofFile(file);
    }
  };

  const handleRemoveFile = () => {
    setProofFile(null);
    setUploadProgress(0);
  };

  const handleSubmitPayment = async () => {
    if (!referenceNumber || !paymentDate || !amount) {
      alert('Please fill in all payment details');
      return;
    }
    if (!proofFile) {
      alert('Please upload proof of payment');
      return;
    }

    setSubmitting(true);
    try {
      const reader = new FileReader();
      reader.onload = () => {
        const base64Data = reader.result as string;
        confirmPaymentMutation.mutate(
          { 
            orderId: 1,
            proofFileBase64: base64Data,
            proofFileName: proofFile.name
          },
          {
            onSuccess: () => {
              alert('Payment confirmed! Your order will be processed shortly.');
              setLocation('/customer-dashboard');
            },
            onError: (error) => {
              alert(`Error confirming payment: ${error.message}`);
            }
          }
        );
      };
      reader.readAsDataURL(proofFile);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: '#FFFFFF',
      padding: '40px 20px'
    }}>
      <div style={{
        maxWidth: '900px',
        margin: '0 auto'
      }}>
        {/* Header */}
        <button
          onClick={() => setLocation('/customer-dashboard')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: 'none',
            border: 'none',
            color: '#000000',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: '600',
            marginBottom: '24px',
            padding: 0
          }}
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </button>

        <h1 style={{
          fontSize: '32px',
          fontWeight: '700',
          marginBottom: '8px',
          color: '#000000'
        }}>
          Payment Details
        </h1>
        <p style={{
          fontSize: '14px',
          color: '#666666',
          marginBottom: '32px'
        }}>
          Please transfer the quoted amount to the banking details below. Your order will be processed once payment is confirmed.
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '32px',
          marginBottom: '40px'
        }}>
          {/* Banking Details */}
          <div style={{
            background: '#F5F5F5',
            padding: '24px',
            borderRadius: '8px',
            border: '1px solid #E0E0E0'
          }}>
            <h2 style={{
              fontSize: '18px',
              fontWeight: '700',
              marginBottom: '20px',
              color: '#000000'
            }}>
              Banking Details
            </h2>

            <div style={{ marginBottom: '16px' }}>
              <label style={{
                display: 'block',
                fontSize: '12px',
                fontWeight: '700',
                color: '#666666',
                marginBottom: '6px',
                textTransform: 'uppercase',
                letterSpacing: '0.5px'
              }}>
                Bank Name
              </label>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                background: '#FFFFFF',
                padding: '12px',
                borderRadius: '4px',
                border: '1px solid #E0E0E0'
              }}>
                <span style={{ fontSize: '14px', color: '#000000' }}>
                  {bankingDetails.bankName}
                </span>
                <button
                  onClick={() => handleCopy(bankingDetails.bankName, 'bank')}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: copiedField === 'bank' ? '#2E7D32' : '#999999'
                  }}
                >
                  {copiedField === 'bank' ? <Check size={16} /> : <Copy size={16} />}
                </button>
              </div>
            </div>

            <div style={{ marginBottom: '16px' }}>
              <label style={{
                display: 'block',
                fontSize: '12px',
                fontWeight: '700',
                color: '#666666',
                marginBottom: '6px',
                textTransform: 'uppercase',
                letterSpacing: '0.5px'
              }}>
                Account Holder
              </label>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                background: '#FFFFFF',
                padding: '12px',
                borderRadius: '4px',
                border: '1px solid #E0E0E0'
              }}>
                <span style={{ fontSize: '14px', color: '#000000' }}>
                  {bankingDetails.accountHolder}
                </span>
                <button
                  onClick={() => handleCopy(bankingDetails.accountHolder, 'holder')}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: copiedField === 'holder' ? '#2E7D32' : '#999999'
                  }}
                >
                  {copiedField === 'holder' ? <Check size={16} /> : <Copy size={16} />}
                </button>
              </div>
            </div>

            <div style={{ marginBottom: '16px' }}>
              <label style={{
                display: 'block',
                fontSize: '12px',
                fontWeight: '700',
                color: '#666666',
                marginBottom: '6px',
                textTransform: 'uppercase',
                letterSpacing: '0.5px'
              }}>
                Account Number
              </label>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                background: '#FFFFFF',
                padding: '12px',
                borderRadius: '4px',
                border: '1px solid #E0E0E0'
              }}>
                <span style={{ fontSize: '14px', color: '#000000', fontFamily: 'monospace' }}>
                  {bankingDetails.accountNumber}
                </span>
                <button
                  onClick={() => handleCopy(bankingDetails.accountNumber, 'account')}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: copiedField === 'account' ? '#2E7D32' : '#999999'
                  }}
                >
                  {copiedField === 'account' ? <Check size={16} /> : <Copy size={16} />}
                </button>
              </div>
            </div>

            <div style={{ marginBottom: '16px' }}>
              <label style={{
                display: 'block',
                fontSize: '12px',
                fontWeight: '700',
                color: '#666666',
                marginBottom: '6px',
                textTransform: 'uppercase',
                letterSpacing: '0.5px'
              }}>
                Branch Code
              </label>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                background: '#FFFFFF',
                padding: '12px',
                borderRadius: '4px',
                border: '1px solid #E0E0E0'
              }}>
                <span style={{ fontSize: '14px', color: '#000000', fontFamily: 'monospace' }}>
                  {bankingDetails.branchCode}
                </span>
                <button
                  onClick={() => handleCopy(bankingDetails.branchCode, 'branch')}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: copiedField === 'branch' ? '#2E7D32' : '#999999'
                  }}
                >
                  {copiedField === 'branch' ? <Check size={16} /> : <Copy size={16} />}
                </button>
              </div>
            </div>

            <div style={{ marginBottom: '16px' }}>
              <label style={{
                display: 'block',
                fontSize: '12px',
                fontWeight: '700',
                color: '#666666',
                marginBottom: '6px',
                textTransform: 'uppercase',
                letterSpacing: '0.5px'
              }}>
                Account Type
              </label>
              <div style={{
                background: '#FFFFFF',
                padding: '12px',
                borderRadius: '4px',
                border: '1px solid #E0E0E0',
                fontSize: '14px',
                color: '#000000'
              }}>
                {bankingDetails.accountType}
              </div>
            </div>

            <div>
              <label style={{
                display: 'block',
                fontSize: '12px',
                fontWeight: '700',
                color: '#666666',
                marginBottom: '6px',
                textTransform: 'uppercase',
                letterSpacing: '0.5px'
              }}>
                Reference
              </label>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                background: '#FFFFFF',
                padding: '12px',
                borderRadius: '4px',
                border: '1px solid #E0E0E0'
              }}>
                <span style={{ fontSize: '14px', color: '#000000' }}>
                  {bankingDetails.reference}
                </span>
                <button
                  onClick={() => handleCopy(bankingDetails.reference, 'reference')}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: copiedField === 'reference' ? '#2E7D32' : '#999999'
                  }}
                >
                  {copiedField === 'reference' ? <Check size={16} /> : <Copy size={16} />}
                </button>
              </div>
            </div>
          </div>

          {/* Payment Confirmation Form */}
          <div style={{
            background: '#F5F5F5',
            padding: '24px',
            borderRadius: '8px',
            border: '1px solid #E0E0E0'
          }}>
            <h2 style={{
              fontSize: '18px',
              fontWeight: '700',
              marginBottom: '20px',
              color: '#000000'
            }}>
              Confirm Payment
            </h2>

            <div style={{ marginBottom: '16px' }}>
              <label style={{
                display: 'block',
                fontSize: '12px',
                fontWeight: '700',
                color: '#000000',
                marginBottom: '6px'
              }}>
                Reference Number
              </label>
              <input
                type="text"
                value={referenceNumber}
                onChange={(e) => setReferenceNumber(e.target.value)}
                placeholder="e.g., Quote #12345"
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '1px solid #DDD',
                  borderRadius: '4px',
                  fontSize: '14px',
                  boxSizing: 'border-box'
                }}
              />
            </div>

            <div style={{ marginBottom: '16px' }}>
              <label style={{
                display: 'block',
                fontSize: '12px',
                fontWeight: '700',
                color: '#000000',
                marginBottom: '6px'
              }}>
                Payment Date
              </label>
              <input
                type="date"
                value={paymentDate}
                onChange={(e) => setPaymentDate(e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '1px solid #DDD',
                  borderRadius: '4px',
                  fontSize: '14px',
                  boxSizing: 'border-box'
                }}
              />
            </div>

            <div style={{ marginBottom: '24px' }}>
              <label style={{
                display: 'block',
                fontSize: '12px',
                fontWeight: '700',
                color: '#000000',
                marginBottom: '6px'
              }}>
                Amount Transferred (R)
              </label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                step="0.01"
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '1px solid #DDD',
                  borderRadius: '4px',
                  fontSize: '14px',
                  boxSizing: 'border-box'
                }}
              />
            </div>

            <div style={{
              background: '#E8F5E9',
              padding: '12px',
              borderRadius: '4px',
              marginBottom: '24px',
              fontSize: '12px',
              color: '#2E7D32',
              lineHeight: '1.5'
            }}>
              ✓ Please ensure the reference number matches your quote number for automatic processing.
            </div>

            <div style={{ marginBottom: '24px' }}>
              <label style={{
                display: 'block',
                fontSize: '12px',
                fontWeight: '700',
                color: '#000000',
                marginBottom: '12px'
              }}>
                Upload Proof of Payment
              </label>
              {!proofFile ? (
                <label style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  padding: '32px',
                  border: '2px dashed #DDD',
                  borderRadius: '8px',
                  background: '#FAFAFA',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}>
                  <Upload size={32} style={{ color: '#999' }} />
                  <span style={{
                    fontSize: '13px',
                    fontWeight: '600',
                    color: '#000000',
                    textAlign: 'center'
                  }}>
                    Click to upload or drag and drop
                  </span>
                  <span style={{
                    fontSize: '11px',
                    color: '#999999'
                  }}>
                    PDF or image (JPEG, PNG, GIF) up to 10MB
                  </span>
                  <input
                    type="file"
                    accept=".pdf,image/jpeg,image/png,image/gif"
                    onChange={handleFileChange}
                    style={{ display: 'none' }}
                  />
                </label>
              ) : (
                <div style={{
                  padding: '16px',
                  border: '1px solid #E0E0E0',
                  borderRadius: '8px',
                  background: '#F5F5F5',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px'
                  }}>
                    <div style={{
                      width: '40px',
                      height: '40px',
                      background: '#E8F5E9',
                      borderRadius: '4px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <Check size={20} style={{ color: '#2E7D32' }} />
                    </div>
                    <div>
                      <p style={{
                        margin: 0,
                        fontSize: '13px',
                        fontWeight: '600',
                        color: '#000000'
                      }}>
                        {proofFile.name}
                      </p>
                      <p style={{
                        margin: '4px 0 0 0',
                        fontSize: '11px',
                        color: '#999999'
                      }}>
                        {(proofFile.size / 1024).toFixed(2)} KB
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={handleRemoveFile}
                    style={{
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      color: '#C62828',
                      padding: '8px'
                    }}
                  >
                    <X size={20} />
                  </button>
                </div>
              )}
            </div>

            <button
              onClick={handleSubmitPayment}
              disabled={submitting || !referenceNumber || !paymentDate || !amount || !proofFile}
              style={{
                width: '100%',
                padding: '14px',
                background: submitting || !referenceNumber || !paymentDate || !amount || !proofFile ? '#CCC' : '#000000',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '4px',
                fontSize: '14px',
                fontWeight: '700',
                cursor: submitting || !referenceNumber || !paymentDate || !amount || !proofFile ? 'not-allowed' : 'pointer'
              }}
            >
              {submitting ? 'Confirming...' : 'Confirm Payment'}
            </button>
          </div>
        </div>

        {/* Important Notes */}
        <div style={{
          background: '#FFF3E0',
          padding: '20px',
          borderRadius: '8px',
          border: '1px solid #FFE0B2'
        }}>
          <h3 style={{
            fontSize: '14px',
            fontWeight: '700',
            color: '#E65100',
            marginBottom: '12px'
          }}>
            Important Notes
          </h3>
          <ul style={{
            fontSize: '13px',
            color: '#E65100',
            lineHeight: '1.6',
            margin: 0,
            paddingLeft: '20px'
          }}>
            <li>Payment must be received within 7 days of quote approval</li>
            <li>Use the reference number as the payment description for automatic processing</li>
            <li>Once payment is confirmed, your order will be packed and shipped</li>
            <li>You will receive a tracking number via email</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
