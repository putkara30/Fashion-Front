import { Layout } from "@/components/layout";
import { PRODUCTS } from "@/lib/products";
import { useRoute } from "wouter";
import { useState } from "react";
import { useCart } from "@/lib/cart-context";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Star, Truck, RefreshCw, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ProductPage() {
  const [match, params] = useRoute("/product/:id");
  const productId = params?.id ? parseInt(params.id) : null;
  const product = PRODUCTS.find((p) => p.id === productId);

  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<string>("");
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return <Layout><div className="text-center py-20">Product not found</div></Layout>;
  }

  // Set defaults if not selected yet
  if (!selectedSize && product.sizes.length > 0) setSelectedSize(product.sizes[0]);
  if (!selectedColor && product.colors.length > 0) setSelectedColor(product.colors[0]);

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedSize, selectedColor);
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
          
          {/* Image Gallery (Simple single image for prototype) */}
          <div className="bg-secondary aspect-[3/4] overflow-hidden">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover animate-in fade-in duration-700"
            />
          </div>

          {/* Product Details */}
          <div className="flex flex-col">
            <div className="mb-2 flex items-center gap-2">
               {!product.inStock && <span className="text-xs font-bold uppercase tracking-wider text-destructive border border-destructive px-2 py-0.5">Sold Out</span>}
               {product.isPreOrder && <span className="text-xs font-bold uppercase tracking-wider text-accent-foreground bg-accent px-2 py-0.5">Pre-Order</span>}
            </div>
            
            <h1 className="text-3xl md:text-4xl font-serif font-medium mb-4">{product.name}</h1>
            
            <div className="flex items-center gap-4 mb-6">
              <p className="text-2xl font-light">${product.price.toFixed(2)}</p>
              <div className="flex items-center text-yellow-500 text-sm">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={cn("h-4 w-4 fill-current", i >= Math.floor(product.rating) && "text-muted-foreground/30 fill-transparent")} />
                ))}
                <span className="text-muted-foreground ml-2 text-xs">({product.reviewCount} reviews)</span>
              </div>
            </div>

            <p className="text-muted-foreground mb-8 leading-relaxed">
              {product.description}
            </p>

            <div className="space-y-6 mb-8 border-t border-b py-8">
              {/* Color Selection */}
              <div>
                <span className="text-sm font-medium mb-3 block">Color: <span className="text-muted-foreground font-normal">{selectedColor}</span></span>
                <div className="flex gap-3">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={cn(
                        "h-8 px-4 border text-sm transition-all",
                        selectedColor === color 
                          ? "border-foreground bg-foreground text-background" 
                          : "border-input hover:border-foreground/50"
                      )}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selection */}
              <div>
                <span className="text-sm font-medium mb-3 block">Size: <span className="text-muted-foreground font-normal">{selectedSize}</span></span>
                <div className="flex gap-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={cn(
                        "h-10 w-10 border text-sm flex items-center justify-center transition-all",
                        selectedSize === size 
                          ? "border-foreground bg-foreground text-background" 
                          : "border-input hover:border-foreground/50"
                      )}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-4 mb-8">
               <div className="flex items-center border border-input w-32">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-12 flex items-center justify-center hover:bg-secondary transition-colors"
                  >
                    -
                  </button>
                  <span className="flex-1 text-center font-medium">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-12 flex items-center justify-center hover:bg-secondary transition-colors"
                  >
                    +
                  </button>
               </div>
               <Button 
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className="flex-1 h-12 rounded-none text-base"
              >
                {product.inStock ? "Add to Cart" : "Out of Stock"}
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground mb-12">
               <div className="flex items-center gap-2">
                 <Truck className="h-4 w-4" />
                 <span>Free shipping over $150</span>
               </div>
               <div className="flex items-center gap-2">
                 <RefreshCw className="h-4 w-4" />
                 <span>30-day returns</span>
               </div>
            </div>

            <Tabs defaultValue="details">
              <TabsList className="w-full justify-start rounded-none bg-transparent border-b h-auto p-0 mb-6">
                <TabsTrigger value="details" className="rounded-none border-b-2 border-transparent data-[state=active]:border-foreground data-[state=active]:bg-transparent data-[state=active]:shadow-none px-0 py-3 mr-8">Details</TabsTrigger>
                <TabsTrigger value="reviews" className="rounded-none border-b-2 border-transparent data-[state=active]:border-foreground data-[state=active]:bg-transparent data-[state=active]:shadow-none px-0 py-3">Reviews</TabsTrigger>
              </TabsList>
              <TabsContent value="details" className="text-sm text-muted-foreground leading-relaxed space-y-4">
                <p>Designed for the modern wardrobe, this piece combines versatility with uncompromising quality. Made from ethically sourced materials and crafted in our sustainable ateliers.</p>
                <ul className="list-disc list-inside space-y-1 ml-2">
                   <li>Premium fabric construction</li>
                   <li>True to size fit</li>
                   <li>Machine washable (delicate cycle)</li>
                </ul>
              </TabsContent>
              <TabsContent value="reviews" className="space-y-6">
                <div className="border-b pb-6">
                   <div className="flex items-center justify-between mb-2">
                      <span className="font-medium">Sarah J.</span>
                      <span className="text-xs text-muted-foreground">2 weeks ago</span>
                   </div>
                   <div className="flex text-yellow-500 mb-2 h-3 w-3"><Star className="fill-current h-3 w-3" /><Star className="fill-current h-3 w-3" /><Star className="fill-current h-3 w-3" /><Star className="fill-current h-3 w-3" /><Star className="fill-current h-3 w-3" /></div>
                   <p className="text-sm text-muted-foreground">Absolutely love this! The quality is amazing and it fits perfectly.</p>
                </div>
                <div className="border-b pb-6">
                   <div className="flex items-center justify-between mb-2">
                      <span className="font-medium">Emily R.</span>
                      <span className="text-xs text-muted-foreground">1 month ago</span>
                   </div>
                   <div className="flex text-yellow-500 mb-2 h-3 w-3"><Star className="fill-current h-3 w-3" /><Star className="fill-current h-3 w-3" /><Star className="fill-current h-3 w-3" /><Star className="fill-current h-3 w-3" /><Star className="h-3 w-3" /></div>
                   <p className="text-sm text-muted-foreground">Great staple piece. Slightly looser fit than expected but still looks chic.</p>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </Layout>
  );
}
