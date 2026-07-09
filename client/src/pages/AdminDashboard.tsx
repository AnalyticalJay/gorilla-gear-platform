import React, { useState, useEffect } from 'react';
import { useAuth } from '@/_core/hooks/useAuth';
import { ProductImageUpload } from '@/components/ProductImageUpload';
import PaymentProofVerification from './PaymentProofVerification';
import OCRExtractionReview from './OCRExtractionReview';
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
  Plus,
  Edit2,
  Trash2,
  Search,
  FileCheck,
  Zap,
} from 'lucide-react';
import { trpc } from '@/lib/trpc';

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
    { id: 'quotes', label: 'Quotes', icon: ShoppingCart },
    { id: 'orders', label: 'Orders', icon: ShoppingCart },
    { id: 'products', label: 'Products', icon: Package },
    { id: 'ambassadors', label: 'Ambassadors', icon: TrendingUp },
    { id: 'payment-verification', label: 'Payment Proofs', icon: FileCheck },
    { id: 'ocr-extraction', label: 'OCR Extraction', icon: Zap },
  ];

  const stats = [
    { label: 'Total Members', value: '1,234', change: '+12%' },
    { label: 'Total Orders', value: '5,678', change: '+8%' },
    { label: 'Revenue', value: 'R45,230', change: '+15%' },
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
      case 'quotes':
        return <QuotesSection />;
      case 'ambassadors':
        return <AmbassadorsSection />;
      case 'payment-verification':
        return <PaymentProofVerification />;
      case 'ocr-extraction':
        return <OCRExtractionReview />;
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
  const { data: pendingUsers = [] } = trpc.admin.getPendingApprovals.useQuery();
  const approveMutation = trpc.admin.approveUser.useMutation();
  const rejectMutation = trpc.admin.rejectUser.useMutation();
  const utils = trpc.useUtils();

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowWidth < 768;

  const handleApprove = (userId: number) => {
    approveMutation.mutate(
      { userId },
      {
        onSuccess: () => {
          utils.admin.getPendingApprovals.invalidate();
        },
        onError: (error) => {
          alert(`Error approving user: ${error.message}`);
        }
      }
    );
  };

  const handleReject = (userId: number) => {
    rejectMutation.mutate(
      { userId },
      {
        onSuccess: () => {
          utils.admin.getPendingApprovals.invalidate();
        },
        onError: (error) => {
          alert(`Error rejecting user: ${error.message}`);
        }
      }
    );
  };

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
                <th style={{ padding: '16px', textAlign: 'left', fontSize: '12px', fontWeight: '700', color: '#000000', letterSpacing: '0.5px', textTransform: 'uppercase' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {pendingUsers.map((member: any, idx: number) => (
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
                    {member.profile?.firstName} {member.profile?.lastName}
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
                      background: member.status === 'approved' ? '#E8F5E9' : '#FFF3E0',
                      color: member.status === 'approved' ? '#2E7D32' : '#E65100',
                      borderRadius: '4px',
                      fontSize: '11px',
                      fontWeight: '600'
                    }}>
                      {member.status === 'pending' ? 'Pending' : member.status === 'approved' ? 'Approved' : 'Rejected'}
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
                    {new Date(member.createdAt).toLocaleDateString()}
                  </td>
                  <td style={{
                    padding: isMobile ? '0' : '16px',
                    fontSize: '13px',
                    display: isMobile ? 'flex' : 'table-cell',
                    justifyContent: isMobile ? 'space-between' : 'flex-start',
                    alignItems: isMobile ? 'center' : 'auto',
                    gap: '8px'
                  }}>
                    {member.status === 'pending' && (
                      <>
                        <button
                          onClick={() => handleApprove(member.id)}
                          disabled={approveMutation.isPending}
                          style={{
                            padding: '6px 12px',
                            background: approveMutation.isPending ? '#999' : '#2E7D32',
                            color: '#FFFFFF',
                            border: 'none',
                            borderRadius: '4px',
                            fontSize: '11px',
                            fontWeight: '600',
                            cursor: approveMutation.isPending ? 'not-allowed' : 'pointer'
                          }}
                        >
                          {approveMutation.isPending ? 'Approving...' : 'Approve'}
                        </button>
                        <button
                          onClick={() => handleReject(member.id)}
                          disabled={rejectMutation.isPending}
                          style={{
                            padding: '6px 12px',
                            background: rejectMutation.isPending ? '#999' : '#C62828',
                            color: '#FFFFFF',
                            border: 'none',
                            borderRadius: '4px',
                            fontSize: '11px',
                            fontWeight: '600',
                            cursor: rejectMutation.isPending ? 'not-allowed' : 'pointer'
                          }}
                        >
                          {rejectMutation.isPending ? 'Rejecting...' : 'Reject'}
                        </button>
                      </>
                    )}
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
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrand, setSelectedBrand] = useState<number | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const [formData, setFormData] = useState({
    name: '',
    sku: '',
    price: '',
    stockQuantity: '',
    brandId: '',
    categoryId: '',
    description: ''
  });

  // Fetch products, brands, and categories
  const { data: products = [], isLoading: productsLoading, refetch: refetchProducts } = trpc.catalogue.getProducts.useQuery({
    limit: 100
  });
  const { data: brands = [] } = trpc.catalogue.getBrands.useQuery();
  const { data: categories = [] } = trpc.catalogue.getCategories.useQuery();

  // Mutations
  const updateProductMutation = trpc.product.update.useMutation({
    onSuccess: () => {
      refetchProducts();
      setEditingProduct(null);
      setFormData({ name: '', sku: '', price: '', stockQuantity: '', brandId: '', categoryId: '', description: '' });
      alert('Product updated successfully!');
    },
    onError: (error) => alert('Error: ' + error.message)
  });

  const deleteProductMutation = trpc.product.delete.useMutation({
    onSuccess: () => {
      refetchProducts();
      alert('Product deleted successfully!');
    },
    onError: (error) => alert('Error: ' + error.message)
  });

  const handleEdit = (product: any) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      sku: product.sku,
      price: product.price,
      stockQuantity: product.stockQuantity,
      brandId: product.brandId,
      categoryId: product.categoryId,
      description: product.description || ''
    });
    setShowAddForm(true);
  };

  const handleSave = () => {
    if (!formData.name || !formData.sku || !formData.price) {
      alert('Please fill in all required fields');
      return;
    }

    if (editingProduct) {
      updateProductMutation.mutate({
        productId: editingProduct.id,
        name: formData.name,
        price: parseFloat(formData.price),
        stockQuantity: parseInt(formData.stockQuantity),
        description: formData.description
      });
    }
  };

  const handleDelete = (productId: number) => {
    if (confirm('Are you sure you want to delete this product?')) {
      deleteProductMutation.mutate({ productId });
    }
  };

  const filteredProducts = products.filter((p: any) => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         p.sku.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesBrand = !selectedBrand || p.brandId === selectedBrand;
    return matchesSearch && matchesBrand;
  });

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedProducts = filteredProducts.slice(startIndex, endIndex);

  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedBrand]);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h2 style={{ fontSize: '24px', fontWeight: '700', color: '#000000', margin: 0 }}>
          Products Management
        </h2>
        <button
          onClick={() => {
            setShowAddForm(!showAddForm);
            setEditingProduct(null);
            setFormData({ name: '', sku: '', price: '', stockQuantity: '', brandId: '', categoryId: '', description: '' });
          }}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '10px 16px',
            backgroundColor: '#000000',
            color: '#FFFFFF',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '12px',
            fontWeight: '700'
          }}
        >
          <Plus size={16} />
          {editingProduct ? 'Edit Product' : 'Add Product'}
        </button>
      </div>

      {/* Add/Edit Form */}
      {showAddForm && (
        <div style={{
          background: '#F5F5F5',
          border: '1px solid #E0E0E0',
          borderRadius: '8px',
          padding: '24px',
          marginBottom: '24px'
        }}>
          <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px', color: '#000000' }}>
            {editingProduct ? 'Edit Product' : 'Add New Product'}
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '16px' }}>
            <input
              type="text"
              placeholder="Product Name *"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              style={{
                padding: '10px 12px',
                border: '1px solid #DDD',
                borderRadius: '4px',
                fontSize: '13px'
              }}
            />
            <input
              type="text"
              placeholder="SKU *"
              value={formData.sku}
              onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
              style={{
                padding: '10px 12px',
                border: '1px solid #DDD',
                borderRadius: '4px',
                fontSize: '13px'
              }}
            />
            <input
              type="number"
              placeholder="Price (R) *"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              style={{
                padding: '10px 12px',
                border: '1px solid #DDD',
                borderRadius: '4px',
                fontSize: '13px'
              }}
            />
            <input
              type="number"
              placeholder="Stock Quantity"
              value={formData.stockQuantity}
              onChange={(e) => setFormData({ ...formData, stockQuantity: e.target.value })}
              style={{
                padding: '10px 12px',
                border: '1px solid #DDD',
                borderRadius: '4px',
                fontSize: '13px'
              }}
            />
          </div>
          <textarea
            placeholder="Description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            style={{
              width: '100%',
              padding: '10px 12px',
              border: '1px solid #DDD',
              borderRadius: '4px',
              fontSize: '13px',
              minHeight: '80px',
              fontFamily: 'inherit'
            }}
          />
          <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
            <button
              onClick={handleSave}
              disabled={updateProductMutation.isPending}
              style={{
                padding: '10px 20px',
                backgroundColor: '#000000',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '12px',
                fontWeight: '700'
              }}
            >
              {updateProductMutation.isPending ? 'Saving...' : 'Save Product'}
            </button>
            <button
              onClick={() => {
                setShowAddForm(false);
                setEditingProduct(null);
                setFormData({ name: '', sku: '', price: '', stockQuantity: '', brandId: '', categoryId: '', description: '' });
              }}
              style={{
                padding: '10px 20px',
                backgroundColor: '#FFFFFF',
                color: '#000000',
                border: '1px solid #DDD',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '12px',
                fontWeight: '700'
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Search and Filter */}
      <div style={{
        display: 'flex',
        gap: '16px',
        marginBottom: '24px'
      }}>
        <div style={{ position: 'relative', flex: 1 }}>
          <Search style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#999', width: '18px', height: '18px' }} />
          <input
            type="text"
            placeholder="Search products by name or SKU..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: '100%',
              padding: '10px 12px 10px 40px',
              border: '1px solid #DDD',
              borderRadius: '4px',
              fontSize: '13px'
            }}
          />
        </div>
        <select
          value={selectedBrand || ''}
          onChange={(e) => setSelectedBrand(e.target.value ? parseInt(e.target.value) : null)}
          style={{
            padding: '10px 12px',
            border: '1px solid #DDD',
            borderRadius: '4px',
            fontSize: '13px',
            backgroundColor: '#FFFFFF'
          }}
        >
          <option value="">All Brands</option>
          {brands.map((brand: any) => (
            <option key={brand.id} value={brand.id}>{brand.name}</option>
          ))}
        </select>
      </div>

      {/* Products Table */}
      {productsLoading ? (
        <div style={{ textAlign: 'center', padding: '40px', color: '#999' }}>Loading products...</div>
      ) : filteredProducts.length === 0 ? (
        <div style={{
          background: '#F5F5F5',
          border: '1px solid #E0E0E0',
          borderRadius: '8px',
          padding: '40px',
          textAlign: 'center'
        }}>
          <Package size={48} style={{ color: '#CCCCCC', marginBottom: '16px' }} />
          <p style={{ fontSize: '16px', color: '#999999', margin: 0 }}>
            No products found
          </p>
        </div>
      ) : (
        <div style={{
          overflowX: 'auto',
          border: '1px solid #E0E0E0',
          borderRadius: '8px'
        }}>
          <table style={{
            width: '100%',
            borderCollapse: 'collapse',
            fontSize: '13px'
          }}>
            <thead>
              <tr style={{ background: '#F5F5F5', borderBottom: '1px solid #E0E0E0' }}>
                <th style={{ padding: '12px', textAlign: 'left', fontWeight: '700', color: '#000000' }}>Name</th>
                <th style={{ padding: '12px', textAlign: 'left', fontWeight: '700', color: '#000000' }}>SKU</th>
                <th style={{ padding: '12px', textAlign: 'left', fontWeight: '700', color: '#000000' }}>Brand</th>
                <th style={{ padding: '12px', textAlign: 'left', fontWeight: '700', color: '#000000' }}>Price</th>
                <th style={{ padding: '12px', textAlign: 'left', fontWeight: '700', color: '#000000' }}>Stock</th>
                <th style={{ padding: '12px', textAlign: 'center', fontWeight: '700', color: '#000000' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedProducts.map((product: any, idx: number) => (
                <tr key={product.id} style={{ borderBottom: '1px solid #E0E0E0' }}>
                  <td style={{ padding: '12px', color: '#000000' }}>{product.name}</td>
                  <td style={{ padding: '12px', color: '#666666' }}>{product.sku}</td>
                  <td style={{ padding: '12px', color: '#666666' }}>
                    {brands.find((b: any) => b.id === product.brandId)?.name || 'Unknown'}
                  </td>
                  <td style={{ padding: '12px', color: '#000000', fontWeight: '600' }}>R{parseFloat(product.price).toFixed(2)}</td>
                  <td style={{ padding: '12px', color: product.stockQuantity > 0 ? '#000000' : '#FF6B6B' }}>
                    {product.stockQuantity}
                  </td>
                  <td style={{ padding: '12px', textAlign: 'center' }}>
                    <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                      <button
                        onClick={() => handleEdit(product)}
                        style={{
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          color: '#000000',
                          padding: '4px'
                        }}
                        title="Edit"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete(product.id)}
                        style={{
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          color: '#FF6B6B',
                          padding: '4px'
                        }}
                        title="Delete"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination Controls */}
      {filteredProducts.length > itemsPerPage && (
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '12px',
          marginTop: '24px',
          padding: '16px',
          backgroundColor: '#F5F5F5',
          borderRadius: '8px'
        }}>
          <button
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            style={{
              padding: '8px 12px',
              backgroundColor: currentPage === 1 ? '#E0E0E0' : '#000000',
              color: currentPage === 1 ? '#999999' : '#FFFFFF',
              border: 'none',
              borderRadius: '4px',
              cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
              fontSize: '14px',
              fontWeight: '600'
            }}
          >
            Previous
          </button>
          <span style={{ fontSize: '14px', color: '#000000', fontWeight: '600' }}>
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
            style={{
              padding: '8px 12px',
              backgroundColor: currentPage === totalPages ? '#E0E0E0' : '#000000',
              color: currentPage === totalPages ? '#999999' : '#FFFFFF',
              border: 'none',
              borderRadius: '4px',
              cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
              fontSize: '14px',
              fontWeight: '600'
            }}
          >
            Next
          </button>
        </div>
      )}

      {/* Image Upload Section */}
      {editingProduct && (
        <ProductImageUpload productId={editingProduct.id} />
      )}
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


// Quotes Section Component
function QuotesSection() {
  const { data: quotes, isLoading, error } = trpc.quote.getAll.useQuery();
  const [selectedQuote, setSelectedQuote] = useState<any>(null);
  const [filterStatus, setFilterStatus] = useState('all');
  const updateStatusMutation = trpc.quote.updateStatus.useMutation();

  const filteredQuotes = quotes?.filter((q: any) => 
    filterStatus === 'all' ? true : q.status === filterStatus
  ) || [];

  const handleStatusChange = (quoteId: number, newStatus: 'pending' | 'approved' | 'rejected') => {
    updateStatusMutation.mutate(
      { quoteId, status: newStatus as 'pending' | 'approved' | 'rejected' },
      {
        onSuccess: () => {
          setSelectedQuote(null);
        }
      }
    );
  };

  return (
    <div>
      <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '24px', color: '#000000' }}>
        Quotes Management
      </h2>

      {/* Filter */}
      <div style={{ marginBottom: '24px', display: 'flex', gap: '12px' }}>
        <select 
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          style={{
            padding: '8px 12px',
            border: '1px solid #E0E0E0',
            borderRadius: '6px',
            fontSize: '14px',
            background: '#FFFFFF'
          }}
        >
          <option value="all">All Quotes</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      {/* Quotes Table */}
      <div style={{
        background: '#FFFFFF',
        border: '1px solid #E0E0E0',
        borderRadius: '8px',
        overflow: 'hidden'
      }}>
        {isLoading ? (
          <div style={{ padding: '40px', textAlign: 'center', color: '#999999' }}>
            Loading quotes...
          </div>
        ) : error ? (
          <div style={{ padding: '40px', textAlign: 'center', color: '#FF0000' }}>
            Error loading quotes
          </div>
        ) : filteredQuotes.length === 0 ? (
          <div style={{ padding: '40px', textAlign: 'center', color: '#999999' }}>
            No quotes found
          </div>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#F5F5F5', borderBottom: '1px solid #E0E0E0' }}>
                <th style={{ padding: '12px', textAlign: 'left', fontWeight: '700', fontSize: '13px', color: '#000000' }}>Quote ID</th>
                <th style={{ padding: '12px', textAlign: 'left', fontWeight: '700', fontSize: '13px', color: '#000000' }}>Member</th>
                <th style={{ padding: '12px', textAlign: 'left', fontWeight: '700', fontSize: '13px', color: '#000000' }}>Items</th>
                <th style={{ padding: '12px', textAlign: 'left', fontWeight: '700', fontSize: '13px', color: '#000000' }}>Total (R)</th>
                <th style={{ padding: '12px', textAlign: 'left', fontWeight: '700', fontSize: '13px', color: '#000000' }}>Status</th>
                <th style={{ padding: '12px', textAlign: 'left', fontWeight: '700', fontSize: '13px', color: '#000000' }}>Date</th>
                <th style={{ padding: '12px', textAlign: 'left', fontWeight: '700', fontSize: '13px', color: '#000000' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredQuotes.map((quote: any, idx: number) => (
                <tr key={idx} style={{ borderBottom: '1px solid #E0E0E0' }}>
                  <td style={{ padding: '12px', fontSize: '13px', color: '#000000' }}>#{quote.id}</td>
                  <td style={{ padding: '12px', fontSize: '13px', color: '#000000' }}>{quote.userId}</td>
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
                  <td style={{ padding: '12px', fontSize: '13px' }}>
                    <button
                      onClick={() => setSelectedQuote(quote)}
                      style={{
                        padding: '6px 12px',
                        background: '#000000',
                        color: '#FFFFFF',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '12px',
                        fontWeight: '600'
                      }}
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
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
          zIndex: 1000
        }}>
          <div style={{
            background: '#FFFFFF',
            borderRadius: '8px',
            padding: '24px',
            maxWidth: '600px',
            width: '90%',
            maxHeight: '80vh',
            overflow: 'auto'
          }}>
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

            {/* Quote Details */}
            <div style={{ marginBottom: '16px' }}>
              <p style={{ margin: '8px 0', fontSize: '13px', color: '#666666' }}>
                <strong>Member ID:</strong> {selectedQuote.userId}
              </p>
              <p style={{ margin: '8px 0', fontSize: '13px', color: '#666666' }}>
                <strong>Total Amount:</strong> R{selectedQuote.totalAmount?.toFixed(2) || '0.00'}
              </p>
              <p style={{ margin: '8px 0', fontSize: '13px', color: '#666666' }}>
                <strong>Status:</strong> {selectedQuote.status?.toUpperCase() || 'PENDING'}
              </p>
              <p style={{ margin: '8px 0', fontSize: '13px', color: '#666666' }}>
                <strong>Date:</strong> {new Date(selectedQuote.createdAt).toLocaleString()}
              </p>
              {selectedQuote.notes && (
                <p style={{ margin: '8px 0', fontSize: '13px', color: '#666666' }}>
                  <strong>Notes:</strong> {selectedQuote.notes}
                </p>
              )}
            </div>

            {/* Items List */}
            <div style={{ marginBottom: '16px' }}>
              <h4 style={{ fontSize: '14px', fontWeight: '700', color: '#000000', marginBottom: '8px' }}>Items</h4>
              {selectedQuote.items?.map((item: any, idx: number) => (
                <div key={idx} style={{ padding: '8px', background: '#F5F5F5', borderRadius: '4px', marginBottom: '8px', fontSize: '13px' }}>
                  <p style={{ margin: '4px 0', color: '#000000' }}>
                    <strong>{item.productName}</strong> x {item.quantity}
                  </p>
                  <p style={{ margin: '4px 0', color: '#666666' }}>
                    R{item.price?.toFixed(2) || '0.00'} each = R{(item.quantity * item.price)?.toFixed(2) || '0.00'}
                  </p>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
              {selectedQuote.status !== 'approved' && (
                <button
                  onClick={() => handleStatusChange(selectedQuote.id, 'approved')}
                  style={{
                    padding: '8px 16px',
                    background: '#28A745',
                    color: '#FFFFFF',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '13px',
                    fontWeight: '600'
                  }}
                >
                  Approve
                </button>
              )}
              {selectedQuote.status !== 'rejected' && (
                <button
                  onClick={() => handleStatusChange(selectedQuote.id, 'rejected')}
                  style={{
                    padding: '8px 16px',
                    background: '#DC3545',
                    color: '#FFFFFF',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '13px',
                    fontWeight: '600'
                  }}
                >
                  Reject
                </button>
              )}
              <button
                onClick={() => setSelectedQuote(null)}
                style={{
                  padding: '8px 16px',
                  background: '#6C757D',
                  color: '#FFFFFF',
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


// Image Upload Component
function ImageUploadSection({ productId }: { productId: number }) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const uploadImageMutation = trpc.product.uploadImage.useMutation({
    onSuccess: () => {
      setSelectedFile(null);
      alert('Image uploaded successfully!');
    },
    onError: (error: any) => alert('Error uploading image: ' + error.message)
  });

  const deleteImageMutation = trpc.product.deleteImage.useMutation({
    onSuccess: () => {
      alert('Image deleted successfully!');
    },
    onError: (error: any) => alert('Error deleting image: ' + error.message)
  });

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      alert('Please select a file');
      return;
    }

    setIsUploading(true);
    try {
      const reader = new FileReader();
      reader.onload = async (event) => {
        const base64 = event.target?.result as string;
        uploadImageMutation.mutate({
          productId,
          imageUrl: base64,
          altText: selectedFile.name
        });
        setIsUploading(false);
      };
      reader.readAsDataURL(selectedFile);
    } catch (error) {
      alert('Error uploading image');
      setIsUploading(false);
    }
  };

  return (
    <div style={{
      background: '#F5F5F5',
      border: '1px solid #E0E0E0',
      borderRadius: '8px',
      padding: '24px',
      marginTop: '24px'
    }}>
      <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px', color: '#000000' }}>
        Product Images
      </h3>
      <div style={{
        display: 'flex',
        gap: '16px',
        marginBottom: '16px',
        flexWrap: 'wrap'
      }}>
        <input
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          style={{
            padding: '10px 12px',
            border: '1px solid #DDD',
            borderRadius: '4px',
            fontSize: '13px',
            flex: 1,
            minWidth: '200px'
          }}
        />
        <button
          onClick={handleUpload}
          disabled={!selectedFile || isUploading}
          style={{
            padding: '10px 20px',
            backgroundColor: '#000000',
            color: '#FFFFFF',
            border: 'none',
            borderRadius: '4px',
            cursor: selectedFile && !isUploading ? 'pointer' : 'not-allowed',
            fontSize: '12px',
            fontWeight: '700',
            opacity: selectedFile && !isUploading ? 1 : 0.5
          }}
        >
          {isUploading ? 'Uploading...' : 'Upload Image'}
        </button>
      </div>
    </div>
  );
}

}
