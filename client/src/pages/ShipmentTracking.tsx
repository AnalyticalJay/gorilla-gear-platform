import { useState } from 'react';
import { trpc } from '@/lib/trpc';
import { Package, Truck, CheckCircle, Clock, AlertCircle } from 'lucide-react';

export default function ShipmentTracking() {
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const ordersQuery = trpc.order.getMyOrders.useQuery();

  const orders = ordersQuery.data || [];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid':
        return <CheckCircle size={20} color="#4CAF50" />;
      case 'packing':
        return <Package size={20} color="#2196F3" />;
      case 'shipped':
        return <Truck size={20} color="#FF9800" />;
      case 'delivered':
        return <CheckCircle size={20} color="#4CAF50" />;
      default:
        return <Clock size={20} color="#999" />;
    }
  };

  const getStatusLabel = (status: string) => {
    const labels: Record<string, string> = {
      pending: 'Quote Pending',
      approved: 'Quote Approved',
      awaiting_payment: 'Awaiting Payment',
      paid: 'Payment Received',
      packing: 'Packing',
      shipped: 'Shipped',
      delivered: 'Delivered',
      cancelled: 'Cancelled'
    };
    return labels[status] || status;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
      case 'awaiting_payment':
        return '#FFF3CD';
      case 'approved':
      case 'packing':
        return '#E3F2FD';
      case 'paid':
      case 'shipped':
        return '#E8F5E9';
      case 'delivered':
        return '#C8E6C9';
      case 'cancelled':
        return '#FFEBEE';
      default:
        return '#F5F5F5';
    }
  };

  const getStatusTextColor = (status: string) => {
    switch (status) {
      case 'pending':
      case 'awaiting_payment':
        return '#856404';
      case 'approved':
      case 'packing':
        return '#1565C0';
      case 'paid':
      case 'shipped':
        return '#2E7D32';
      case 'delivered':
        return '#1B5E20';
      case 'cancelled':
        return '#C62828';
      default:
        return '#666';
    }
  };

  const statusTimeline = [
    { status: 'pending', label: 'Quote Pending' },
    { status: 'approved', label: 'Quote Approved' },
    { status: 'awaiting_payment', label: 'Awaiting Payment' },
    { status: 'paid', label: 'Payment Received' },
    { status: 'packing', label: 'Packing' },
    { status: 'shipped', label: 'Shipped' },
    { status: 'delivered', label: 'Delivered' }
  ];

  const getTimelineProgress = (currentStatus: string) => {
    const index = statusTimeline.findIndex(s => s.status === currentStatus);
    return index >= 0 ? ((index + 1) / statusTimeline.length) * 100 : 0;
  };

  return (
    <div style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '32px', fontWeight: '700', marginBottom: '8px' }}>
        Order Tracking
      </h1>
      <p style={{ fontSize: '14px', color: '#666', marginBottom: '32px' }}>
        Track your orders and shipments in real-time
      </p>

      {/* Error State */}
      {ordersQuery.isError && (
        <div style={{
          padding: '24px',
          background: '#FFEBEE',
          border: '1px solid #EF5350',
          borderRadius: '8px',
          marginBottom: '24px'
        }}>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'start' }}>
            <AlertCircle size={20} color="#C62828" style={{ marginTop: '2px', flexShrink: 0 }} />
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: '14px', fontWeight: '600', color: '#C62828', marginBottom: '4px' }}>
                Failed to load orders
              </p>
              <p style={{ fontSize: '13px', color: '#B71C1C', marginBottom: '12px' }}>
                {ordersQuery.error?.message || 'An error occurred while loading your orders'}
              </p>
              <button
                onClick={() => ordersQuery.refetch()}
                style={{
                  padding: '6px 12px',
                  background: '#C62828',
                  color: '#FFF',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '12px',
                  fontWeight: '600'
                }}
              >
                Try Again
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Loading State */}
      {ordersQuery.isLoading && (
        <div style={{ textAlign: 'center', padding: '40px', color: '#999' }}>
          Loading your orders...
        </div>
      )}

      {/* Empty State */}
      {!ordersQuery.isLoading && orders.length === 0 && (
        <div style={{
          textAlign: 'center',
          padding: '60px 24px',
          background: '#F5F5F5',
          borderRadius: '8px',
          color: '#999'
        }}>
          <Package size={48} style={{ margin: '0 auto 16px', opacity: 0.5 }} />
          <p style={{ fontSize: '16px', fontWeight: '600', marginBottom: '8px' }}>
            No orders yet
          </p>
          <p style={{ fontSize: '14px' }}>
            Your orders will appear here once you place them
          </p>
        </div>
      )}

      {/* Orders List */}
      {!ordersQuery.isLoading && orders.length > 0 && (
        <div style={{ display: 'grid', gap: '16px' }}>
          {orders.map((order: any) => (
            <div
              key={order.id}
              onClick={() => setSelectedOrder(order)}
              style={{
                padding: '20px',
                border: '1px solid #E0E0E0',
                borderRadius: '8px',
                cursor: 'pointer',
                transition: 'all 0.2s',
                background: selectedOrder?.id === order.id ? '#F9F9F9' : '#FFF',
                borderLeft: `4px solid ${getStatusColor(order.status)}`
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '12px' }}>
                <div>
                  <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '4px' }}>
                    Order #{order.id}
                  </h3>
                  <p style={{ fontSize: '13px', color: '#666' }}>
                    {new Date(order.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric'
                    })}
                  </p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{
                    display: 'inline-block',
                    padding: '6px 12px',
                    background: getStatusColor(order.status),
                    borderRadius: '4px',
                    fontSize: '12px',
                    fontWeight: '600',
                    color: getStatusTextColor(order.status),
                    marginBottom: '8px'
                  }}>
                    {getStatusLabel(order.status)}
                  </div>
                  <p style={{ fontSize: '14px', fontWeight: '700', color: '#000' }}>
                    R {order.totalAmount?.toFixed(2) || '0.00'}
                  </p>
                </div>
              </div>

              {/* Mini Timeline */}
              <div style={{ height: '4px', background: '#E0E0E0', borderRadius: '2px', overflow: 'hidden' }}>
                <div style={{
                  height: '100%',
                  background: '#4CAF50',
                  width: `${getTimelineProgress(order.status)}%`,
                  transition: 'width 0.3s'
                }} />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Order Details Modal */}
      {selectedOrder && (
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
          zIndex: 1000,
          padding: '16px'
        }}>
          <div style={{
            background: '#FFF',
            borderRadius: '8px',
            maxWidth: '700px',
            width: '100%',
            maxHeight: '90vh',
            overflowY: 'auto',
            position: 'relative'
          }}>
            <button
              onClick={() => setSelectedOrder(null)}
              style={{
                position: 'sticky',
                top: '16px',
                right: '16px',
                float: 'right',
                background: 'none',
                border: 'none',
                fontSize: '24px',
                cursor: 'pointer',
                color: '#999',
                zIndex: 10
              }}
            >
              ×
            </button>

            <div style={{ padding: '24px' }}>
              <h2 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '24px' }}>
                Order #{selectedOrder.id} - {getStatusLabel(selectedOrder.status)}
              </h2>

              {/* Order Summary */}
              <div style={{ marginBottom: '24px', padding: '16px', background: '#F5F5F5', borderRadius: '4px' }}>
                <h3 style={{ fontSize: '13px', fontWeight: '700', marginBottom: '12px' }}>Order Summary</h3>
                <div style={{ display: 'grid', gap: '8px', fontSize: '13px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: '#666' }}>Order Date:</span>
                    <span style={{ fontWeight: '600' }}>
                      {new Date(selectedOrder.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: '#666' }}>Total Amount:</span>
                    <span style={{ fontWeight: '600' }}>R {selectedOrder.totalAmount?.toFixed(2) || '0.00'}</span>
                  </div>
                  {selectedOrder.trackingNumber && (
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: '#666' }}>Tracking Number:</span>
                      <span style={{ fontWeight: '600', fontFamily: 'monospace' }}>
                        {selectedOrder.trackingNumber}
                      </span>
                    </div>
                  )}
                  {selectedOrder.estimatedDelivery && (
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: '#666' }}>Est. Delivery:</span>
                      <span style={{ fontWeight: '600' }}>
                        {new Date(selectedOrder.estimatedDelivery).toLocaleDateString()}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Status Timeline */}
              <div style={{ marginBottom: '24px' }}>
                <h3 style={{ fontSize: '13px', fontWeight: '700', marginBottom: '16px' }}>Status Timeline</h3>
                <div style={{ position: 'relative', paddingLeft: '24px' }}>
                  {statusTimeline.map((step, idx) => {
                    const isCompleted = statusTimeline.findIndex(s => s.status === selectedOrder.status) >= idx;
                    const isCurrent = step.status === selectedOrder.status;

                    return (
                      <div key={step.status} style={{ marginBottom: idx < statusTimeline.length - 1 ? '24px' : '0' }}>
                        {/* Timeline dot and line */}
                        <div style={{
                          position: 'absolute',
                          left: '0',
                          top: '0',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center'
                        }}>
                          <div style={{
                            width: '16px',
                            height: '16px',
                            borderRadius: '50%',
                            background: isCompleted ? '#4CAF50' : '#E0E0E0',
                            border: isCurrent ? '3px solid #4CAF50' : 'none',
                            boxSizing: 'border-box'
                          }} />
                          {idx < statusTimeline.length - 1 && (
                            <div style={{
                              width: '2px',
                              height: '24px',
                              background: isCompleted ? '#4CAF50' : '#E0E0E0',
                              marginTop: '8px'
                            }} />
                          )}
                        </div>

                        {/* Timeline content */}
                        <div>
                          <p style={{
                            fontSize: '13px',
                            fontWeight: isCurrent ? '700' : '600',
                            color: isCompleted ? '#000' : '#999',
                            marginBottom: '4px'
                          }}>
                            {step.label}
                          </p>
                          {isCurrent && (
                            <p style={{ fontSize: '12px', color: '#4CAF50' }}>
                              Current Status
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Order Items */}
              {selectedOrder.items && selectedOrder.items.length > 0 && (
                <div style={{ marginBottom: '24px' }}>
                  <h3 style={{ fontSize: '13px', fontWeight: '700', marginBottom: '12px' }}>Items</h3>
                  <div style={{ border: '1px solid #E0E0E0', borderRadius: '4px', overflow: 'hidden' }}>
                    {selectedOrder.items.map((item: any, idx: number) => (
                      <div
                        key={idx}
                        style={{
                          padding: '12px',
                          borderBottom: idx < selectedOrder.items.length - 1 ? '1px solid #E0E0E0' : 'none',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          fontSize: '13px'
                        }}
                      >
                        <div>
                          <p style={{ fontWeight: '600', marginBottom: '4px' }}>{item.productName}</p>
                          <p style={{ color: '#666', fontSize: '12px' }}>Qty: {item.quantity}</p>
                        </div>
                        <p style={{ fontWeight: '600' }}>R {item.price?.toFixed(2) || '0.00'}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Notes */}
              {selectedOrder.notes && (
                <div style={{ padding: '16px', background: '#F5F5F5', borderRadius: '4px' }}>
                  <h3 style={{ fontSize: '13px', fontWeight: '700', marginBottom: '8px' }}>Notes</h3>
                  <p style={{ fontSize: '13px', color: '#666', lineHeight: '1.5' }}>
                    {selectedOrder.notes}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
