import { useState } from 'react';
import { useAuth } from '@/_core/hooks/useAuth';
import { useQuoteCart } from '@/hooks/useQuoteCart';
import { trpc } from '@/lib/trpc';
import { Search } from 'lucide-react';
import { useLocation } from 'wouter';

export default function Catalogue() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const { addItem } = useQuoteCart();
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

  const handleAddToQuote = (product: any) => {
    if (!user) {
      alert('Please log in to add products to your quote');
      return;
    }

    const quantity = prompt('Enter quantity:', '1');
    if (!quantity) return;

    const qty = parseInt(quantity);
    if (qty <= 0) {
      alert('Please enter a valid quantity');
      return;
    }

    const brandName = brands.find((b: any) => b.id === product.brandId)?.name || 'Unknown';

    addItem({
      productId: product.id,
      name: product.name,
      sku: product.sku,
      price: parseFloat(product.price),
      quantity: qty,
      brandId: product.brandId,
      brandName,
    });

    alert(`${product.name} added to quote!`);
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
            background: '#FAFAFA',
            padding: '24px',
            borderRadius: '8px',
            height: 'fit-content',
            position: 'sticky',
            top: '100px'
          }}>
            <h3 style={{ fontSize: '14px', fontWeight: '700', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              Filters
            </h3>

            {/* Category Filter */}
            <div style={{ marginBottom: '24px' }}>
              <label style={{ fontSize: '12px', fontWeight: '700', display: 'block', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                Category
              </label>
              <select
                value={selectedCategory || ''}
                onChange={(e) => setSelectedCategory(e.target.value ? parseInt(e.target.value) : null)}
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  border: '1px solid #DDD',
                  borderRadius: '4px',
                  fontSize: '14px',
                  backgroundColor: '#FFF'
                }}
              >
                <option value="">All Categories</option>
                {categories.map((cat: any) => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>

            {/* Brand Filter */}
            <div style={{ marginBottom: '24px' }}>
              <label style={{ fontSize: '12px', fontWeight: '700', display: 'block', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                Brand
              </label>
              <select
                value={selectedBrand || ''}
                onChange={(e) => setSelectedBrand(e.target.value ? parseInt(e.target.value) : null)}
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  border: '1px solid #DDD',
                  borderRadius: '4px',
                  fontSize: '14px',
                  backgroundColor: '#FFF'
                }}
              >
                <option value="">All Brands</option>
                {brands.map((brand: any) => (
                  <option key={brand.id} value={brand.id}>{brand.name}</option>
                ))}
              </select>
            </div>
          </div>

          {/* PRODUCTS SECTION */}
          <div>
            {/* SEARCH BAR */}
            <div style={{ marginBottom: '32px' }}>
              <div style={{ position: 'relative' }}>
                <Search style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#999', width: '20px', height: '20px' }} />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px 12px 12px 40px',
                    border: '1px solid #DDD',
                    borderRadius: '4px',
                    fontSize: '14px',
                    backgroundColor: '#FFF'
                  }}
                />
              </div>
            </div>

            {/* SORT OPTIONS */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <p style={{ fontSize: '14px', color: '#666' }}>
                {products.length} products found
              </p>
              <div style={{ display: 'flex', gap: '12px' }}>
                <button style={{
                  padding: '8px 16px',
                  backgroundColor: '#000',
                  color: '#FFF',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '12px',
                  fontWeight: '700'
                }}>
                  Featured
                </button>
                <button style={{
                  padding: '8px 16px',
                  backgroundColor: '#FFF',
                  color: '#000',
                  border: '1px solid #DDD',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '12px',
                  fontWeight: '700'
                }}>
                  Newest
                </button>
              </div>
            </div>

            {/* PRODUCTS GRID */}
            {isLoading ? (
              <div style={{ textAlign: 'center', padding: '40px' }}>
                <p>Loading products...</p>
              </div>
            ) : products.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '40px', backgroundColor: '#F5F5F5', borderRadius: '8px' }}>
                <p style={{ color: '#999' }}>No products found. Try adjusting your filters.</p>
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' }}>
                {products.map((product: any) => (
                  <div key={product.id} style={{
                    border: '1px solid #E0E0E0',
                    borderRadius: '8px',
                    overflow: 'hidden',
                    backgroundColor: '#FFF',
                    transition: 'box-shadow 0.2s',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                  }}
                  >
                    {/* Product Image Placeholder */}
                    <div style={{
                      height: '200px',
                      backgroundColor: '#F5F5F5',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#CCC',
                      fontSize: '14px'
                    }}>
                      Product Image
                    </div>

                    {/* Product Info */}
                    <div style={{ padding: '16px' }}>
                      <h4 style={{ fontSize: '14px', fontWeight: '700', marginBottom: '4px', color: '#000', minHeight: '40px' }}>
                        {product.name}
                      </h4>
                      <p style={{ fontSize: '12px', color: '#999', marginBottom: '12px' }}>
                        SKU: {product.sku}
                      </p>
                      <p style={{ fontSize: '12px', color: '#999', marginBottom: '12px' }}>
                        {product.stockQuantity > 0 ? `${product.stockQuantity} in stock` : 'Out of stock'}
                      </p>
                      <div style={{ marginBottom: '12px' }}>
                        <p style={{ fontSize: '12px', color: '#999', marginBottom: '4px' }}>WHOLESALE PRICE</p>
                        <p style={{ fontSize: '18px', fontWeight: '700', color: '#000' }}>
                          R{parseFloat(product.price).toFixed(2)}
                        </p>
                      </div>

                      {/* Add to Quote Button */}
                      <button
                        onClick={() => handleAddToQuote(product)}
                        disabled={product.stockQuantity === 0}
                        style={{
                          width: '100%',
                          padding: '10px',
                          backgroundColor: product.stockQuantity === 0 ? '#CCC' : '#000',
                          color: '#FFF',
                          border: 'none',
                          borderRadius: '4px',
                          cursor: product.stockQuantity === 0 ? 'not-allowed' : 'pointer',
                          fontSize: '12px',
                          fontWeight: '700',
                          textTransform: 'uppercase',
                          letterSpacing: '0.5px'
                        }}
                      >
                        {product.stockQuantity === 0 ? 'Out of Stock' : 'Add to Quote'}
                      </button>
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
