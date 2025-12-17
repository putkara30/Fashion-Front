import { Link } from "wouter";
import { Product } from "@/lib/ace-data";
import { Badge } from "@/components/ui/badge";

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
          className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
        />
        
        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.isOnSale && (
            <Badge variant="destructive" className="rounded-none px-2 py-1 uppercase tracking-wide font-bold border-none text-[10px]">Sale</Badge>
          )}
          {product.isPreOrder && (
             <Badge variant="secondary" className="rounded-none px-2 py-1 uppercase tracking-wide font-bold border border-black bg-white text-black text-[10px]">Pre-Order</Badge>
          )}
        </div>

        {product.stock === 0 && !product.isPreOrder && (
          <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
             <span className="bg-black text-white px-3 py-1 text-xs font-bold uppercase tracking-widest">Out of Stock</span>
          </div>
        )}
      </div>
      
      <div className="space-y-1">
        <div className="flex justify-between items-start">
          <h3 className="font-bold text-sm uppercase tracking-wide group-hover:underline decoration-2 underline-offset-4 line-clamp-1">
            {product.name}
          </h3>
        </div>
        
        <div className="flex justify-between items-center text-sm">
          <div className="flex gap-2 items-center">
            {product.isOnSale && product.originalPrice ? (
              <>
                <span className="font-bold text-destructive">${product.price.toFixed(2)}</span>
                <span className="text-muted-foreground line-through text-xs">${product.originalPrice.toFixed(2)}</span>
              </>
            ) : (
              <span className="font-medium">${product.price.toFixed(2)}</span>
            )}
          </div>
          {product.rating > 0 && (
             <span className="text-xs text-muted-foreground">★ {product.rating} ({product.reviewCount})</span>
          )}
        </div>
      </div>
    </Link>
  );
}
