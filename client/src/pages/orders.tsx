import { Layout } from "@/components/layout";
import { useStore } from "@/lib/store-context";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Package, Check, Truck, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function OrdersPage() {
  const { orders, getOrder } = useStore();
  const [searchId, setSearchId] = useState("");
  const [searchedOrder, setSearchedOrder] = useState<any>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const order = getOrder(searchId.trim());
    setSearchedOrder(order || null);
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <h1 className="text-4xl font-display font-bold uppercase mb-8 text-center">Track Order</h1>

        {/* Search Box */}
        <div className="bg-secondary/30 p-8 border-2 border-black mb-12">
           <form onSubmit={handleSearch} className="flex gap-4 max-w-lg mx-auto">
              <Input 
                placeholder="Enter Order ID (e.g., ACE-2024-12345)" 
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
                className="rounded-none border-2 border-input focus-visible:ring-0 focus-visible:border-black font-bold uppercase h-12"
              />
              <Button type="submit" className="rounded-none h-12 px-8 font-bold uppercase tracking-widest">
                Track
              </Button>
           </form>
        </div>

        {/* Search Result */}
        {searchedOrder && (
          <div className="bg-white border-2 border-black p-8 mb-12 animate-in fade-in slide-in-from-bottom-4">
             <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 border-b-2 border-black pb-4">
                <div>
                   <h2 className="text-2xl font-bold uppercase mb-1">Order #{searchedOrder.id}</h2>
                   <p className="text-muted-foreground">Placed on {searchedOrder.date}</p>
                </div>
                <div className="mt-4 md:mt-0">
                   <Badge className="rounded-none text-lg px-4 py-1 uppercase bg-black text-white hover:bg-black">{searchedOrder.status}</Badge>
                </div>
             </div>

             {/* Mock Timeline */}
             <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent mb-12">
                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-300 group-[.is-active]:bg-green-500 text-slate-500 group-[.is-active]:text-emerald-50 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                    <Check className="w-5 h-5" />
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-4 rounded border border-slate-200 shadow">
                    <div className="flex items-center justify-between space-x-2 mb-1">
                      <div className="font-bold text-slate-900">Order Placed</div>
                      <time className="font-caveat font-medium text-indigo-500">{searchedOrder.date}</time>
                    </div>
                    <div className="text-slate-500">Your order has been received.</div>
                  </div>
                </div>

                 <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-300 group-[.is-active]:bg-blue-500 text-slate-500 group-[.is-active]:text-emerald-50 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                    <Package className="w-5 h-5" />
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-4 rounded border border-slate-200 shadow">
                    <div className="flex items-center justify-between space-x-2 mb-1">
                      <div className="font-bold text-slate-900">Processing</div>
                      <time className="font-caveat font-medium text-indigo-500">Dec 19, 2024</time>
                    </div>
                    <div className="text-slate-500">We are packing your order.</div>
                  </div>
                </div>

                 <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-300 text-slate-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                    <Truck className="w-5 h-5" />
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-4 rounded border border-slate-200 shadow opacity-50">
                    <div className="flex items-center justify-between space-x-2 mb-1">
                      <div className="font-bold text-slate-900">Shipped</div>
                      <time className="font-caveat font-medium text-indigo-500">Pending</time>
                    </div>
                    <div className="text-slate-500">Order is on the way.</div>
                  </div>
                </div>
             </div>

             {/* Order Details */}
             <div className="bg-secondary/20 p-6 border border-border">
                <h3 className="font-bold uppercase mb-4">Items Ordered</h3>
                <div className="space-y-4">
                  {searchedOrder.items.map((item: any) => (
                    <div key={item.id} className="flex justify-between items-center text-sm">
                       <span>{item.quantity}x {item.name} ({item.selectedSize})</span>
                       <span className="font-bold">${item.price.toFixed(2)}</span>
                    </div>
                  ))}
                  <div className="border-t pt-4 mt-4 flex justify-between font-bold text-lg">
                     <span>TOTAL</span>
                     <span>${searchedOrder.total.toFixed(2)}</span>
                  </div>
                </div>
             </div>
          </div>
        )}

        {/* Recent Orders (Mock for demo) */}
        {!searchedOrder && orders.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold uppercase mb-6">Your Recent Orders</h2>
            <div className="space-y-4">
              {orders.map((order) => (
                <div key={order.id} className="bg-white border p-6 flex justify-between items-center hover:shadow-lg transition-shadow">
                   <div>
                      <p className="font-bold text-lg">{order.id}</p>
                      <p className="text-muted-foreground text-sm">{order.date} • {order.items.length} items</p>
                   </div>
                   <div className="text-right">
                      <p className="font-bold text-lg">${order.total.toFixed(2)}</p>
                      <span className="text-xs font-bold uppercase bg-secondary px-2 py-1">{order.status}</span>
                   </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
