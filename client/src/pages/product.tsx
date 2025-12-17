import { Layout } from "@/components/layout";
import { useStore } from "@/lib/store-context";
import { useRoute } from "wouter";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Star, Truck, Check, AlertCircle, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

export default function ProductPage() {
  const [match, params] = useRoute("/product/:id");
  const { products, addToCart, addReview, getProductReviews } = useStore();
  const product = products.find((p) => p.id === params?.id);

  const [selectedSize, setSelectedSize] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<string>("");
  const [quantity, setQuantity] = useState(1);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewText, setReviewText] = useState("");

  if (!product) {
    return <Layout><div className="text-center py-20 font-bold uppercase">Product not found</div></Layout>;
  }

  // Set defaults
  if (!selectedSize && product.sizes.length > 0) setSelectedSize(product.sizes[0]);
  if (!selectedColor && product.colors.length > 0) setSelectedColor(product.colors[0]);

  const reviews = getProductReviews(product.id);

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedSize, selectedColor);
  };

  const handleSubmitReview = () => {
    if (!reviewText.trim()) return;
    addReview({
      id: Math.random().toString(36).substr(2, 9),
      productId: product.id,
      userName: "Guest User", // Mock
      rating: reviewRating,
      date: new Date().toISOString().split('T')[0],
      text: reviewText,
      verified: true // Mock verified purchase
    });
    setReviewText("");
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
          
          {/* Image */}
          <div className="bg-secondary aspect-[3/4] relative">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
            {product.isOnSale && (
              <Badge variant="destructive" className="absolute top-4 left-4 rounded-none px-3 py-1.5 uppercase tracking-wide font-bold border-none text-xs">On Sale</Badge>
            )}
          </div>

          {/* Details */}
          <div>
            <div className="mb-4">
               <h1 className="text-4xl font-display font-bold uppercase mb-2">{product.name}</h1>
               <div className="flex items-center gap-4 text-sm">
                 <div className="flex items-center text-yellow-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={cn("h-4 w-4 fill-current", i >= Math.floor(product.rating) && "text-muted-foreground/30 fill-transparent")} />
                    ))}
                 </div>
                 <span className="text-muted-foreground underline decoration-muted-foreground/50 underline-offset-4">{product.reviewCount} Reviews</span>
               </div>
            </div>
            
            <div className="text-2xl font-bold mb-6 flex gap-3 items-center">
               {product.isOnSale && product.originalPrice ? (
                <>
                  <span className="text-destructive">${product.price.toFixed(2)}</span>
                  <span className="text-muted-foreground line-through text-lg font-normal">${product.originalPrice.toFixed(2)}</span>
                </>
              ) : (
                <span>${product.price.toFixed(2)}</span>
              )}
            </div>

            <p className="text-muted-foreground mb-8 leading-relaxed max-w-md">
              {product.description}
            </p>

            {/* Stock Status */}
            <div className="mb-8 p-3 bg-secondary/30 border border-border inline-block min-w-[200px]">
               {product.stock > 10 ? (
                 <div className="flex items-center gap-2 text-green-600 font-bold text-sm uppercase">
                    <Check className="h-4 w-4" /> In Stock ({product.stock} items)
                 </div>
               ) : product.stock > 0 ? (
                 <div className="flex items-center gap-2 text-orange-600 font-bold text-sm uppercase">
                    <AlertCircle className="h-4 w-4" /> Low Stock ({product.stock} left)
                 </div>
               ) : product.isPreOrder ? (
                 <div className="flex items-center gap-2 text-blue-600 font-bold text-sm uppercase">
                    <Truck className="h-4 w-4" /> Pre-Order Available
                 </div>
               ) : (
                 <div className="flex items-center gap-2 text-red-600 font-bold text-sm uppercase">
                    <X className="h-4 w-4" /> Out of Stock
                 </div>
               )}
            </div>

            {/* Selectors */}
            <div className="space-y-6 mb-8 border-t border-b py-8 border-dashed">
              <div>
                <span className="text-xs font-bold uppercase tracking-wide mb-3 block">Color: {selectedColor}</span>
                <div className="flex gap-2">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={cn(
                        "h-10 px-4 border-2 text-sm font-medium transition-all uppercase",
                        selectedColor === color 
                          ? "border-black bg-black text-white" 
                          : "border-input hover:border-black"
                      )}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-wide mb-3 block">Size: {selectedSize}</span>
                <div className="flex gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={cn(
                        "h-10 w-12 border-2 text-sm font-medium flex items-center justify-center transition-all uppercase",
                        selectedSize === size 
                          ? "border-black bg-black text-white" 
                          : "border-input hover:border-black"
                      )}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-4 mb-12">
               <div className="flex items-center border-2 border-input w-32">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 flex items-center justify-center hover:bg-secondary font-bold"
                  >
                    -
                  </button>
                  <span className="flex-1 text-center font-bold">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 flex items-center justify-center hover:bg-secondary font-bold"
                  >
                    +
                  </button>
               </div>
               <Button 
                onClick={handleAddToCart}
                disabled={product.stock === 0 && !product.isPreOrder}
                className="flex-1 h-11 rounded-none text-base font-bold uppercase tracking-widest"
              >
                {product.stock === 0 && !product.isPreOrder ? "Out of Stock" : "Add to Cart"}
              </Button>
            </div>

            {/* Reviews Section */}
            <div>
              <h3 className="font-display text-2xl font-bold uppercase mb-6 border-b pb-2">Reviews ({reviews.length})</h3>
              
              {/* Write Review */}
              <div className="bg-secondary/30 p-6 mb-8 border border-border">
                <h4 className="font-bold uppercase mb-4 text-sm">Write a Review</h4>
                <div className="flex gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button key={star} onClick={() => setReviewRating(star)}>
                      <Star className={cn("h-5 w-5", star <= reviewRating ? "fill-black text-black" : "text-muted-foreground")} />
                    </button>
                  ))}
                </div>
                <Textarea 
                  placeholder="Share your thoughts..." 
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  className="bg-background rounded-none border-2 border-input focus-visible:ring-0 focus-visible:border-black mb-4 min-h-[100px]"
                />
                <Button onClick={handleSubmitReview} className="rounded-none uppercase font-bold text-xs h-9">Submit Review</Button>
              </div>

              {/* Review List */}
              <div className="space-y-6">
                {reviews.map((review) => (
                  <div key={review.id} className="border-b border-dashed pb-6 last:border-0">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center gap-2">
                        <span className="font-bold">{review.userName}</span>
                        {review.verified && <span className="text-[10px] bg-green-100 text-green-800 px-1.5 py-0.5 font-bold uppercase tracking-wider">Verified Purchase</span>}
                      </div>
                      <span className="text-xs text-muted-foreground">{review.date}</span>
                    </div>
                    <div className="flex text-yellow-500 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={cn("h-3 w-3 fill-current", i >= review.rating && "text-muted-foreground/30 fill-transparent")} />
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground">{review.text}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </Layout>
  );
}
