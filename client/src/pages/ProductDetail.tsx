import { useState } from 'react';
import { useRoute } from 'wouter';
import { ChevronLeft, ChevronRight, ShoppingCart } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import { useQuoteCart } from '@/hooks/useQuoteCart';

export default function ProductDetail() {
  const [params] = useRoute('/product/:id') as any;
  const productId = params?.id ? parseInt(params.id as string, 10) : null;
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useQuoteCart();

  if (!productId) {
    return <div style={{ padding: '40px', textAlign: 'center' }}>Product not found</div>;
  }

  const { data: productData, isLoading } = trpc.catalogue.getProductById.useQuery({ productId }, { enabled: !!productId });
  const product = productData && typeof productData === 'object' && 'id' in productData ? productData : null;
  const images = product && 'images' in product ? (product.images as any[]) : [];

  if (isLoading) {
    return <div style={{ padding: '40px', textAlign: 'center' }}>Loading...</div>;
  }

  if (!product) {
    return <div style={{ padding: '40px', textAlign: 'center' }}>Product not found</div>;
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % (images.length || 1));
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + (images.length || 1)) % (images.length || 1));
  };

  const handleAddToQuote = () => {
    if (!product) return;
    addItem({
      productId: product.id,
      name: product.name,
      price: typeof product.price === 'number' ? product.price : parseFloat(product.price),
      quantity,
      sku: product.sku || '',
      brandId: product.brandId || 0,
      brandName: (product as any).brandName || ''
    });
    alert(`Added ${quantity} ${product.name} to quote`);
    setQuantity(1);
  };

  const currentImage = images[currentImageIndex]?.imageUrl;

  return (
    <div style={{
      minHeight: '100vh',
      background: '#FFFFFF',
      padding: '40px 20px'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '40px',
        alignItems: 'start'
      }}>
        {/* Image Carousel */}
        <div>
          <div style={{
            position: 'relative',
            aspectRatio: '1',
            background: '#F5F5F5',
            borderRadius: '8px',
            overflow: 'hidden',
            marginBottom: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            {currentImage ? (
              <img
                src={currentImage}
                alt={product.name}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover'
                }}
              />
            ) : (
              <div style={{
                fontSize: '14px',
                color: '#999',
                textAlign: 'center'
              }}>
                No image available
              </div>
            )}

            {/* Carousel Controls */}
            {images.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  style={{
                    position: 'absolute',
                    left: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'rgba(0, 0, 0, 0.5)',
                    color: '#FFFFFF',
                    border: 'none',
                    borderRadius: '4px',
                    padding: '8px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={nextImage}
                  style={{
                    position: 'absolute',
                    right: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'rgba(0, 0, 0, 0.5)',
                    color: '#FFFFFF',
                    border: 'none',
                    borderRadius: '4px',
                    padding: '8px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <ChevronRight size={20} />
                </button>
              </>
            )}
          </div>

          {/* Thumbnail Gallery */}
          {images.length > 1 && (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(80px, 1fr))',
              gap: '8px'
            }}>
              {images.map((image: any, index: number) => (
                <button
                  key={image.id}
                  onClick={() => setCurrentImageIndex(index)}
                  style={{
                    aspectRatio: '1',
                    background: '#F5F5F5',
                    border: currentImageIndex === index ? '2px solid #000000' : '1px solid #E0E0E0',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    overflow: 'hidden',
                    padding: 0
                  }}
                >
                  {image.imageUrl.startsWith('data:') ? (
                    <img
                      src={image.imageUrl}
                      alt={`Thumbnail ${index + 1}`}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                      }}
                    />
                  ) : (
                    <div style={{
                      width: '100%',
                      height: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: '#F0F0F0',
                      fontSize: '10px',
                      color: '#999'
                    }}>
                      {index + 1}
                    </div>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Details */}
        <div>
          <h1 style={{
            fontSize: '32px',
            fontWeight: '700',
            marginBottom: '16px',
            color: '#000000'
          }}>
            {product.name}
          </h1>

          <p style={{
            fontSize: '14px',
            color: '#666',
            marginBottom: '24px'
          }}>
            SKU: {product.sku}
          </p>

          <div style={{
            fontSize: '24px',
            fontWeight: '700',
            color: '#000000',
            marginBottom: '24px'
          }}>
            R{product && typeof (product as any).price === 'number' ? ((product as any).price as number).toFixed(2) : parseFloat((product as any)?.price || '0').toFixed(2)}
          </div>

          <div style={{
            background: '#F5F5F5',
            padding: '16px',
            borderRadius: '8px',
            marginBottom: '24px'
          }}>
            <p style={{
              fontSize: '13px',
              color: '#666',
              margin: '0 0 8px 0'
            }}>
              <strong>Stock Status:</strong> {(product.stockQuantity || 0) > 0 ? `${product.stockQuantity} in stock` : 'Out of stock'}
            </p>
            <p style={{
              fontSize: '13px',
              color: '#666',
              margin: '0'
            }}>
              <strong>Category:</strong> {product.categoryId || 'N/A'}
            </p>
          </div>

          {/* Quantity Selector */}
          <div style={{
            marginBottom: '24px'
          }}>
            <label style={{
              display: 'block',
              fontSize: '13px',
              fontWeight: '700',
              marginBottom: '8px',
              color: '#000000'
            }}>
              Quantity
            </label>
            <div style={{
              display: 'flex',
              gap: '8px',
              alignItems: 'center'
            }}>
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                style={{
                  padding: '8px 12px',
                  border: '1px solid #DDD',
                  borderRadius: '4px',
                  background: '#FFFFFF',
                  cursor: 'pointer',
                  fontSize: '14px'
                }}
              >
                −
              </button>
              <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                style={{
                  width: '60px',
                  padding: '8px',
                  border: '1px solid #DDD',
                  borderRadius: '4px',
                  textAlign: 'center',
                  fontSize: '14px'
                }}
              />
              <button
                onClick={() => setQuantity(quantity + 1)}
                style={{
                  padding: '8px 12px',
                  border: '1px solid #DDD',
                  borderRadius: '4px',
                  background: '#FFFFFF',
                  cursor: 'pointer',
                  fontSize: '14px'
                }}
              >
                +
              </button>
            </div>
          </div>

          {/* Add to Quote Button */}
          <button
            onClick={handleAddToQuote}
            disabled={(product.stockQuantity || 0) === 0}
            style={{
              width: '100%',
              padding: '16px',
              background: (product.stockQuantity || 0) === 0 ? '#CCC' : '#000000',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '4px',
              fontSize: '14px',
              fontWeight: '700',
              cursor: product.stockQuantity === 0 ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px'
            }}
          >
            <ShoppingCart size={18} />
              {(product.stockQuantity || 0) === 0 ? 'Out of Stock' : 'Add to Quote'}
          </button>

          {/* Product Description */}
          {product.description && (
            <div style={{
              marginTop: '40px',
              padding: '24px',
              background: '#F5F5F5',
              borderRadius: '8px'
            }}>
              <h3 style={{
                fontSize: '16px',
                fontWeight: '700',
                marginBottom: '12px',
                color: '#000000'
              }}>
                Description
              </h3>
              <p style={{
                fontSize: '13px',
                color: '#666',
                lineHeight: '1.6',
                margin: 0
              }}>
                {product.description}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
