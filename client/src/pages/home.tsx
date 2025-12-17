import { Layout } from "@/components/layout";
import { ProductCard } from "@/components/product-card";
import { PRODUCTS, Product } from "@/lib/products";
import { useLocation } from "wouter";
import { useState, useEffect, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Filter, X } from "lucide-react";
import generatedImage from '@assets/generated_images/minimalist_fashion_store_hero_banner.png';

export default function Home() {
  const [location] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  const initialCategory = searchParams.get("category") || "All";
  const initialSearch = searchParams.get("search") || "";

  const [category, setCategory] = useState(initialCategory);
  const [search, setSearch] = useState(initialSearch);
  const [priceRange, setPriceRange] = useState([0, 300]);
  const [sortBy, setSortBy] = useState("newest");
  const [showInStockOnly, setShowInStockOnly] = useState(false);

  // Sync state with URL if it changes externally
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get("category");
    const q = params.get("search");
    if (cat) setCategory(cat);
    if (q) setSearch(q);
  }, [location]);

  const filteredProducts = useMemo(() => {
    let result = [...PRODUCTS];

    // Filter by Category
    if (category !== "All") {
      result = result.filter((p) => p.category === category);
    }

    // Filter by Search (Name or Tags)
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) => 
          p.name.toLowerCase().includes(q) || 
          p.tags.some(tag => tag.toLowerCase().includes(q))
      );
    }

    // Filter by Price
    result = result.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);

    // Filter by Stock
    if (showInStockOnly) {
      result = result.filter((p) => p.inStock);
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
      case "newest":
      default:
        result.sort((a, b) => new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime());
        break;
    }

    return result;
  }, [category, search, priceRange, sortBy, showInStockOnly]);

  const categories = ["All", "Hats", "Dresses", "Bags", "Tops"];

  return (
    <Layout>
      {/* Hero Section (Only show on 'All' or no search) */}
      {category === "All" && !search && (
        <div className="relative h-[60vh] md:h-[70vh] w-full bg-secondary overflow-hidden mb-12">
          <img 
            src={generatedImage} 
            alt="New Collection" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/10 flex flex-col items-center justify-center text-center p-4">
            <h1 className="text-4xl md:text-6xl font-serif text-white tracking-wide mb-4 drop-shadow-md animate-in fade-in slide-in-from-bottom-4 duration-1000">The Summer Edit</h1>
            <p className="text-white/90 text-lg mb-8 max-w-md drop-shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200">
              Effortless essentials for the modern muse.
            </p>
            <Button 
              className="bg-white text-black hover:bg-white/90 rounded-none h-12 px-8 text-base animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300"
              onClick={() => {
                const element = document.getElementById("shop-grid");
                element?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Explore Collection
            </Button>
          </div>
        </div>
      )}

      <div id="shop-grid" className="container mx-auto px-4 py-8 md:py-16">
        <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
          <div>
            <h2 className="text-2xl font-serif font-medium">{category === "All" ? "Shop All" : category}</h2>
            <p className="text-muted-foreground text-sm mt-1">{filteredProducts.length} items</p>
          </div>

          <div className="flex items-center gap-4 w-full md:w-auto">
            {/* Mobile Filter */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="md:hidden flex-1 rounded-none gap-2">
                  <Filter className="h-4 w-4" /> Filters
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <SheetHeader>
                  <SheetTitle>Filters</SheetTitle>
                </SheetHeader>
                <div className="py-8 space-y-8">
                   {/* Mobile Filters Content - Reusing Logic */}
                   <div className="space-y-4">
                      <h4 className="font-medium">Category</h4>
                      <div className="flex flex-wrap gap-2">
                        {categories.map((c) => (
                          <button
                            key={c}
                            onClick={() => setCategory(c)}
                            className={`text-sm px-3 py-1 border transition-colors ${category === c ? 'bg-primary text-primary-foreground border-primary' : 'border-input hover:border-primary'}`}
                          >
                            {c}
                          </button>
                        ))}
                      </div>
                   </div>
                   <div className="space-y-4">
                      <h4 className="font-medium">Price Range (${priceRange[0]} - ${priceRange[1]})</h4>
                      <Slider 
                        defaultValue={[0, 300]} 
                        max={500} 
                        step={10} 
                        value={priceRange}
                        onValueChange={setPriceRange}
                      />
                   </div>
                   <div className="flex items-center space-x-2">
                      <Checkbox id="stock-mobile" checked={showInStockOnly} onCheckedChange={(c) => setShowInStockOnly(c as boolean)} />
                      <label htmlFor="stock-mobile" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                        In Stock Only
                      </label>
                   </div>
                </div>
              </SheetContent>
            </Sheet>

            {/* Desktop Sort */}
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[180px] rounded-none bg-background">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest Arrivals</SelectItem>
                <SelectItem value="popularity">Best Sellers</SelectItem>
                <SelectItem value="price-asc">Price: Low to High</SelectItem>
                <SelectItem value="price-desc">Price: High to Low</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Desktop Sidebar Filters */}
          <aside className="hidden md:block space-y-8 sticky top-24 h-fit">
            <div>
              <h3 className="font-medium mb-4 border-b pb-2">Categories</h3>
              <ul className="space-y-2">
                {categories.map((c) => (
                  <li key={c}>
                    <button 
                      onClick={() => setCategory(c)}
                      className={`text-sm hover:underline underline-offset-4 transition-all ${category === c ? 'font-bold' : 'text-muted-foreground'}`}
                    >
                      {c}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-medium mb-4 border-b pb-2">Price</h3>
              <div className="px-1 pt-2">
                <Slider 
                  defaultValue={[0, 300]} 
                  max={500} 
                  step={10} 
                  value={priceRange}
                  onValueChange={setPriceRange}
                  className="mb-4"
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>${priceRange[0]}</span>
                  <span>${priceRange[1]}+</span>
                </div>
              </div>
            </div>

             <div>
              <h3 className="font-medium mb-4 border-b pb-2">Availability</h3>
              <div className="flex items-center space-x-2">
                <Checkbox id="stock-desktop" checked={showInStockOnly} onCheckedChange={(c) => setShowInStockOnly(c as boolean)} />
                <label htmlFor="stock-desktop" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                  In Stock Only
                </label>
              </div>
            </div>

            {(category !== "All" || search || priceRange[0] > 0 || priceRange[1] < 300 || showInStockOnly) && (
              <Button 
                variant="ghost" 
                size="sm" 
                className="w-full text-xs text-muted-foreground hover:text-foreground"
                onClick={() => {
                  setCategory("All");
                  setSearch("");
                  setPriceRange([0, 300]);
                  setShowInStockOnly(false);
                }}
              >
                Clear all filters
              </Button>
            )}
          </aside>

          {/* Product Grid */}
          <div className="md:col-span-3">
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="py-20 text-center">
                <p className="text-muted-foreground text-lg">No products found matching your criteria.</p>
                <Button variant="link" onClick={() => {
                   setCategory("All");
                   setSearch("");
                   setPriceRange([0, 300]);
                }}>
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
