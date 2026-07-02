import { useState } from 'react';
import { useAuth } from '@/_core/hooks/useAuth';
import { trpc } from '@/lib/trpc';
import { Search, ShoppingCart } from 'lucide-react';
import { useLocation } from 'wouter';

export default function Catalogue() {
  const { isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [selectedBrand, setSelectedBrand] = useState<number | null>(null);

  // Fetch categories, brands, and products
  const { data: categories = [], isLoading: categoriesLoading } = trpc.catalogue.getCategories.useQuery();
  const { data: brands = [], isLoading: brandsLoading } = trpc.catalogue.getBrands.useQuery();
  const { data: products = [], isLoading: productsLoading } = trpc.catalogue.getProducts.useQuery({
    search: searchQuery || undefined,
    categoryId: selectedCategory || undefined,
    brandId: selectedBrand || undefined,
    limit: 50,
  });

  const addToQuoteMutation = trpc.quote.create.useMutation({
    onSuccess: () => {
      alert('Product added to quote! Redirecting to quote builder...');
      setLocation('/quote-builder');
    },
    onError: (error) => {
      alert(`Error: ${error.message}`);
    },
  });

  const handleAddToQuote = (productId: number, price: string) => {
    if (!isAuthenticated) {
      alert('Please log in to add products to your quote');
      return;
    }

    const quantity = prompt('Enter quantity:', '1');
    if (!quantity) return;

    addToQuoteMutation.mutate({
      items: [
        {
          productId,
          quantity: parseInt(quantity),
          unitPrice: parseFloat(price),
        },
      ],
    }, {
      onSuccess: () => {
        setLocation('/quote-builder');
      },
    });
  };

  const isLoading = categoriesLoading || brandsLoading || productsLoading;

  return (
    <div style={{ background: '#FFFFFF', minHeight: '100vh', paddingTop: '72px' }}>
      {/* HEADER */}
      <div style={{
        background: '#F5F5F5',
        borderBottom: '1px solid #E0E0E0',
        padding: '32px 24px'
      }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <h1 style={{ fontSize: '36px', fontWeight: '700', marginBottom: '8px', color: '#000000' }}>
            Product Catalogue
          </h1>
          <p style={{ fontSize: '14px', color: '#999999' }}>
            Browse our premium product selection and build your quote
          </p>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '32px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: '32px' }}>
          {/* SIDEBAR FILTERS */}
          <div style={{
            background: '#F5F5F5',
            borderRadius: '8px',
            padding: '20px',
            height: 'fit-content',
            border: '1px solid #E0E0E0'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '16px'
            }}>
              <h3 style={{ fontSize: '14px', fontWeight: '700', color: '#000000', letterSpacing: '0.5px' }}>
                FILTERS
              </h3>
            </div>

            {/* CATEGORY FILTER */}
            <div style={{ marginBottom: '24px' }}>
              <label style={{
                display: 'block',
                fontSize: '12px',
                fontWeight: '600',
                color: '#000000',
                marginBottom: '8px',
                letterSpacing: '0.5px'
              }}>
                CATEGORY
              </label>
              <select
                value={selectedCategory || ''}
                onChange={(e) => setSelectedCategory(e.target.value ? parseInt(e.target.value) : null)}
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  background: '#FFFFFF',
                  border: '1px solid #E0E0E0',
                  borderRadius: '4px',
                  fontSize: '13px',
                  color: '#000000',
                  cursor: 'pointer'
                }}
              >
                <option value="">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            {/* BRAND FILTER */}
            <div>
              <label style={{
                display: 'block',
                fontSize: '12px',
                fontWeight: '600',
                color: '#000000',
                marginBottom: '8px',
                letterSpacing: '0.5px'
              }}>
                BRAND
              </label>
              <select
                value={selectedBrand || ''}
                onChange={(e) => setSelectedBrand(e.target.value ? parseInt(e.target.value) : null)}
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  background: '#FFFFFF',
                  border: '1px solid #E0E0E0',
                  borderRadius: '4px',
                  fontSize: '13px',
                  color: '#000000',
                  cursor: 'pointer'
                }}
              >
                <option value="">All Brands</option>
                {brands.map((brand) => (
                  <option key={brand.id} value={brand.id}>
                    {brand.name}
                  </option>
                ))}
              </select>
            </div>

            {/* CLEAR FILTERS */}
            {(selectedCategory || selectedBrand || searchQuery) && (
              <button
                onClick={() => {
                  setSelectedCategory(null);
                  setSelectedBrand(null);
                  setSearchQuery('');
                }}
                style={{
                  width: '100%',
                  marginTop: '16px',
                  padding: '8px 12px',
                  background: '#FFFFFF',
                  border: '1px solid #E0E0E0',
                  borderRadius: '4px',
                  fontSize: '12px',
                  fontWeight: '600',
                  color: '#000000',
                  cursor: 'pointer',
                  letterSpacing: '0.5px'
                }}
              >
                CLEAR FILTERS
              </button>
            )}
          </div>

          {/* MAIN CONTENT */}
          <div>
            {/* SEARCH BAR */}
            <div style={{ marginBottom: '24px' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                background: '#F5F5F5',
                border: '1px solid #E0E0E0',
                borderRadius: '8px',
                padding: '12px 16px'
              }}>
                <Search size={18} style={{ color: '#999999' }} />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{
                    flex: 1,
                    background: 'none',
                    border: 'none',
                    outline: 'none',
                    fontSize: '14px',
                    color: '#000000'
                  }}
                />
              </div>
            </div>

            {/* RESULTS COUNT */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '24px'
            }}>
              <p style={{ fontSize: '13px', color: '#999999' }}>
                {isLoading ? 'Loading...' : `${products.length} products found`}
              </p>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button style={{
                  padding: '6px 12px',
                  background: '#000000',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '4px',
                  fontSize: '12px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  letterSpacing: '0.5px'
                }}>
                  FEATURED
                </button>
                <button style={{
                  padding: '6px 12px',
                  background: '#FFFFFF',
                  color: '#000000',
                  border: '1px solid #E0E0E0',
                  borderRadius: '4px',
                  fontSize: '12px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  letterSpacing: '0.5px'
                }}>
                  NEWEST
                </button>
              </div>
            </div>

            {/* PRODUCT GRID */}
            {isLoading ? (
              <div style={{ textAlign: 'center', padding: '40px' }}>
                <p style={{ color: '#999999' }}>Loading products...</p>
              </div>
            ) : products.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '40px' }}>
                <p style={{ color: '#999999' }}>No products found. Try adjusting your filters.</p>
              </div>
            ) : (
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
                gap: '20px'
              }}>
                {products.map((product) => (
                  <div
                    key={product.id}
                    style={{
                      background: '#FFFFFF',
                      border: '1px solid #E0E0E0',
                      borderRadius: '8px',
                      overflow: 'hidden',
                      transition: 'all 200ms'
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
                      (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)';
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                      (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                    }}
                  >
                    {/* PRODUCT IMAGE */}
                    <div style={{
                      height: '180px',
                      background: '#F5F5F5',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      borderBottom: '1px solid #E0E0E0'
                    }}>
                      <div style={{ textAlign: 'center' }}>
                        <ShoppingCart size={32} style={{ color: '#CCCCCC', margin: '0 auto 8px' }} />
                        <p style={{ fontSize: '12px', color: '#999999' }}>Product Image</p>
                      </div>
                    </div>

                    {/* PRODUCT INFO */}
                    <div style={{ padding: '16px' }}>
                      <h4 style={{
                        fontSize: '13px',
                        fontWeight: '700',
                        marginBottom: '4px',
                        color: '#000000',
                        lineHeight: '1.4',
                        minHeight: '32px'
                      }}>
                        {product.name}
                      </h4>

                      <p style={{
                        fontSize: '12px',
                        color: '#999999',
                        marginBottom: '8px'
                      }}>
                        SKU: {product.sku}
                      </p>

                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: '12px'
                      }}>
                        <div>
                          <p style={{
                            fontSize: '11px',
                            color: '#999999',
                            marginBottom: '2px'
                          }}>
                            WHOLESALE PRICE
                          </p>
                          <p style={{
                            fontSize: '18px',
                            fontWeight: '700',
                            color: '#000000'
                          }}>
                            R{parseFloat(product.price).toFixed(2)}
                          </p>
                        </div>
                        <div style={{
                          textAlign: 'right',
                          fontSize: '11px',
                          color: '#999999'
                        }}>
                          <p>{product.stockQuantity} in stock</p>
                        </div>
                      </div>

                      {/* ADD TO QUOTE BUTTON */}
                      <button
                        onClick={() => handleAddToQuote(product.id, String(product.price))}
                        disabled={addToQuoteMutation.isPending}
                        style={{
                          width: '100%',
                          padding: '10px',
                          background: isAuthenticated ? '#000000' : '#CCCCCC',
                          color: '#FFFFFF',
                          border: 'none',
                          borderRadius: '4px',
                          fontSize: '12px',
                          fontWeight: '600',
                          cursor: isAuthenticated ? 'pointer' : 'not-allowed',
                          letterSpacing: '0.5px',
                          transition: 'all 200ms'
                        }}
                        onMouseEnter={(e) => {
                          if (isAuthenticated) {
                            (e.currentTarget as HTMLElement).style.background = '#333333';
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (isAuthenticated) {
                            (e.currentTarget as HTMLElement).style.background = '#000000';
                          }
                        }}
                      >
                        {addToQuoteMutation.isPending ? 'ADDING...' : 'ADD TO QUOTE'}
                      </button>

                      {!isAuthenticated && (
                        <p style={{
                          fontSize: '11px',
                          color: '#999999',
                          marginTop: '8px',
                          textAlign: 'center'
                        }}>
                          Log in to add to quote
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
