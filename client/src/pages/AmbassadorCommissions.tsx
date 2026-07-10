import React, { useState } from 'react';
import { trpc } from '../lib/trpc';
import { useAuth } from '../_core/hooks/useAuth';
import { Copy, TrendingUp, DollarSign, Users } from 'lucide-react';

export function AmbassadorCommissions() {
  const { user } = useAuth();
  const [copied, setCopied] = useState(false);

  // Fetch ambassador data
  const ambassadorQuery = trpc.ambassador.getProfile.useQuery(undefined, {
    enabled: !!user,
  });

  // Fetch commission history
  const commissionsQuery = trpc.ambassador.getCommissions.useQuery(undefined, {
    enabled: !!user,
  });

  const ambassador = ambassadorQuery.data;
  const commissions = commissionsQuery.data || [];

  const handleCopyLink = () => {
    if (ambassador?.referralCode) {
      const referralUrl = `${window.location.origin}/?ref=${ambassador.referralCode}`;
      navigator.clipboard.writeText(referralUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const totalEarned = commissions.reduce((sum: number, c: any) => sum + Number(c.amount), 0);
  const totalPending = commissions
    .filter((c: any) => c.status === 'pending')
    .reduce((sum: number, c: any) => sum + Number(c.amount), 0);
  const totalPaid = commissions
    .filter((c: any) => c.status === 'paid')
    .reduce((sum: number, c: any) => sum + Number(c.amount), 0);

  if (!user) {
    return (
      <div style={{ padding: '40px 20px', textAlign: 'center' }}>
        <p>Please log in to view your commission dashboard.</p>
      </div>
    );
  }

  if (ambassadorQuery.isLoading) {
    return <div style={{ padding: '40px 20px', textAlign: 'center' }}>Loading...</div>;
  }

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px' }}>
      <h1 style={{ fontSize: '28px', fontWeight: '700', marginBottom: '32px' }}>
        Ambassador Commission Dashboard
      </h1>

      {/* Stats Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '20px',
        marginBottom: '32px'
      }}>
        <div style={{
          padding: '20px',
          background: '#F5F5F5',
          borderRadius: '8px',
          border: '1px solid #E0E0E0'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <DollarSign size={24} style={{ color: '#4CAF50' }} />
            <span style={{ fontSize: '12px', color: '#666', fontWeight: '600' }}>TOTAL EARNED</span>
          </div>
          <div style={{ fontSize: '28px', fontWeight: '700', color: '#2196F3' }}>
            R {totalEarned.toFixed(2)}
          </div>
        </div>

        <div style={{
          padding: '20px',
          background: '#F5F5F5',
          borderRadius: '8px',
          border: '1px solid #E0E0E0'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <TrendingUp size={24} style={{ color: '#FF9800' }} />
            <span style={{ fontSize: '12px', color: '#666', fontWeight: '600' }}>PENDING</span>
          </div>
          <div style={{ fontSize: '28px', fontWeight: '700', color: '#FF9800' }}>
            R {totalPending.toFixed(2)}
          </div>
        </div>

        <div style={{
          padding: '20px',
          background: '#F5F5F5',
          borderRadius: '8px',
          border: '1px solid #E0E0E0'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <Users size={24} style={{ color: '#9C27B0' }} />
            <span style={{ fontSize: '12px', color: '#666', fontWeight: '600' }}>PAID OUT</span>
          </div>
          <div style={{ fontSize: '28px', fontWeight: '700', color: '#4CAF50' }}>
            R {totalPaid.toFixed(2)}
          </div>
        </div>
      </div>

      {/* Referral Link Section */}
      {ambassador?.referralCode && (
        <div style={{
          padding: '20px',
          background: '#E3F2FD',
          borderRadius: '8px',
          border: '1px solid #2196F3',
          marginBottom: '32px'
        }}>
          <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '12px' }}>
            Your Referral Link
          </h3>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <input
              type="text"
              value={`${window.location.origin}/?ref=${ambassador.referralCode}`}
              readOnly
              style={{
                flex: 1,
                padding: '10px 12px',
                border: '1px solid #2196F3',
                borderRadius: '4px',
                fontSize: '13px',
                fontFamily: 'monospace',
                background: '#FFF'
              }}
            />
            <button
              onClick={handleCopyLink}
              style={{
                padding: '10px 16px',
                background: '#2196F3',
                color: '#FFF',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '13px',
                fontWeight: '600'
              }}
            >
              <Copy size={16} />
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
        </div>
      )}

      {/* Commission History */}
      <div>
        <h2 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '16px' }}>
          Commission History
        </h2>

        {commissions.length === 0 ? (
          <div style={{
            padding: '40px',
            background: '#F5F5F5',
            borderRadius: '8px',
            textAlign: 'center',
            border: '1px solid #E0E0E0'
          }}>
            <p style={{ color: '#666' }}>No commissions yet. Start referring customers to earn!</p>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{
              width: '100%',
              borderCollapse: 'collapse',
              fontSize: '13px'
            }}>
              <thead>
                <tr style={{ background: '#F5F5F5', borderBottom: '2px solid #E0E0E0' }}>
                  <th style={{ padding: '12px', textAlign: 'left', fontWeight: '700' }}>Date</th>
                  <th style={{ padding: '12px', textAlign: 'left', fontWeight: '700' }}>Order ID</th>
                  <th style={{ padding: '12px', textAlign: 'left', fontWeight: '700' }}>Customer</th>
                  <th style={{ padding: '12px', textAlign: 'right', fontWeight: '700' }}>Amount</th>
                  <th style={{ padding: '12px', textAlign: 'center', fontWeight: '700' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {commissions.map((commission: any, idx: number) => (
                  <tr
                    key={idx}
                    style={{
                      borderBottom: '1px solid #E0E0E0',
                      background: idx % 2 === 0 ? '#FFF' : '#F9F9F9'
                    }}
                  >
                    <td style={{ padding: '12px' }}>
                      {new Date(commission.createdAt).toLocaleDateString()}
                    </td>
                    <td style={{ padding: '12px', fontWeight: '600' }}>
                      #{commission.orderId}
                    </td>
                    <td style={{ padding: '12px' }}>
                      {commission.customerName || 'N/A'}
                    </td>
                    <td style={{ padding: '12px', textAlign: 'right', fontWeight: '700', color: '#2196F3' }}>
                      R {Number(commission.amount).toFixed(2)}
                    </td>
                    <td style={{ padding: '12px', textAlign: 'center' }}>
                      <span style={{
                        display: 'inline-block',
                        padding: '4px 8px',
                        borderRadius: '4px',
                        fontSize: '11px',
                        fontWeight: '600',
                        background: commission.status === 'paid' ? '#C8E6C9' : '#FFF9C4',
                        color: commission.status === 'paid' ? '#2E7D32' : '#F57F17'
                      }}>
                        {commission.status === 'paid' ? 'Paid' : 'Pending'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
