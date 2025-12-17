import { Layout } from "@/components/layout";
import { useStore } from "@/lib/store-context";
import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";
import { useEffect, useState } from "react";
import { CheckCircle2, Truck } from "lucide-react";

const checkoutSchema = z.object({
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().min(2, "Last name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number is required"),
  address: z.string().min(5, "Address is required"),
  city: z.string().min(2, "City is required"),
  zip: z.string().min(4, "ZIP code is required"),
  paymentMethod: z.enum(["card", "cod"]),
});

export default function CheckoutPage() {
  const { cart, cartTotal, cartSubtotal, cartDiscount, clearCart, placeOrder } = useStore();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [orderComplete, setOrderComplete] = useState<string | null>(null);

  const form = useForm<z.infer<typeof checkoutSchema>>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      paymentMethod: "card",
    },
  });

  useEffect(() => {
    if (cart.length === 0 && !orderComplete) {
      setLocation("/cart");
    }
  }, [cart, orderComplete, setLocation]);

  const onSubmit = (data: z.infer<typeof checkoutSchema>) => {
    const orderId = `ACE-2024-${Math.floor(10000 + Math.random() * 90000)}`;
    
    placeOrder({
      id: orderId,
      date: new Date().toISOString().split('T')[0],
      items: [...cart],
      subtotal: cartSubtotal,
      discount: cartDiscount,
      total: cartTotal,
      status: "Order Placed",
      customer: {
        name: `${data.firstName} ${data.lastName}`,
        email: data.email,
        address: data.address,
        city: data.city,
        zip: data.zip,
        country: "US"
      },
      trackingHistory: [
        { status: "Order Placed", date: new Date().toISOString().split('T')[0] }
      ]
    });

    setOrderComplete(orderId);
    toast({
      title: "Order Placed!",
      description: `Your order #${orderId} has been confirmed.`,
    });
  };

  if (orderComplete) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20 text-center max-w-lg">
          <div className="mb-6 flex justify-center">
            <CheckCircle2 className="h-20 w-20 text-green-500" />
          </div>
          <h1 className="text-3xl font-display font-bold uppercase mb-4">Thank You!</h1>
          <p className="text-muted-foreground text-lg mb-8">
            Your order has been placed successfully. We've sent a confirmation email to your inbox.
          </p>
          
          <div className="bg-secondary p-8 mb-8 text-left border border-border">
            <p className="text-sm font-bold uppercase text-muted-foreground mb-1">Order Number</p>
            <p className="text-2xl font-mono font-bold mb-6">{orderComplete}</p>
            
            <p className="text-sm font-bold uppercase text-muted-foreground mb-1">Estimated Delivery</p>
            <p className="text-lg font-bold flex items-center gap-2">
              <Truck className="h-5 w-5" /> 3-5 Business Days
            </p>
          </div>

          <div className="grid gap-4">
             <Button onClick={() => setLocation("/orders")} className="w-full rounded-none h-12 text-base font-bold uppercase">
              Track Order
            </Button>
            <Button variant="outline" onClick={() => setLocation("/")} className="w-full rounded-none h-12 text-base font-bold uppercase">
              Continue Shopping
            </Button>
          </div>
        </div>
      </Layout>
    );
  }

  if (cart.length === 0) return null;

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-display font-bold uppercase mb-8 text-center">Secure Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          
          {/* Checkout Form */}
          <div>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                
                {/* Contact & Shipping */}
                <div className="space-y-4">
                  <h2 className="text-lg font-bold uppercase border-b-2 border-black pb-2 mb-6">Shipping Address</h2>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="firstName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="uppercase text-xs font-bold">First Name</FormLabel>
                          <FormControl>
                            <Input placeholder="JANE" {...field} className="rounded-none bg-background border-2" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="lastName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="uppercase text-xs font-bold">Last Name</FormLabel>
                          <FormControl>
                            <Input placeholder="DOE" {...field} className="rounded-none bg-background border-2" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="uppercase text-xs font-bold">Email</FormLabel>
                          <FormControl>
                            <Input placeholder="jane@example.com" {...field} className="rounded-none bg-background border-2" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="uppercase text-xs font-bold">Phone</FormLabel>
                          <FormControl>
                            <Input placeholder="(555) 123-4567" {...field} className="rounded-none bg-background border-2" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="address"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="uppercase text-xs font-bold">Street Address</FormLabel>
                        <FormControl>
                          <Input placeholder="123 FASHION ST" {...field} className="rounded-none bg-background border-2" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="city"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="uppercase text-xs font-bold">City</FormLabel>
                          <FormControl>
                            <Input placeholder="NEW YORK" {...field} className="rounded-none bg-background border-2" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="zip"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="uppercase text-xs font-bold">ZIP Code</FormLabel>
                          <FormControl>
                            <Input placeholder="10001" {...field} className="rounded-none bg-background border-2" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                {/* Payment */}
                <div className="space-y-4 pt-6">
                  <h2 className="text-lg font-bold uppercase border-b-2 border-black pb-2 mb-6">Payment Method</h2>
                  
                  <FormField
                    control={form.control}
                    name="paymentMethod"
                    render={({ field }) => (
                      <FormItem className="space-y-3">
                        <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            className="flex flex-col space-y-1"
                          >
                            <FormItem className="flex items-center space-x-3 space-y-0 border border-input p-4 hover:border-black cursor-pointer">
                              <FormControl>
                                <RadioGroupItem value="card" />
                              </FormControl>
                              <FormLabel className="font-bold uppercase cursor-pointer w-full">
                                Credit / Debit Card
                              </FormLabel>
                            </FormItem>
                            <FormItem className="flex items-center space-x-3 space-y-0 border border-input p-4 hover:border-black cursor-pointer">
                              <FormControl>
                                <RadioGroupItem value="cod" />
                              </FormControl>
                              <FormLabel className="font-bold uppercase cursor-pointer w-full">
                                Cash on Delivery
                              </FormLabel>
                            </FormItem>
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {form.watch("paymentMethod") === "card" && (
                    <div className="grid gap-4 mt-4 p-6 bg-secondary/30 border border-border">
                        <div className="bg-yellow-100 p-2 text-xs text-yellow-800 font-bold mb-2">MOCK PAYMENT - DO NOT USE REAL CARD</div>
                        <FormItem>
                          <FormLabel className="uppercase text-xs font-bold">Card Number</FormLabel>
                          <FormControl>
                            <Input placeholder="0000 0000 0000 0000" className="rounded-none bg-background border-2" />
                          </FormControl>
                        </FormItem>
                      <div className="grid grid-cols-2 gap-4">
                         <FormItem>
                            <FormLabel className="uppercase text-xs font-bold">Expiry</FormLabel>
                            <FormControl>
                              <Input placeholder="MM/YY" className="rounded-none bg-background border-2" />
                            </FormControl>
                          </FormItem>
                         <FormItem>
                            <FormLabel className="uppercase text-xs font-bold">CVC</FormLabel>
                            <FormControl>
                              <Input placeholder="123" className="rounded-none bg-background border-2" />
                            </FormControl>
                          </FormItem>
                      </div>
                    </div>
                  )}
                </div>

                <Button type="submit" className="w-full rounded-none h-14 text-lg font-bold uppercase tracking-widest">
                  Place Order
                </Button>
              </form>
            </Form>
          </div>

          {/* Order Summary Sidebar */}
          <div className="bg-secondary/20 p-8 h-fit border-2 border-black">
            <h2 className="font-display text-xl font-bold uppercase mb-6">Your Order</h2>
            <div className="space-y-4 max-h-80 overflow-auto pr-2 mb-6 scrollbar-thin scrollbar-thumb-black scrollbar-track-transparent">
              {cart.map((item) => (
                <div key={`${item.id}-${item.selectedSize}-${item.selectedColor}`} className="flex justify-between text-sm py-2 border-b border-dashed last:border-0">
                  <div>
                    <p className="font-bold uppercase">{item.name}</p>
                    <p className="text-muted-foreground text-xs font-medium uppercase">Qty: {item.quantity} | {item.selectedSize} | {item.selectedColor}</p>
                  </div>
                  <p className="font-medium">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>
            
            <div className="border-t-2 border-black pt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground uppercase font-bold text-xs">Subtotal</span>
                <span>${cartSubtotal.toFixed(2)}</span>
              </div>
              {cartDiscount > 0 && (
                <div className="flex justify-between text-sm text-green-600 font-bold">
                  <span className="uppercase text-xs">Discount</span>
                  <span>-${cartDiscount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground uppercase font-bold text-xs">Shipping</span>
                <span>Free</span>
              </div>
              <div className="flex justify-between font-black text-xl pt-4 border-t border-black/10 mt-2">
                <span className="uppercase">Total</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
            </div>
            
             <div className="mt-6 flex items-center justify-center gap-2 text-muted-foreground text-xs font-medium bg-white p-2 border">
                <Truck className="h-4 w-4" />
                <span>Estimated Delivery: 3-5 Business Days</span>
              </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
