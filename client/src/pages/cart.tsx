import { Layout } from "@/components/layout";
import { useCart } from "@/lib/cart-context";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Minus, Plus, Trash2, ArrowRight, ShieldCheck } from "lucide-react";
import { useState } from "react";

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, subtotal, discount, applyCoupon, couponCode, clearCart } = useCart();
  const [couponInput, setCouponInput] = useState("");

  const discountAmount = subtotal * discount;
  const total = subtotal - discountAmount;

  const handleApplyCoupon = () => {
    if (!couponInput) return;
    const success = applyCoupon(couponInput);
    if (success) setCouponInput("");
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12 md:py-20">
        <h1 className="text-3xl md:text-4xl font-serif font-medium mb-12 text-center">Your Shopping Bag</h1>

        {cart.length === 0 ? (
          <div className="text-center py-20 max-w-md mx-auto">
            <p className="text-muted-foreground mb-8 text-lg">Your bag is currently empty.</p>
            <Link href="/">
              <Button className="w-full rounded-none h-12 text-base">Continue Shopping</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-8">
              {cart.map((item) => (
                <div key={`${item.id}-${item.selectedSize}-${item.selectedColor}`} className="flex gap-6 py-6 border-b animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="w-24 h-32 bg-secondary shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start mb-2">
                        <Link href={`/product/${item.id}`} className="font-medium hover:text-muted-foreground transition-colors">
                          {item.name}
                        </Link>
                        <p className="font-medium">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                      <p className="text-sm text-muted-foreground mb-1">Size: {item.selectedSize} | Color: {item.selectedColor}</p>
                      <p className="text-sm text-muted-foreground">${item.price.toFixed(2)} each</p>
                    </div>

                    <div className="flex justify-between items-end">
                      <div className="flex items-center border border-input w-fit">
                        <button 
                          onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity - 1)}
                          className="p-2 hover:bg-secondary transition-colors"
                          disabled={item.quantity <= 1}
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-8 text-center text-sm">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity + 1)}
                          className="p-2 hover:bg-secondary transition-colors"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      
                      <button 
                        onClick={() => removeFromCart(item.id, item.selectedSize, item.selectedColor)}
                        className="text-muted-foreground hover:text-destructive transition-colors text-sm underline underline-offset-4"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-secondary/30 p-8 sticky top-24">
                <h2 className="font-serif text-xl mb-6">Order Summary</h2>
                
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  
                  {discount > 0 && (
                     <div className="flex justify-between text-sm text-green-600">
                      <span>Discount ({couponCode})</span>
                      <span>-${discountAmount.toFixed(2)}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Shipping</span>
                    <span>Free</span>
                  </div>

                  <div className="pt-4 border-t flex justify-between font-medium text-lg">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                {/* Coupon */}
                <div className="mb-8">
                  <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-2 block">
                    Promo Code
                  </label>
                  <div className="flex gap-2">
                    <Input 
                      placeholder="Enter code" 
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      className="bg-background rounded-none border-input focus-visible:ring-0"
                    />
                    <Button 
                      variant="outline" 
                      className="rounded-none"
                      onClick={handleApplyCoupon}
                      disabled={discount > 0}
                    >
                      Apply
                    </Button>
                  </div>
                  {discount === 0 && (
                     <p className="text-[10px] text-muted-foreground mt-2">Hint: Try "FIRST10"</p>
                  )}
                </div>

                <Link href="/checkout">
                  <Button className="w-full rounded-none h-12 text-base group">
                    Proceed to Checkout
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>

                <div className="mt-6 flex items-center justify-center gap-2 text-muted-foreground text-xs">
                  <ShieldCheck className="h-4 w-4" />
                  <span>Secure Checkout</span>
                </div>
              </div>
            </div>

          </div>
        )}
      </div>
    </Layout>
  );
}
