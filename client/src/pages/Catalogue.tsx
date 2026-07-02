import { useState, useMemo, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";
import { Search, ShoppingCart, ChevronDown } from "lucide-react";
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";

// Mock product data - replace with tRPC call
const MOCK_PRODUCTS = [
  {
    id: 1,
    name: "Whey Protein Isolate",
    brand: "Gorilla Gains",
    category: "Protein",
    price: 599,
    image: "https://via.placeholder.com/300x300?text=Whey+Protein",
    stock: 50,
    description: "Premium whey protein isolate with 25g protein per serving",
  },
  {
    id: 2,
    name: "BCAA Complex",
    brand: "Gorilla Gains",
    category: "Amino Acids",
    price: 399,
    image: "https://via.placeholder.com/300x300?text=BCAA",
    stock: 30,
    description: "Branched-chain amino acids for muscle recovery",
  },
  {
    id: 3,
    name: "Creatine Monohydrate",
    brand: "Gorilla Power",
    category: "Supplements",
    price: 299,
    image: "https://via.placeholder.com/300x300?text=Creatine",
    stock: 75,
    description: "Pure creatine monohydrate powder",
  },
  {
    id: 4,
    name: "Pre-Workout Energy",
    brand: "Gorilla Gains",
    category: "Pre-Workout",
    price: 449,
    image: "https://via.placeholder.com/300x300?text=Pre-Workout",
    stock: 40,
    description: "High-energy pre-workout formula",
  },
  {
    id: 5,
    name: "Multivitamin Complex",
    brand: "Gorilla Health",
    category: "Vitamins",
    price: 349,
    image: "https://via.placeholder.com/300x300?text=Multivitamin",
    stock: 60,
    description: "Complete daily multivitamin and mineral formula",
  },
  {
    id: 6,
    name: "Omega-3 Fish Oil",
    brand: "Gorilla Health",
    category: "Supplements",
    price: 279,
    image: "https://via.placeholder.com/300x300?text=Omega-3",
    stock: 45,
    description: "High-potency omega-3 fish oil supplement",
  },
];

const BRANDS = ["Gorilla Gains", "Gorilla Power", "Gorilla Health"];
const CATEGORIES = ["Protein", "Amino Acids", "Supplements", "Pre-Workout", "Vitamins"];

export default function Catalogue() {
  const { user, isAuthenticated } = useAuth();
  const [, navigate] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Redirect if not authenticated
  if (!isAuthenticated) {
    navigate("/");
    return null;
  }

  // Filter products
  const filteredProducts = useMemo(() => {
    return MOCK_PRODUCTS.filter(product => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesBrand = selectedBrands.length === 0 || selectedBrands.includes(product.brand);
      const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(product.category);

      return matchesSearch && matchesBrand && matchesCategory;
    });
  }, [searchQuery, selectedBrands, selectedCategories]);

  // Paginate
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const toggleBrand = (brand: string) => {
    setSelectedBrands(prev =>
      prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
    );
    setCurrentPage(1);
  };

  const toggleCategory = (category: string) => {
    setSelectedCategories(prev =>
      prev.includes(category) ? prev.filter(c => c !== category) : [...prev, category]
    );
    setCurrentPage(1);
  };

  const handleAddToQuote = (productId: number) => {
    // TODO: Add to quote builder
    console.log("Add product", productId, "to quote");
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="border-b border-border bg-card">
        <div className="container flex items-center justify-between py-4">
          <div className="text-2xl font-bold text-accent">Gorilla Gear</div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">{user?.email}</span>
            <Button variant="outline" size="sm">
              Quote Builder
            </Button>
          </div>
        </div>
      </nav>

      <main className="container py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold">Product Catalogue</h1>
          <p className="mt-2 text-muted-foreground">
            Browse our exclusive wholesale product selection
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-4">
          {/* Sidebar Filters */}
          <div className="md:col-span-1">
            <div className="sticky top-4 space-y-6 rounded-lg border border-border bg-card p-6">
              {/* Search */}
              <div>
                <Label htmlFor="search" className="mb-2 block">
                  Search Products
                </Label>
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="search"
                    placeholder="Search..."
                    value={searchQuery}
                    onChange={e => {
                      setSearchQuery(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="pl-10"
                  />
                </div>
              </div>

              {/* Brand Filter */}
              <div>
                <h3 className="mb-3 font-semibold">Brands</h3>
                <div className="space-y-2">
                  {BRANDS.map(brand => (
                    <div key={brand} className="flex items-center gap-2">
                      <Checkbox
                        id={`brand-${brand}`}
                        checked={selectedBrands.includes(brand)}
                        onCheckedChange={() => toggleBrand(brand)}
                      />
                      <Label htmlFor={`brand-${brand}`} className="cursor-pointer text-sm">
                        {brand}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Category Filter */}
              <div>
                <h3 className="mb-3 font-semibold">Categories</h3>
                <div className="space-y-2">
                  {CATEGORIES.map(category => (
                    <div key={category} className="flex items-center gap-2">
                      <Checkbox
                        id={`category-${category}`}
                        checked={selectedCategories.includes(category)}
                        onCheckedChange={() => toggleCategory(category)}
                      />
                      <Label htmlFor={`category-${category}`} className="cursor-pointer text-sm">
                        {category}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Clear Filters */}
              {(selectedBrands.length > 0 || selectedCategories.length > 0 || searchQuery) && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedBrands([]);
                    setSelectedCategories([]);
                    setCurrentPage(1);
                  }}
                  className="w-full"
                >
                  Clear Filters
                </Button>
              )}
            </div>
          </div>

          {/* Products Grid */}
          <div className="md:col-span-3">
            {paginatedProducts.length === 0 ? (
              <div className="rounded-lg border border-border bg-card p-12 text-center">
                <p className="text-lg text-muted-foreground">
                  No products found. Try adjusting your filters.
                </p>
              </div>
            ) : (
              <>
                <div className="mb-6 text-sm text-muted-foreground">
                  Showing {(currentPage - 1) * itemsPerPage + 1} to{" "}
                  {Math.min(currentPage * itemsPerPage, filteredProducts.length)} of{" "}
                  {filteredProducts.length} products
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {paginatedProducts.map(product => (
                    <Card key={product.id} className="border-border bg-card overflow-hidden hover:shadow-lg transition-shadow">
                      {/* Product Image with Lazy Loading */}
                      <LazyImage src={product.image} alt={product.name} />

                      {/* Product Info */}
                      <div className="p-4">
                        <p className="text-xs text-accent font-semibold">{product.brand}</p>
                        <h3 className="mt-1 font-semibold line-clamp-2">{product.name}</h3>
                        <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                          {product.description}
                        </p>

                        {/* Stock Status */}
                        <div className="mt-3 flex items-center justify-between">
                          <span className="text-xs text-muted-foreground">
                            {product.stock > 0 ? (
                              <span className="text-green-500">In Stock ({product.stock})</span>
                            ) : (
                              <span className="text-red-500">Out of Stock</span>
                            )}
                          </span>
                        </div>

                        {/* Price and Action */}
                        <div className="mt-4 flex items-center justify-between">
                          <span className="text-lg font-bold text-accent">
                            R{product.price.toFixed(2)}
                          </span>
                          <Button
                            size="sm"
                            className="bg-accent text-accent-foreground hover:bg-accent/90"
                            onClick={() => handleAddToQuote(product.id)}
                            disabled={product.stock === 0}
                          >
                            <ShoppingCart className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="mt-8 flex justify-center">
                    <Pagination>
                      <PaginationContent>
                        <PaginationItem>
                          <PaginationPrevious
                            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                            className={currentPage === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
                          />
                        </PaginationItem>

                        {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                          <PaginationItem key={page}>
                            <PaginationLink
                              onClick={() => setCurrentPage(page)}
                              isActive={page === currentPage}
                              className="cursor-pointer"
                            >
                              {page}
                            </PaginationLink>
                          </PaginationItem>
                        ))}

                        <PaginationItem>
                          <PaginationNext
                            onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                            className={currentPage === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
                          />
                        </PaginationItem>
                      </PaginationContent>
                    </Pagination>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

// Lazy-loading image component
function LazyImage({ src, alt }: { src: string; alt: string }) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setImageSrc(src);
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "50px" }
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => {
      if (imgRef.current) {
        observer.unobserve(imgRef.current);
      }
    };
  }, [src]);

  return (
    <div
      ref={imgRef}
      className="aspect-square overflow-hidden bg-muted"
    >
      {imageSrc ? (
        <img
          src={imageSrc}
          alt={alt}
          className={`h-full w-full object-cover transition-opacity duration-300 ${
            isLoaded ? "opacity-100" : "opacity-0"
          }`}
          onLoad={() => setIsLoaded(true)}
        />
      ) : (
        <div className="h-full w-full bg-gradient-to-br from-muted to-muted-foreground/20 animate-pulse" />
      )}
    </div>
  );
}
