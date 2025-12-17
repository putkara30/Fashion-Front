import { Link } from "wouter";
import { Product } from "@/lib/products";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/product/${product.id}`} className="group block cursor-pointer">
      <div className="relative aspect-[3/4] overflow-hidden bg-secondary mb-4">
        <img 
          src={product.image} 
          alt={product.name}
          className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
        />
        {!product.inStock && (
          <div className="absolute top-2 right-2 bg-background/90 text-foreground text-[10px] font-bold px-2 py-1 uppercase tracking-wider">
            Sold Out
          </div>
        )}
        {product.isPreOrder && product.inStock && (
          <div className="absolute top-2 right-2 bg-accent/90 text-accent-foreground text-[10px] font-bold px-2 py-1 uppercase tracking-wider">
            Pre-Order
          </div>
        )}
        
        {/* Quick Add Overlay (Optional, keeping simple for now) */}
        <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex justify-center">
          <span className="text-white text-sm font-medium tracking-wide border-b border-white pb-0.5">View Details</span>
        </div>
      </div>
      
      <div className="space-y-1">
        <h3 className="font-medium text-sm text-foreground group-hover:text-muted-foreground transition-colors line-clamp-1">
          {product.name}
        </h3>
        <div className="flex justify-between items-center">
          <p className="text-sm text-muted-foreground">${product.price.toFixed(2)}</p>
          <div className="flex items-center gap-1">
             <span className="text-[10px] text-muted-foreground/70">★ {product.rating}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
