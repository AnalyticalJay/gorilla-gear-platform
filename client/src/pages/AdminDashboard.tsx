import { useState, useEffect } from 'react';
import { useAuth } from '@/_core/hooks/useAuth';
import {
  Menu,
  X,
  BarChart3,
  Users,
  ShoppingCart,
  Package,
  TrendingUp,
  LogOut,
  Settings,
} from 'lucide-react';

export default function AdminDashboard() {
  const { isAuthenticated, user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1024);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowWidth < 768;
  const isTablet = windowWidth < 1024;

  // Close sidebar on mobile when navigating
  useEffect(() => {
    if (isMobile) {
      setSidebarOpen(false);
    }
  }, [isMobile]);

  const menuItems = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'members', label: 'Members', icon: Users },
    { id: 'orders', label: 'Orders', icon: ShoppingCart },
    { id: 'products', label: 'Products', icon: Package },
    { id: 'ambassadors', label: 'Ambassadors', icon: TrendingUp },
  ];

  const stats = [
    { label: 'Total Members', value: '1,234', change: '+12%' },
    { label: 'Total Orders', value: '5,678', change: '+8%' },
    { label: 'Revenue', value: '$45,230', change: '+15%' },
    { label: 'Active Ambassadors', value: '89', change: '+5%' },
  ];

  // Render different sections based on active tab
  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewSection stats={stats} />;
      case 'members':
        return <MembersSection />;
      case 'orders':
        return <OrdersSection />;
      case 'products':
        return <ProductsSection />;
      case 'ambassadors':
        return <AmbassadorsSection />;
      default:
        return <OverviewSection stats={stats} />;
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#FFFFFF' }}>
      {/* SIDEBAR */}
      <aside style={{
        position: isMobile ? 'fixed' : 'relative',
        left: 0,
        top: 0,
        width: isMobile ? '100%' : (sidebarOpen ? '280px' : '80px'),
        height: isMobile ? 'auto' : '100vh',
        background: '#000000',
        color: '#FFFFFF',
        zIndex: sidebarOpen && isMobile ? 40 : 'auto',
        transition: 'width 300ms ease',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '2px 0 8px rgba(0, 0, 0, 0.1)',
        maxHeight: isMobile ? 'auto' : '100vh',
        overflowY: isMobile ? 'visible' : 'auto'
      }}>
        {/* Sidebar Header */}
        <div style={{
          padding: isMobile ? '16px' : (sidebarOpen ? '24px' : '16px'),
          borderBottom: '1px solid #333333',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          minHeight: isMobile ? 'auto' : '80px'
        }}>
          {sidebarOpen && !isMobile && (
            <h1 style={{ fontSize: '16px', fontWeight: '700', margin: 0, letterSpacing: '0.5px' }}>
              ADMIN PANEL
            </h1>
          )}
          {isMobile && (
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              style={{
                background: 'none',
                border: 'none',
                color: '#FFFFFF',
                cursor: 'pointer',
                padding: '8px',
                display: 'flex',
                alignItems: 'center',
                marginLeft: 'auto'
              }}
            >
              <X size={24} />
            </button>
          )}
        </div>

        {/* Sidebar Menu */}
        <nav style={{ flex: 1, padding: isMobile ? '0' : (sidebarOpen ? '24px' : '12px'), display: 'flex', flexDirection: 'column', gap: isMobile ? '0' : '8px' }}>
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  if (isMobile) setSidebarOpen(false);
                }}
                style={{
                  background: isActive ? '#FFFFFF' : 'transparent',
                  border: 'none',
                  color: isActive ? '#000000' : '#CCCCCC',
                  padding: isMobile ? '16px 24px' : (sidebarOpen ? '12px 16px' : '12px'),
                  borderRadius: sidebarOpen ? '6px' : '0',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: sidebarOpen ? '12px' : '0',
                  fontSize: '13px',
                  fontWeight: '600',
                  letterSpacing: '0.5px',
                  transition: 'all 200ms ease',
                  justifyContent: isMobile ? 'flex-start' : (sidebarOpen ? 'flex-start' : 'center'),
                  width: '100%',
                  borderBottom: isMobile ? '1px solid #333333' : 'none'
                }}
              >
                <IconComponent size={20} style={{ flexShrink: 0 }} />
                {(sidebarOpen || isMobile) && <span>{item.label}</span>}
              </button>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        <div style={{
          padding: isMobile ? '16px 24px' : (sidebarOpen ? '24px' : '12px'),
          borderTop: '1px solid #333333',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px'
        }}>
          <button
            style={{
              background: 'transparent',
              border: 'none',
              color: '#CCCCCC',
              padding: isMobile ? '12px 0' : (sidebarOpen ? '12px 16px' : '12px'),
              borderRadius: sidebarOpen ? '6px' : '0',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: sidebarOpen ? '12px' : '0',
              fontSize: '13px',
              fontWeight: '600',
              letterSpacing: '0.5px',
              transition: 'all 200ms ease',
              justifyContent: isMobile ? 'flex-start' : (sidebarOpen ? 'flex-start' : 'center'),
              width: '100%'
            }}
          >
            <Settings size={20} style={{ flexShrink: 0 }} />
            {(sidebarOpen || isMobile) && <span>Settings</span>}
          </button>
          <button
            style={{
              background: 'transparent',
              border: 'none',
              color: '#CCCCCC',
              padding: isMobile ? '12px 0' : (sidebarOpen ? '12px 16px' : '12px'),
              borderRadius: sidebarOpen ? '6px' : '0',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: sidebarOpen ? '12px' : '0',
              fontSize: '13px',
              fontWeight: '600',
              letterSpacing: '0.5px',
              transition: 'all 200ms ease',
              justifyContent: isMobile ? 'flex-start' : (sidebarOpen ? 'flex-start' : 'center'),
              width: '100%'
            }}
          >
            <LogOut size={20} style={{ flexShrink: 0 }} />
            {(sidebarOpen || isMobile) && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        marginTop: isMobile && sidebarOpen ? '0' : '0',
        paddingTop: isMobile ? '0' : '0'
      }}>
        {/* Top Bar */}
        <div style={{
          background: '#FFFFFF',
          borderBottom: '1px solid #E0E0E0',
          padding: isMobile ? '16px' : '24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          minHeight: '80px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            {!isMobile && (
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  color: '#000000'
                }}
              >
                <Menu size={24} />
              </button>
            )}
            {isMobile && (
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  color: '#000000'
                }}
              >
                <Menu size={24} />
              </button>
            )}
            <h1 style={{ fontSize: isMobile ? '20px' : '28px', fontWeight: '700', margin: 0, color: '#000000' }}>
              {menuItems.find(item => item.id === activeTab)?.label || 'Overview'}
            </h1>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ textAlign: 'right' }}>
              <p style={{ margin: '0', fontSize: '13px', fontWeight: '600', color: '#000000', letterSpacing: '0.5px' }}>
                {user?.email || 'Admin User'}
              </p>
              <p style={{ margin: '4px 0 0 0', fontSize: '11px', color: '#999999' }}>
                Administrator
              </p>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div style={{
          flex: 1,
          padding: isMobile ? '16px' : '24px',
          overflowY: 'auto',
          background: '#FFFFFF'
        }}>
          {renderContent()}
        </div>
      </main>

      {/* Mobile Overlay */}
      {isMobile && sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.5)',
            zIndex: 30
          }}
        />
      )}
    </div>
  );
}

// Overview Section Component
function OverviewSection({ stats }: { stats: any[] }) {
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1024);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowWidth < 768;

  return (
    <div>
      <h2 style={{ fontSize: isMobile ? '20px' : '24px', fontWeight: '700', marginBottom: '24px', color: '#000000' }}>
        Dashboard Overview
      </h2>

      {/* Stats Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)',
        gap: '16px',
        marginBottom: '40px'
      }}>
        {stats.map((stat, idx) => (
          <div key={idx} style={{
            background: '#F5F5F5',
            border: '1px solid #E0E0E0',
            borderRadius: '8px',
            padding: '24px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start'
          }}>
            <div>
              <p style={{ margin: '0 0 8px 0', fontSize: '12px', color: '#999999', fontWeight: '600', letterSpacing: '0.5px', textTransform: 'uppercase' }}>
                {stat.label}
              </p>
              <p style={{ margin: '0', fontSize: isMobile ? '24px' : '32px', fontWeight: '700', color: '#000000' }}>
                {stat.value}
              </p>
            </div>
            <div style={{
              background: '#000000',
              color: '#FFFFFF',
              padding: '6px 12px',
              borderRadius: '4px',
              fontSize: '12px',
              fontWeight: '600'
            }}>
              {stat.change}
            </div>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div style={{
        background: '#F5F5F5',
        border: '1px solid #E0E0E0',
        borderRadius: '8px',
        padding: '24px'
      }}>
        <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px', color: '#000000', margin: '0 0 16px 0' }}>
          Recent Activity
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {[
            { action: 'New member registered', time: '2 hours ago', user: 'John Smith' },
            { action: 'Order placed', time: '4 hours ago', user: 'Sarah Johnson' },
            { action: 'Product added', time: '1 day ago', user: 'Admin' },
            { action: 'Ambassador application', time: '2 days ago', user: 'Mike Davis' }
          ].map((activity, idx) => (
            <div key={idx} style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '12px 0',
              borderBottom: idx < 3 ? '1px solid #E0E0E0' : 'none'
            }}>
              <div>
                <p style={{ margin: '0', fontSize: '13px', fontWeight: '600', color: '#000000' }}>
                  {activity.action}
                </p>
                <p style={{ margin: '4px 0 0 0', fontSize: '12px', color: '#999999' }}>
                  {activity.user}
                </p>
              </div>
              <p style={{ margin: '0', fontSize: '12px', color: '#999999' }}>
                {activity.time}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Members Section Component
function MembersSection() {
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1024);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowWidth < 768;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexDirection: isMobile ? 'column' : 'row', gap: isMobile ? '16px' : '0' }}>
        <h2 style={{ fontSize: isMobile ? '20px' : '24px', fontWeight: '700', margin: 0, color: '#000000' }}>
          Members Management
        </h2>
        <button style={{
          padding: '10px 20px',
          background: '#000000',
          color: '#FFFFFF',
          border: 'none',
          borderRadius: '4px',
          fontWeight: '600',
          fontSize: '12px',
          cursor: 'pointer',
          letterSpacing: '0.5px',
          width: isMobile ? '100%' : 'auto'
        }}>
          ADD MEMBER
        </button>
      </div>

      {/* Members Table */}
      <div style={{
        background: '#F5F5F5',
        border: '1px solid #E0E0E0',
        borderRadius: '8px',
        overflow: 'hidden'
      }}>
        <div style={{
          overflowX: 'auto',
          display: isMobile ? 'block' : 'table',
          width: '100%'
        }}>
          <table style={{
            width: '100%',
            borderCollapse: 'collapse',
            display: isMobile ? 'block' : 'table'
          }}>
            <thead>
              <tr style={{
                background: '#FFFFFF',
                borderBottom: '1px solid #E0E0E0',
                display: isMobile ? 'none' : 'table-row'
              }}>
                <th style={{ padding: '16px', textAlign: 'left', fontSize: '12px', fontWeight: '700', color: '#000000', letterSpacing: '0.5px', textTransform: 'uppercase' }}>Name</th>
                <th style={{ padding: '16px', textAlign: 'left', fontSize: '12px', fontWeight: '700', color: '#000000', letterSpacing: '0.5px', textTransform: 'uppercase' }}>Email</th>
                <th style={{ padding: '16px', textAlign: 'left', fontSize: '12px', fontWeight: '700', color: '#000000', letterSpacing: '0.5px', textTransform: 'uppercase' }}>Status</th>
                <th style={{ padding: '16px', textAlign: 'left', fontSize: '12px', fontWeight: '700', color: '#000000', letterSpacing: '0.5px', textTransform: 'uppercase' }}>Joined</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: 'John Smith', email: 'john@example.com', status: 'Active', joined: '2024-01-15' },
                { name: 'Sarah Johnson', email: 'sarah@example.com', status: 'Active', joined: '2024-02-20' },
                { name: 'Mike Davis', email: 'mike@example.com', status: 'Pending', joined: '2024-03-10' },
                { name: 'Emma Wilson', email: 'emma@example.com', status: 'Active', joined: '2024-01-05' }
              ].map((member, idx) => (
                <tr key={idx} style={{
                  borderBottom: '1px solid #E0E0E0',
                  display: isMobile ? 'grid' : 'table-row',
                  gridTemplateColumns: isMobile ? '1fr' : 'auto',
                  padding: isMobile ? '16px' : '0',
                  gap: isMobile ? '8px' : '0',
                  background: idx % 2 === 0 ? '#FFFFFF' : '#F5F5F5'
                }}>
                  <td style={{
                    padding: isMobile ? '0' : '16px',
                    fontSize: '13px',
                    color: '#000000',
                    fontWeight: '600',
                    display: isMobile ? 'flex' : 'table-cell',
                    justifyContent: isMobile ? 'space-between' : 'flex-start',
                    alignItems: isMobile ? 'center' : 'auto'
                  }}>
                    {isMobile && <span style={{ fontWeight: '700', color: '#999999' }}>Name</span>}
                    {member.name}
                  </td>
                  <td style={{
                    padding: isMobile ? '0' : '16px',
                    fontSize: '13px',
                    color: '#666666',
                    display: isMobile ? 'flex' : 'table-cell',
                    justifyContent: isMobile ? 'space-between' : 'flex-start',
                    alignItems: isMobile ? 'center' : 'auto'
                  }}>
                    {isMobile && <span style={{ fontWeight: '700', color: '#999999' }}>Email</span>}
                    {member.email}
                  </td>
                  <td style={{
                    padding: isMobile ? '0' : '16px',
                    fontSize: '13px',
                    display: isMobile ? 'flex' : 'table-cell',
                    justifyContent: isMobile ? 'space-between' : 'flex-start',
                    alignItems: isMobile ? 'center' : 'auto'
                  }}>
                    {isMobile && <span style={{ fontWeight: '700', color: '#999999' }}>Status</span>}
                    <span style={{
                      padding: '4px 8px',
                      background: member.status === 'Active' ? '#E8F5E9' : '#FFF3E0',
                      color: member.status === 'Active' ? '#2E7D32' : '#E65100',
                      borderRadius: '4px',
                      fontSize: '11px',
                      fontWeight: '600'
                    }}>
                      {member.status}
                    </span>
                  </td>
                  <td style={{
                    padding: isMobile ? '0' : '16px',
                    fontSize: '13px',
                    color: '#666666',
                    display: isMobile ? 'flex' : 'table-cell',
                    justifyContent: isMobile ? 'space-between' : 'flex-start',
                    alignItems: isMobile ? 'center' : 'auto'
                  }}>
                    {isMobile && <span style={{ fontWeight: '700', color: '#999999' }}>Joined</span>}
                    {member.joined}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// Orders Section Component
function OrdersSection() {
  return (
    <div>
      <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '24px', color: '#000000' }}>
        Orders Management
      </h2>
      <div style={{
        background: '#F5F5F5',
        border: '1px solid #E0E0E0',
        borderRadius: '8px',
        padding: '40px',
        textAlign: 'center'
      }}>
        <ShoppingCart size={48} style={{ color: '#CCCCCC', marginBottom: '16px' }} />
        <p style={{ fontSize: '16px', color: '#999999', margin: 0 }}>
          Orders management coming soon
        </p>
      </div>
    </div>
  );
}

// Products Section Component
function ProductsSection() {
  return (
    <div>
      <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '24px', color: '#000000' }}>
        Products Management
      </h2>
      <div style={{
        background: '#F5F5F5',
        border: '1px solid #E0E0E0',
        borderRadius: '8px',
        padding: '40px',
        textAlign: 'center'
      }}>
        <Package size={48} style={{ color: '#CCCCCC', marginBottom: '16px' }} />
        <p style={{ fontSize: '16px', color: '#999999', margin: 0 }}>
          Products management coming soon
        </p>
      </div>
    </div>
  );
}

// Ambassadors Section Component
function AmbassadorsSection() {
  return (
    <div>
      <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '24px', color: '#000000' }}>
        Ambassadors Management
      </h2>
      <div style={{
        background: '#F5F5F5',
        border: '1px solid #E0E0E0',
        borderRadius: '8px',
        padding: '40px',
        textAlign: 'center'
      }}>
        <TrendingUp size={48} style={{ color: '#CCCCCC', marginBottom: '16px' }} />
        <p style={{ fontSize: '16px', color: '#999999', margin: 0 }}>
          Ambassadors management coming soon
        </p>
      </div>
    </div>
  );
}
