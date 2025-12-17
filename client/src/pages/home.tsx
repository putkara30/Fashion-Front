import { Layout } from "@/components/layout";
import { ProductCard } from "@/components/product-card";
import { useStore } from "@/lib/store-context";
import { useLocation } from "wouter";
import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Checkbox } from "@/components/ui/checkbox";
import { Filter } from "lucide-react";

export default function Home() {
  const { products } = useStore();
  const [location] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  const initialCategory = searchParams.get("category") || "All";
  const initialSearch = searchParams.get("search") || "";

  const [category, setCategory] = useState(initialCategory);
  const [showSaleOnly, setShowSaleOnly] = useState(false);
  const [showInStockOnly, setShowInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState("newest");

  // Sync state with URL
  useMemo(() => {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get("category");
    if (cat) setCategory(cat);
  }, [location]);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Filter by Category
    if (category !== "All") {
      result = result.filter((p) => p.category === category);
    }

    // Filter by Search
    if (initialSearch) {
      const q = initialSearch.toLowerCase();
      result = result.filter(
        (p) => 
          p.name.toLowerCase().includes(q) || 
          p.tags.some(tag => tag.toLowerCase().includes(q))
      );
    }

    // Filter by Sale
    if (showSaleOnly) {
      result = result.filter((p) => p.isOnSale);
    }

    // Filter by Stock
    if (showInStockOnly) {
      result = result.filter((p) => p.stock > 0);
    }

    // Sorting
    switch (sortBy) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "popularity":
        result.sort((a, b) => b.popularity - a.popularity);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
      default:
        result.sort((a, b) => new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime());
        break;
    }

    return result;
  }, [products, category, initialSearch, showSaleOnly, showInStockOnly, sortBy]);

  const categories = ["All", "Hats", "Dresses", "Bags", "Tops"];

  return (
    <Layout>
      {/* Search Header */}
      {initialSearch && (
        <div className="bg-secondary py-8 border-b">
          <div className="container mx-auto px-4">
            <h1 className="text-2xl font-bold uppercase mb-2">Search Results: "{initialSearch}"</h1>
            <p className="text-muted-foreground">{filteredProducts.length} items found</p>
          </div>
        </div>
      )}

      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
          <div className="flex items-center gap-4 w-full md:w-auto">
            {/* Filter Sheet (Mobile & Desktop Trigger) */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="rounded-none gap-2 border-2 font-bold uppercase w-full md:w-auto">
                  <Filter className="h-4 w-4" /> Filter
                </Button>
              </SheetTrigger>
              <SheetContent side="left">
                <SheetHeader>
                  <SheetTitle className="font-bold uppercase text-2xl mb-6">Filters</SheetTitle>
                </SheetHeader>
                <div className="space-y-8">
                   <div className="space-y-4">
                      <h4 className="font-bold uppercase text-sm">Category</h4>
                      <div className="flex flex-col gap-2">
                        {categories.map((c) => (
                          <button
                            key={c}
                            onClick={() => setCategory(c)}
                            className={`text-left text-lg hover:underline underline-offset-4 ${category === c ? 'font-bold' : 'text-muted-foreground'}`}
                          >
                            {c}
                          </button>
                        ))}
                      </div>
                   </div>

                   <div className="space-y-4">
                      <h4 className="font-bold uppercase text-sm">Status</h4>
                      <div className="space-y-4">
                        <div className="flex items-center space-x-2">
                          <Checkbox id="sale" checked={showSaleOnly} onCheckedChange={(c) => setShowSaleOnly(c as boolean)} />
                          <label htmlFor="sale" className="text-sm font-medium leading-none cursor-pointer">
                            On Sale Only
                          </label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Checkbox id="stock" checked={showInStockOnly} onCheckedChange={(c) => setShowInStockOnly(c as boolean)} />
                          <label htmlFor="stock" className="text-sm font-medium leading-none cursor-pointer">
                            In Stock Only
                          </label>
                        </div>
                      </div>
                   </div>

                   <Button 
                    variant="default" 
                    className="w-full rounded-none"
                    onClick={() => {
                       setCategory("All");
                       setShowSaleOnly(false);
                       setShowInStockOnly(false);
                    }}
                   >
                     Reset Filters
                   </Button>
                </div>
              </SheetContent>
            </Sheet>

            {/* Sort */}
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[200px] rounded-none border-2 font-bold uppercase">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest Arrivals</SelectItem>
                <SelectItem value="price-asc">Price: Low to High</SelectItem>
                <SelectItem value="price-desc">Price: High to Low</SelectItem>
                <SelectItem value="popularity">Popularity</SelectItem>
                <SelectItem value="rating">Highest Rated</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="py-32 text-center bg-secondary/30">
            <h3 className="text-xl font-bold uppercase mb-2">No products found</h3>
            <p className="text-muted-foreground mb-6">Try adjusting your search or filters.</p>
            <Button variant="outline" className="rounded-none border-2 border-black font-bold" onClick={() => {
                setCategory("All");
                setShowSaleOnly(false);
                setShowInStockOnly(false);
            }}>
              Clear All Filters
            </Button>
          </div>
        )}
      </div>
    </Layout>
  );
}
