import { Link, useLocation } from "wouter";
import { useStore } from "@/lib/store-context";
import { ShoppingBag, Search, Menu, X, User, BarChart } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";

export function Layout({ children }: { children: React.ReactNode }) {
  const { cart } = useStore();
  const [location, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setLocation(`/?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans text-foreground selection:bg-black selection:text-white">
      {/* Promo Banner */}
      <div className="bg-black text-white py-2 px-4 text-center text-xs font-bold uppercase tracking-widest">
        10% off your first purchase! Use code: FIRST10
      </div>

      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur-sm">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          
          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px]">
              <nav className="flex flex-col gap-6 mt-10">
                <Link href="/" className="text-xl font-bold uppercase">Shop</Link>
                <Link href="/?category=Hats" className="text-lg hover:text-muted-foreground ml-4">Hats</Link>
                <Link href="/?category=Dresses" className="text-lg hover:text-muted-foreground ml-4">Dresses</Link>
                <Link href="/?category=Bags" className="text-lg hover:text-muted-foreground ml-4">Bags</Link>
                <Link href="/?category=Tops" className="text-lg hover:text-muted-foreground ml-4">Tops</Link>
                <div className="h-px bg-border my-2"></div>
                <Link href="/orders" className="text-lg font-medium">Track Order</Link>
                <Link href="/admin" className="text-lg font-medium text-muted-foreground">Admin</Link>
              </nav>
            </SheetContent>
          </Sheet>

          {/* Logo */}
          <Link href="/" className="font-display text-4xl font-bold tracking-tighter hover:opacity-90 transition-opacity">
            ACE
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-bold uppercase tracking-wide">
            <Link href="/?category=Hats" className="hover:underline underline-offset-4 decoration-2">Hats</Link>
            <Link href="/?category=Dresses" className="hover:underline underline-offset-4 decoration-2">Dresses</Link>
            <Link href="/?category=Bags" className="hover:underline underline-offset-4 decoration-2">Bags</Link>
            <Link href="/?category=Tops" className="hover:underline underline-offset-4 decoration-2">Tops</Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 md:gap-6">
            <form onSubmit={handleSearch} className="hidden md:flex items-center relative group">
              <Input 
                type="search" 
                placeholder="SEARCH..." 
                className="w-[180px] focus:w-[240px] transition-all h-10 rounded-none border-2 border-transparent bg-secondary px-3 focus-visible:ring-0 focus-visible:border-black placeholder:text-muted-foreground/50 font-medium text-xs uppercase"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Search className="h-4 w-4 absolute right-3 text-muted-foreground pointer-events-none" />
            </form>

            <Link href="/orders" className="hidden md:block" title="Track Order">
              <User className="h-6 w-6 hover:scale-110 transition-transform" />
            </Link>

            <Link href="/cart" className="relative p-2 hover:scale-110 transition-transform">
              <ShoppingBag className="h-6 w-6" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 bg-black text-white text-[10px] flex items-center justify-center rounded-full font-bold border-2 border-white">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-black text-white pt-20 pb-10">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <h3 className="font-display text-3xl font-bold">ACE</h3>
            <p className="text-sm text-neutral-400 leading-relaxed max-w-xs">
              Defining modern streetwear through quality essentials and bold statements.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold uppercase tracking-wider mb-6 text-sm">Shop</h4>
            <ul className="space-y-3 text-sm text-neutral-400">
              <li><Link href="/?category=Hats" className="hover:text-white transition-colors">Hats</Link></li>
              <li><Link href="/?category=Dresses" className="hover:text-white transition-colors">Dresses</Link></li>
              <li><Link href="/?category=Bags" className="hover:text-white transition-colors">Bags</Link></li>
              <li><Link href="/?category=Tops" className="hover:text-white transition-colors">Tops</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-wider mb-6 text-sm">Help</h4>
            <ul className="space-y-3 text-sm text-neutral-400">
              <li><Link href="/orders" className="hover:text-white transition-colors">Track Order</Link></li>
              <li><Link href="/shipping-returns" className="hover:text-white transition-colors">Shipping & Returns</Link></li>
              <li><Link href="/size-guide" className="hover:text-white transition-colors">Size Guide</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-wider mb-6 text-sm">Admin</h4>
             <ul className="space-y-3 text-sm text-neutral-400">
              <li><Link href="/admin" className="hover:text-white transition-colors flex items-center gap-2">Manage Products</Link></li>
              <li><Link href="/reports" className="hover:text-white transition-colors flex items-center gap-2">Analytics Dashboard</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="container mx-auto px-4 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-neutral-500 font-medium">
          <p>&copy; 2024 ACE Store. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
