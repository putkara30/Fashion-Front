import { Link, useLocation } from "wouter";
import { useCart } from "@/lib/cart-context";
import { ShoppingBag, Search, Menu, X, Instagram, Twitter, Facebook } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";

export function Layout({ children }: { children: React.ReactNode }) {
  const { cartCount } = useCart();
  const [location, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setLocation(`/?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans text-foreground selection:bg-accent selection:text-accent-foreground">
      {/* Promo Banner */}
      <div className="bg-primary text-primary-foreground py-2 px-4 text-center text-xs font-medium tracking-wide">
        Get 10% off your first order with code: FIRST10
      </div>

      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          
          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] sm:w-[400px]">
              <nav className="flex flex-col gap-4 mt-8">
                <Link href="/" className="text-lg font-medium hover:text-muted-foreground transition-colors">Home</Link>
                <Link href="/?category=Hats" className="text-lg font-medium hover:text-muted-foreground transition-colors">Hats</Link>
                <Link href="/?category=Dresses" className="text-lg font-medium hover:text-muted-foreground transition-colors">Dresses</Link>
                <Link href="/?category=Bags" className="text-lg font-medium hover:text-muted-foreground transition-colors">Bags</Link>
                <Link href="/?category=Tops" className="text-lg font-medium hover:text-muted-foreground transition-colors">Tops</Link>
                <Link href="/about" className="text-lg font-medium hover:text-muted-foreground transition-colors">About</Link>
              </nav>
            </SheetContent>
          </Sheet>

          {/* Logo */}
          <Link href="/" className="font-serif text-2xl font-bold tracking-tight">
            LUMIÈRE
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <Link href="/" className="hover:text-muted-foreground transition-colors">Shop All</Link>
            <Link href="/about" className="hover:text-muted-foreground transition-colors">About</Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 md:gap-4">
            <form onSubmit={handleSearch} className="hidden md:flex items-center relative">
              <Input 
                type="search" 
                placeholder="Search..." 
                className="w-[200px] h-9 rounded-none border-0 border-b border-input bg-transparent px-0 focus-visible:ring-0 focus-visible:border-primary placeholder:text-muted-foreground/50 transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Search className="h-4 w-4 absolute right-0 text-muted-foreground" />
            </form>

            <Link href="/cart" className="relative p-2 hover:opacity-70 transition-opacity">
              <ShoppingBag className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 h-4 w-4 bg-primary text-primary-foreground text-[10px] flex items-center justify-center rounded-full font-bold">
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
      <footer className="bg-secondary text-secondary-foreground pt-16 pb-8 border-t">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <h3 className="font-serif text-lg font-semibold">LUMIÈRE</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Curated essentials for the modern minimalist. Quality, sustainability, and timeless design.
            </p>
          </div>
          
          <div>
            <h4 className="font-medium mb-4">Shop</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/?category=Hats" className="hover:text-foreground transition-colors">Hats</Link></li>
              <li><Link href="/?category=Dresses" className="hover:text-foreground transition-colors">Dresses</Link></li>
              <li><Link href="/?category=Bags" className="hover:text-foreground transition-colors">Bags</Link></li>
              <li><Link href="/?category=Tops" className="hover:text-foreground transition-colors">Tops</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/about" className="hover:text-foreground transition-colors">About Us</Link></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Sustainability</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Returns</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium mb-4">Connect</h4>
            <div className="flex gap-4 text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors"><Instagram className="h-5 w-5" /></a>
              <a href="#" className="hover:text-foreground transition-colors"><Twitter className="h-5 w-5" /></a>
              <a href="#" className="hover:text-foreground transition-colors"><Facebook className="h-5 w-5" /></a>
            </div>
            <div className="mt-6">
              <p className="text-sm font-medium mb-2">Subscribe to our newsletter</p>
              <div className="flex gap-2">
                <Input placeholder="Email address" className="bg-background rounded-none border-input focus-visible:ring-0" />
                <Button variant="outline" className="rounded-none border-primary hover:bg-primary hover:text-primary-foreground">Join</Button>
              </div>
            </div>
          </div>
        </div>
        
        <div className="container mx-auto px-4 pt-8 border-t border-secondary-foreground/10 text-center text-xs text-muted-foreground">
          <p>&copy; 2024 Lumière Store. All rights reserved. This is a prototype.</p>
        </div>
      </footer>
    </div>
  );
}
