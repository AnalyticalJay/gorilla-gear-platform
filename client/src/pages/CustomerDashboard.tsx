import { useState, useEffect } from 'react';
import { useAuth } from '@/_core/hooks/useAuth';
import { trpc } from '@/lib/trpc';
import { useLocation } from 'wouter';
import { Menu, X, BarChart3, ShoppingCart, FileText, User, LogOut } from 'lucide-react';

export default function CustomerDashboard() {
  const { isAuthenticated, user, logout } = useAuth();
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(typeof window !== 'undefined' ? window.innerWidth < 768 : false);
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1024);

  // Redirect if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      setLocation('/');
    }
  }, [isAuthenticated, setLocation]);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth < 768) {
        setSidebarOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const menuItems = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'quotes', label: 'My Quotes', icon: FileText },
    { id: 'orders', label: 'My Orders', icon: ShoppingCart },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  const stats = [
    { label: 'Active Quotes', value: '12', change: '+3' },
    { label: 'Total Orders', value: '28', change: '+5' },
    { label: 'Total Spent', value: 'R45,230', change: '+15%' },
    { label: 'Pending Approvals', value: '3', change: '-1' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewSection stats={stats} />;
      case 'quotes':
        return <QuotesSection />;
      case 'orders':
        return <OrdersSection />;
      case 'profile':
        return <ProfileSection user={user} />;
      default:
        return <OverviewSection stats={stats} />;
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#FFFFFF' }}>
      {/* Sidebar */}
      <div style={{
        width: sidebarOpen ? (isMobile ? '100%' : '280px') : '0',
        background: '#000000',
        color: '#FFFFFF',
        padding: sidebarOpen ? '24px' : '0',
        transition: 'all 0.3s ease',
        position: isMobile && sidebarOpen ? 'fixed' : 'relative',
        height: '100vh',
        overflowY: 'auto',
        zIndex: 40,
        display: 'flex',
        flexDirection: 'column'
      }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
          <h2 style={{ fontSize: '16px', fontWeight: '700', margin: 0, letterSpacing: '0.5px' }}>
            CUSTOMER PANEL
          </h2>
          {isMobile && (
            <button
              onClick={() => setSidebarOpen(false)}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: '#FFFFFF'
              }}
            >
              <X size={24} />
            </button>
          )}
        </div>

        {/* Menu Items */}
        <div style={{ flex: 1 }}>
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  if (isMobile) setSidebarOpen(false);
                }}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  marginBottom: '8px',
                  background: activeTab === item.id ? '#FFFFFF' : 'transparent',
                  color: activeTab === item.id ? '#000000' : '#FFFFFF',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '13px',
                  fontWeight: '600',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  transition: 'all 0.2s ease'
                }}
              >
                <Icon size={18} />
                {sidebarOpen && item.label}
              </button>
            );
          })}
        </div>

        {/* Logout Button */}
        <button
          onClick={() => {
            logout();
            setLocation('/');
          }}
          style={{
            width: '100%',
            padding: '12px 16px',
            background: '#FF4444',
            color: '#FFFFFF',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '13px',
            fontWeight: '600',
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}
        >
          <LogOut size={18} />
          {sidebarOpen && 'Logout'}
        </button>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Top Bar */}
        <div style={{
          background: '#FFFFFF',
          borderBottom: '1px solid #E0E0E0',
          padding: '16px 24px',
          display: 'flex',
          alignItems: 'center',
          gap: '16px'
        }}>
          {isMobile && (
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '8px'
              }}
            >
              <Menu size={24} color="#000000" />
            </button>
          )}
          <h1 style={{ fontSize: '20px', fontWeight: '700', color: '#000000', margin: 0, flex: 1 }}>
            {menuItems.find(m => m.id === activeTab)?.label || 'Dashboard'}
          </h1>
          <span style={{ fontSize: '13px', color: '#999999' }}>
            {user?.email}
          </span>
        </div>

        {/* Content Area */}
        <div style={{ flex: 1, overflow: 'auto', padding: isMobile ? '16px' : '32px 24px' }}>
          {renderContent()}
        </div>
      </div>

      {/* Mobile Overlay */}
      {isMobile && sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.5)',
            zIndex: 30
          }}
        />
      )}
    </div>
  );
}

// Overview Section
function OverviewSection({ stats }: any) {
  return (
    <div>
      <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '24px', color: '#000000' }}>
        Dashboard Overview
      </h2>

      {/* Stats Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '16px',
        marginBottom: '32px'
      }}>
        {stats.map((stat: any, idx: number) => (
          <div key={idx} style={{
            background: '#FFFFFF',
            border: '1px solid #E0E0E0',
            borderRadius: '8px',
            padding: '20px'
          }}>
            <p style={{ fontSize: '12px', color: '#999999', margin: '0 0 8px 0' }}>
              {stat.label}
            </p>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
              <p style={{ fontSize: '28px', fontWeight: '700', color: '#000000', margin: 0 }}>
                {stat.value}
              </p>
              <span style={{ fontSize: '12px', color: '#28A745', fontWeight: '600' }}>
                {stat.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div style={{
        background: '#FFFFFF',
        border: '1px solid #E0E0E0',
        borderRadius: '8px',
        padding: '20px'
      }}>
        <h3 style={{ fontSize: '16px', fontWeight: '700', color: '#000000', marginBottom: '16px' }}>
          Recent Activity
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {[
            { title: 'Quote Approved', desc: 'Quote #1234 has been approved', time: '2 hours ago' },
            { title: 'Order Shipped', desc: 'Order #5678 is on the way', time: '1 day ago' },
            { title: 'Quote Submitted', desc: 'You submitted a new quote', time: '3 days ago' },
          ].map((activity, idx) => (
            <div key={idx} style={{
              padding: '12px',
              background: '#F5F5F5',
              borderRadius: '6px',
              borderLeft: '3px solid #000000'
            }}>
              <p style={{ fontSize: '13px', fontWeight: '600', color: '#000000', margin: '0 0 4px 0' }}>
                {activity.title}
              </p>
              <p style={{ fontSize: '12px', color: '#666666', margin: '0 0 4px 0' }}>
                {activity.desc}
              </p>
              <p style={{ fontSize: '11px', color: '#999999', margin: 0 }}>
                {activity.time}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Quotes Section
function QuotesSection() {
  const { data: quotes, isLoading } = trpc.quote.getMyQuotes.useQuery();

  return (
    <div>
      <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '24px', color: '#000000' }}>
        My Quotes
      </h2>

      {isLoading ? (
        <div style={{ padding: '40px', textAlign: 'center', color: '#999999' }}>
          Loading quotes...
        </div>
      ) : !quotes || quotes.length === 0 ? (
        <div style={{
          padding: '40px',
          textAlign: 'center',
          background: '#F5F5F5',
          borderRadius: '8px',
          border: '1px solid #E0E0E0'
        }}>
          <p style={{ fontSize: '16px', color: '#999999', margin: 0 }}>
            No quotes yet. Start by creating a new quote.
          </p>
        </div>
      ) : (
        <div style={{
          background: '#FFFFFF',
          border: '1px solid #E0E0E0',
          borderRadius: '8px',
          overflow: 'hidden'
        }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#F5F5F5', borderBottom: '1px solid #E0E0E0' }}>
                <th style={{ padding: '12px', textAlign: 'left', fontWeight: '700', fontSize: '13px', color: '#000000' }}>Quote ID</th>
                <th style={{ padding: '12px', textAlign: 'left', fontWeight: '700', fontSize: '13px', color: '#000000' }}>Items</th>
                <th style={{ padding: '12px', textAlign: 'left', fontWeight: '700', fontSize: '13px', color: '#000000' }}>Total (R)</th>
                <th style={{ padding: '12px', textAlign: 'left', fontWeight: '700', fontSize: '13px', color: '#000000' }}>Status</th>
                <th style={{ padding: '12px', textAlign: 'left', fontWeight: '700', fontSize: '13px', color: '#000000' }}>Date</th>
              </tr>
            </thead>
            <tbody>
              {quotes.map((quote: any, idx: number) => (
                <tr key={idx} style={{ borderBottom: '1px solid #E0E0E0' }}>
                  <td style={{ padding: '12px', fontSize: '13px', color: '#000000' }}>#{quote.id}</td>
                  <td style={{ padding: '12px', fontSize: '13px', color: '#000000' }}>{quote.items?.length || 0}</td>
                  <td style={{ padding: '12px', fontSize: '13px', color: '#000000' }}>R{quote.totalAmount?.toFixed(2) || '0.00'}</td>
                  <td style={{ padding: '12px', fontSize: '13px' }}>
                    <span style={{
                      padding: '4px 8px',
                      borderRadius: '4px',
                      fontSize: '12px',
                      fontWeight: '600',
                      background: quote.status === 'pending' ? '#FFF3CD' : quote.status === 'approved' ? '#D4EDDA' : '#F8D7DA',
                      color: quote.status === 'pending' ? '#856404' : quote.status === 'approved' ? '#155724' : '#721C24'
                    }}>
                      {quote.status?.toUpperCase() || 'PENDING'}
                    </span>
                  </td>
                  <td style={{ padding: '12px', fontSize: '13px', color: '#999999' }}>
                    {new Date(quote.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

// Orders Section
function OrdersSection() {
  const { data: orders, isLoading } = trpc.order.getMyOrders.useQuery();

  return (
    <div>
      <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '24px', color: '#000000' }}>
        My Orders
      </h2>

      {isLoading ? (
        <div style={{ padding: '40px', textAlign: 'center', color: '#999999' }}>
          Loading orders...
        </div>
      ) : !orders || orders.length === 0 ? (
        <div style={{
          padding: '40px',
          textAlign: 'center',
          background: '#F5F5F5',
          borderRadius: '8px',
          border: '1px solid #E0E0E0'
        }}>
          <p style={{ fontSize: '16px', color: '#999999', margin: 0 }}>
            No orders yet.
          </p>
        </div>
      ) : (
        <div style={{
          background: '#FFFFFF',
          border: '1px solid #E0E0E0',
          borderRadius: '8px',
          overflow: 'hidden'
        }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#F5F5F5', borderBottom: '1px solid #E0E0E0' }}>
                <th style={{ padding: '12px', textAlign: 'left', fontWeight: '700', fontSize: '13px', color: '#000000' }}>Order ID</th>
                <th style={{ padding: '12px', textAlign: 'left', fontWeight: '700', fontSize: '13px', color: '#000000' }}>Amount (R)</th>
                <th style={{ padding: '12px', textAlign: 'left', fontWeight: '700', fontSize: '13px', color: '#000000' }}>Status</th>
                <th style={{ padding: '12px', textAlign: 'left', fontWeight: '700', fontSize: '13px', color: '#000000' }}>Date</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order: any, idx: number) => (
                <tr key={idx} style={{ borderBottom: '1px solid #E0E0E0' }}>
                  <td style={{ padding: '12px', fontSize: '13px', color: '#000000' }}>#{order.id}</td>
                  <td style={{ padding: '12px', fontSize: '13px', color: '#000000' }}>R{order.totalAmount?.toFixed(2) || '0.00'}</td>
                  <td style={{ padding: '12px', fontSize: '13px' }}>
                    <span style={{
                      padding: '4px 8px',
                      borderRadius: '4px',
                      fontSize: '12px',
                      fontWeight: '600',
                      background: '#D4EDDA',
                      color: '#155724'
                    }}>
                      {order.status?.toUpperCase() || 'PENDING'}
                    </span>
                  </td>
                  <td style={{ padding: '12px', fontSize: '13px', color: '#999999' }}>
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

// Profile Section
function ProfileSection({ user }: any) {
  return (
    <div>
      <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '24px', color: '#000000' }}>
        My Profile
      </h2>

      <div style={{
        background: '#FFFFFF',
        border: '1px solid #E0E0E0',
        borderRadius: '8px',
        padding: '24px',
        maxWidth: '600px'
      }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div>
            <p style={{ fontSize: '12px', color: '#999999', margin: '0 0 4px 0' }}>Name</p>
            <p style={{ fontSize: '14px', color: '#000000', margin: 0, fontWeight: '600' }}>
              {user?.name || 'N/A'}
            </p>
          </div>
          <div>
            <p style={{ fontSize: '12px', color: '#999999', margin: '0 0 4px 0' }}>Email</p>
            <p style={{ fontSize: '14px', color: '#000000', margin: 0, fontWeight: '600' }}>
              {user?.email || 'N/A'}
            </p>
          </div>
          <div>
            <p style={{ fontSize: '12px', color: '#999999', margin: '0 0 4px 0' }}>Role</p>
            <p style={{ fontSize: '14px', color: '#000000', margin: 0, fontWeight: '600' }}>
              {user?.role?.toUpperCase() || 'N/A'}
            </p>
          </div>
          <div>
            <p style={{ fontSize: '12px', color: '#999999', margin: '0 0 4px 0' }}>Status</p>
            <p style={{ fontSize: '14px', color: '#000000', margin: 0, fontWeight: '600' }}>
              Active
            </p>
          </div>
        </div>

        <div style={{ marginTop: '24px', paddingTop: '24px', borderTop: '1px solid #E0E0E0' }}>
          <button style={{
            padding: '10px 16px',
            background: '#000000',
            color: '#FFFFFF',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '13px',
            fontWeight: '600'
          }}>
            Edit Profile
          </button>
        </div>
      </div>
    </div>
  );
}
