import React, { createContext, useContext, useState, useEffect } from "react";
import { Product, Review, Order, CartItem, INITIAL_PRODUCTS, INITIAL_REVIEWS } from "./ace-data";
import { useToast } from "@/hooks/use-toast";

interface StoreContextType {
  // Products
  products: Product[];
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
  
  // Cart
  cart: CartItem[];
  addToCart: (product: Product, quantity: number, size: string, color: string) => void;
  removeFromCart: (productId: string, size: string, color: string) => void;
  updateCartQuantity: (productId: string, size: string, color: string, quantity: number) => void;
  clearCart: () => void;
  cartSubtotal: number;
  cartTotal: number;
  cartDiscount: number;
  couponCode: string | null;
  applyCoupon: (code: string) => boolean;

  // Reviews
  reviews: Review[];
  addReview: (review: Review) => void;
  getProductReviews: (productId: string) => Review[];

  // Orders
  orders: Order[];
  placeOrder: (order: Order) => void;
  getOrder: (id: string) => Order | undefined;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const { toast } = useToast();
  
  // State
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [couponCode, setCouponCode] = useState<string | null>(null);

  // Initialize Data
  useEffect(() => {
    // Products
    const storedProducts = localStorage.getItem("ace-products");
    if (storedProducts) {
      setProducts(JSON.parse(storedProducts));
    } else {
      setProducts(INITIAL_PRODUCTS);
      localStorage.setItem("ace-products", JSON.stringify(INITIAL_PRODUCTS));
    }

    // Cart
    const storedCart = localStorage.getItem("ace-cart");
    if (storedCart) setCart(JSON.parse(storedCart));

    // Reviews
    const storedReviews = localStorage.getItem("ace-reviews");
    if (storedReviews) {
      setReviews(JSON.parse(storedReviews));
    } else {
      setReviews(INITIAL_REVIEWS);
      localStorage.setItem("ace-reviews", JSON.stringify(INITIAL_REVIEWS));
    }

    // Orders
    const storedOrders = localStorage.getItem("ace-orders");
    if (storedOrders) setOrders(JSON.parse(storedOrders));
  }, []);

  // Persistence Effects
  useEffect(() => {
    if (products.length > 0) localStorage.setItem("ace-products", JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem("ace-cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    if (reviews.length > 0) localStorage.setItem("ace-reviews", JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    if (orders.length > 0) localStorage.setItem("ace-orders", JSON.stringify(orders));
  }, [orders]);

  // Product Actions
  const addProduct = (product: Product) => {
    setProducts([...products, product]);
    toast({ title: "Product Created", description: `${product.name} added.` });
  };

  const updateProduct = (updatedProduct: Product) => {
    setProducts(products.map(p => p.id === updatedProduct.id ? updatedProduct : p));
    toast({ title: "Product Updated", description: `${updatedProduct.name} saved.` });
  };

  const deleteProduct = (id: string) => {
    setProducts(products.filter(p => p.id !== id));
    toast({ title: "Product Deleted" });
  };

  // Cart Actions
  const addToCart = (product: Product, quantity: number, size: string, color: string) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id && item.selectedSize === size && item.selectedColor === color);
      if (existing) {
        return prev.map(item => item === existing ? { ...item, quantity: item.quantity + quantity } : item);
      }
      return [...prev, { ...product, quantity, selectedSize: size, selectedColor: color }];
    });
    toast({ title: "Added to Cart" });
  };

  const removeFromCart = (productId: string, size: string, color: string) => {
    setCart(prev => prev.filter(item => !(item.id === productId && item.selectedSize === size && item.selectedColor === color)));
  };

  const updateCartQuantity = (productId: string, size: string, color: string, quantity: number) => {
    if (quantity < 1) return;
    setCart(prev => prev.map(item => (item.id === productId && item.selectedSize === size && item.selectedColor === color) ? { ...item, quantity } : item));
  };

  const clearCart = () => {
    setCart([]);
    setCouponCode(null);
  };

  // Calculations
  const cartSubtotal = cart.reduce((total, item) => {
    const price = item.isOnSale && item.originalPrice ? item.price : item.price; // Already using sale price in main price field for logic simplicity if desired, but typical e-com keeps 'price' as selling price. 
    // In our data, 'price' is the current selling price. 'originalPrice' is for display.
    return total + (item.price * item.quantity);
  }, 0);

  const applyCoupon = (code: string) => {
    const validCodes = ["FIRST10", "SUMMER15", "SALE20"];
    if (validCodes.includes(code.toUpperCase())) {
      setCouponCode(code.toUpperCase());
      toast({ title: "Coupon Applied!" });
      return true;
    }
    toast({ title: "Invalid Coupon", variant: "destructive" });
    return false;
  };

  const cartDiscount = (() => {
    if (!couponCode) return 0;
    
    // Logic: 10% off FIRST10 does NOT apply to discounted items
    let discountRate = 0;
    if (couponCode === "FIRST10") discountRate = 0.10;
    if (couponCode === "SUMMER15") discountRate = 0.15;
    if (couponCode === "SALE20") discountRate = 0.20;

    return cart.reduce((totalDiscount, item) => {
      // "10% discount does NOT apply to already discounted items"
      if (couponCode === "FIRST10" && item.isOnSale) return totalDiscount;
      
      return totalDiscount + (item.price * item.quantity * discountRate);
    }, 0);
  })();

  const cartTotal = cartSubtotal - cartDiscount;

  // Review Actions
  const addReview = (review: Review) => {
    setReviews([review, ...reviews]);
    // Also update product rating aggregation
    const productReviews = [review, ...reviews.filter(r => r.productId === review.productId)];
    const avgRating = productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length;
    
    setProducts(prev => prev.map(p => 
      p.id === review.productId 
        ? { ...p, rating: parseFloat(avgRating.toFixed(1)), reviewCount: productReviews.length } 
        : p
    ));
    
    toast({ title: "Review Submitted" });
  };

  const getProductReviews = (productId: string) => {
    return reviews.filter(r => r.productId === productId).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  };

  // Order Actions
  const placeOrder = (order: Order) => {
    setOrders([order, ...orders]);
    clearCart();
  };

  const getOrder = (id: string) => orders.find(o => o.id === id);

  return (
    <StoreContext.Provider value={{
      products, addProduct, updateProduct, deleteProduct,
      cart, addToCart, removeFromCart, updateCartQuantity, clearCart, cartSubtotal, cartTotal, cartDiscount, couponCode, applyCoupon,
      reviews, addReview, getProductReviews,
      orders, placeOrder, getOrder
    }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (context === undefined) throw new Error("useStore must be used within StoreProvider");
  return context;
}
