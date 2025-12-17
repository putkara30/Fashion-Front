import { Layout } from "@/components/layout";
import { useStore } from "@/lib/store-context";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Minus, Plus, Trash2, Tag, ArrowRight } from "lucide-react";
import { useState } from "react";

export default function CartPage() {
  const { cart, removeFromCart, updateCartQuantity, cartSubtotal, cartTotal, cartDiscount, applyCoupon, couponCode } = useStore();
  const [couponInput, setCouponInput] = useState("");

  const handleApplyCoupon = () => {
    if (!couponInput) return;
    const success = applyCoupon(couponInput);
    if (success) setCouponInput("");
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12 md:py-20">
        <h1 className="text-4xl font-display font-bold uppercase mb-12 text-center">Shopping Cart</h1>

        {cart.length === 0 ? (
          <div className="text-center py-20 max-w-md mx-auto border-2 border-dashed border-border">
            <p className="text-muted-foreground mb-8 text-lg font-medium">Your cart is empty.</p>
            <Link href="/">
              <Button className="w-full rounded-none h-12 text-base font-bold uppercase tracking-widest">Start Shopping</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-0 border-t-2 border-black">
              {cart.map((item) => (
                <div key={`${item.id}-${item.selectedSize}-${item.selectedColor}`} className="flex gap-6 py-8 border-b border-border">
                  <div className="w-24 h-32 bg-secondary shrink-0 border border-border">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start mb-2">
                        <Link href={`/product/${item.id}`} className="font-bold uppercase hover:underline">
                          {item.name}
                        </Link>
                        <p className="font-bold">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                      <p className="text-sm text-muted-foreground uppercase tracking-wide mb-1">Size: {item.selectedSize} | Color: {item.selectedColor}</p>
                      <div className="flex gap-2">
                         {item.isOnSale && <span className="text-[10px] bg-destructive text-destructive-foreground px-1.5 font-bold uppercase">Sale Item</span>}
                      </div>
                    </div>

                    <div className="flex justify-between items-end">
                      <div className="flex items-center border-2 border-input w-fit">
                        <button 
                          onClick={() => updateCartQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity - 1)}
                          className="p-2 hover:bg-black hover:text-white transition-colors"
                          disabled={item.quantity <= 1}
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-8 text-center text-sm font-bold">{item.quantity}</span>
                        <button 
                          onClick={() => updateCartQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity + 1)}
                          className="p-2 hover:bg-black hover:text-white transition-colors"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      
                      <button 
                        onClick={() => removeFromCart(item.id, item.selectedSize, item.selectedColor)}
                        className="text-muted-foreground hover:text-destructive transition-colors text-xs font-bold uppercase tracking-wider flex items-center gap-1"
                      >
                        <Trash2 className="h-3 w-3" /> Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-secondary/50 p-8 border-2 border-border sticky top-24">
                <h2 className="font-display text-xl font-bold uppercase mb-6 border-b-2 border-black pb-2">Order Summary</h2>
                
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground uppercase font-medium text-xs tracking-wide">Subtotal</span>
                    <span className="font-bold">${cartSubtotal.toFixed(2)}</span>
                  </div>
                  
                  {cartDiscount > 0 && (
                     <div className="flex justify-between text-sm text-green-600 font-bold">
                      <span className="uppercase text-xs tracking-wide">Discount ({couponCode})</span>
                      <span>-${cartDiscount.toFixed(2)}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground uppercase font-medium text-xs tracking-wide">Shipping</span>
                    <span className="font-bold">Calculated at Checkout</span>
                  </div>

                  <div className="pt-4 border-t border-black/10 flex justify-between text-lg font-black">
                    <span className="uppercase">Total</span>
                    <span>${cartTotal.toFixed(2)}</span>
                  </div>
                </div>

                {/* Coupon */}
                <div className="mb-8">
                  <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2 block flex items-center gap-1">
                    <Tag className="h-3 w-3" /> Promo Code
                  </label>
                  <div className="flex gap-2">
                    <Input 
                      placeholder="ENTER CODE" 
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      className="bg-background rounded-none border-2 border-input focus-visible:ring-0 focus-visible:border-black font-bold uppercase"
                    />
                    <Button 
                      variant="outline" 
                      className="rounded-none border-2 border-black font-bold uppercase"
                      onClick={handleApplyCoupon}
                    >
                      Apply
                    </Button>
                  </div>
                  <div className="mt-3 text-[10px] text-muted-foreground space-y-1">
                    <p>Available Codes:</p>
                    <p className="font-mono">FIRST10 (10% off)</p>
                    <p className="font-mono">SUMMER15 (15% off)</p>
                    <p className="font-mono">SALE20 (20% off)</p>
                  </div>
                </div>

                <Link href="/checkout">
                  <Button className="w-full rounded-none h-14 text-lg font-bold uppercase tracking-widest group">
                    Checkout <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </div>

          </div>
        )}
      </div>
    </Layout>
  );
}
