export interface Product {
  id: string;
  name: string;
  category: "Hats" | "Dresses" | "Bags" | "Tops";
  price: number;
  originalPrice?: number;
  image: string;
  description: string;
  sizes: string[];
  colors: string[];
  stock: number;
  tags: string[];
  rating: number;
  reviewCount: number;
  dateAdded: string;
  popularity: number; // view count
  isOnSale: boolean;
  isPreOrder: boolean;
}

export interface Review {
  id: string;
  productId: string;
  userName: string;
  rating: number;
  date: string;
  text: string;
  verified: boolean;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  total: number;
  status: "Order Placed" | "Processing" | "Shipped" | "Out for Delivery" | "Delivered";
  customer: {
    name: string;
    email: string;
    address: string;
    city: string;
    zip: string;
    country: string;
  };
  trackingHistory: { status: string; date: string }[];
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize: string;
  selectedColor: string;
}

export const INITIAL_PRODUCTS: Product[] = [
  // HATS
  {
    id: "h1",
    name: "Vintage Fedora Hat",
    category: "Hats",
    price: 29.99,
    image: "https://via.placeholder.com/300x400?text=Vintage+Fedora",
    description: "Classic vintage style fedora for a sophisticated look.",
    sizes: ["S", "M", "L"],
    colors: ["Black", "Brown"],
    stock: 45,
    tags: ["vintage", "classic"],
    rating: 4.5,
    reviewCount: 12,
    dateAdded: "2024-11-01",
    popularity: 120,
    isOnSale: false,
    isPreOrder: false
  },
  {
    id: "h2",
    name: "Baseball Cap Classic",
    category: "Hats",
    price: 19.99,
    image: "https://via.placeholder.com/300x400?text=Baseball+Cap",
    description: "Everyday essential baseball cap.",
    sizes: ["One Size"],
    colors: ["Navy", "Red", "Black"],
    stock: 120,
    tags: ["casual", "sport"],
    rating: 4.2,
    reviewCount: 45,
    dateAdded: "2024-10-15",
    popularity: 350,
    isOnSale: false,
    isPreOrder: false
  },
  {
    id: "h3",
    name: "Wide Brim Sun Hat",
    category: "Hats",
    price: 34.99,
    originalPrice: 45.99,
    image: "https://via.placeholder.com/300x400?text=Sun+Hat",
    description: "Perfect protection for sunny beach days.",
    sizes: ["M", "L"],
    colors: ["Straw", "White"],
    stock: 23,
    tags: ["summer", "beach"],
    rating: 4.8,
    reviewCount: 8,
    dateAdded: "2024-06-01",
    popularity: 90,
    isOnSale: true,
    isPreOrder: false
  },
  {
    id: "h4",
    name: "Beanie Winter Collection",
    category: "Hats",
    price: 15.99,
    image: "https://via.placeholder.com/300x400?text=Winter+Beanie",
    description: "Warm and cozy knit beanie.",
    sizes: ["One Size"],
    colors: ["Grey", "Black", "Mustard"],
    stock: 0,
    tags: ["winter", "cozy"],
    rating: 4.6,
    reviewCount: 30,
    dateAdded: "2024-12-01",
    popularity: 200,
    isOnSale: false,
    isPreOrder: true
  },
  {
    id: "h5",
    name: "Bucket Hat Urban",
    category: "Hats",
    price: 24.99,
    image: "https://via.placeholder.com/300x400?text=Bucket+Hat",
    description: "Streetwear staple bucket hat.",
    sizes: ["M", "L"],
    colors: ["Camo", "Black"],
    stock: 23,
    tags: ["streetwear", "urban"],
    rating: 4.3,
    reviewCount: 15,
    dateAdded: "2024-09-20",
    popularity: 150,
    isOnSale: false,
    isPreOrder: false
  },

  // DRESSES
  {
    id: "d1",
    name: "Summer Floral Dress",
    category: "Dresses",
    price: 59.99,
    image: "https://via.placeholder.com/300x400?text=Floral+Dress",
    description: "Lightweight floral print dress.",
    sizes: ["XS", "S", "M", "L"],
    colors: ["Blue Floral", "Pink Floral"],
    stock: 34,
    tags: ["summer", "floral"],
    rating: 4.7,
    reviewCount: 56,
    dateAdded: "2024-05-15",
    popularity: 400,
    isOnSale: false,
    isPreOrder: false
  },
  {
    id: "d2",
    name: "Evening Cocktail Dress",
    category: "Dresses",
    price: 89.99,
    image: "https://via.placeholder.com/300x400?text=Cocktail+Dress",
    description: "Elegant cocktail dress for special occasions.",
    sizes: ["S", "M", "L"],
    colors: ["Black", "Red"],
    stock: 8,
    tags: ["evening", "party"],
    rating: 4.9,
    reviewCount: 22,
    dateAdded: "2024-11-20",
    popularity: 180,
    isOnSale: false,
    isPreOrder: false
  },
  {
    id: "d3",
    name: "Casual Maxi Dress",
    category: "Dresses",
    price: 49.99,
    originalPrice: 69.99,
    image: "https://via.placeholder.com/300x400?text=Maxi+Dress",
    description: "Comfortable maxi dress for everyday wear.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Navy", "Olive"],
    stock: 15,
    tags: ["casual", "maxi"],
    rating: 4.4,
    reviewCount: 34,
    dateAdded: "2024-08-10",
    popularity: 220,
    isOnSale: true,
    isPreOrder: false
  },
  {
    id: "d4",
    name: "Denim Shirt Dress",
    category: "Dresses",
    price: 54.99,
    image: "https://via.placeholder.com/300x400?text=Denim+Dress",
    description: "Versatile denim shirt dress.",
    sizes: ["XS", "S", "M", "L"],
    colors: ["Blue Denim"],
    stock: 56,
    tags: ["casual", "denim"],
    rating: 4.5,
    reviewCount: 40,
    dateAdded: "2024-09-05",
    popularity: 190,
    isOnSale: false,
    isPreOrder: false
  },
  {
    id: "d5",
    name: "Wrap Midi Dress",
    category: "Dresses",
    price: 64.99,
    image: "https://via.placeholder.com/300x400?text=Midi+Dress",
    description: "Flattering wrap midi dress.",
    sizes: ["S", "M", "L"],
    colors: ["Green", "Rust"],
    stock: 0,
    tags: ["work", "casual"],
    rating: 4.6,
    reviewCount: 18,
    dateAdded: "2024-12-10",
    popularity: 160,
    isOnSale: false,
    isPreOrder: true
  },

  // BAGS
  {
    id: "b1",
    name: "Leather Tote Bag",
    category: "Bags",
    price: 79.99,
    image: "https://via.placeholder.com/300x400?text=Leather+Tote",
    description: "Spacious genuine leather tote.",
    sizes: ["One Size"],
    colors: ["Tan", "Black"],
    stock: 23,
    tags: ["work", "leather"],
    rating: 4.8,
    reviewCount: 45,
    dateAdded: "2024-10-01",
    popularity: 300,
    isOnSale: false,
    isPreOrder: false
  },
  {
    id: "b2",
    name: "Crossbody Mini Bag",
    category: "Bags",
    price: 39.99,
    image: "https://via.placeholder.com/300x400?text=Mini+Bag",
    description: "Compact crossbody for essentials.",
    sizes: ["One Size"],
    colors: ["Red", "Cream"],
    stock: 67,
    tags: ["casual", "mini"],
    rating: 4.3,
    reviewCount: 28,
    dateAdded: "2024-11-15",
    popularity: 250,
    isOnSale: false,
    isPreOrder: false
  },
  {
    id: "b3",
    name: "Backpack Canvas",
    category: "Bags",
    price: 44.99,
    originalPrice: 59.99,
    image: "https://via.placeholder.com/300x400?text=Backpack",
    description: "Durable canvas backpack.",
    sizes: ["One Size"],
    colors: ["Grey", "Black"],
    stock: 12,
    tags: ["travel", "school"],
    rating: 4.5,
    reviewCount: 60,
    dateAdded: "2024-08-20",
    popularity: 180,
    isOnSale: true,
    isPreOrder: false
  },
  {
    id: "b4",
    name: "Clutch Evening Bag",
    category: "Bags",
    price: 34.99,
    image: "https://via.placeholder.com/300x400?text=Clutch",
    description: "Sparkling evening clutch.",
    sizes: ["One Size"],
    colors: ["Silver", "Gold"],
    stock: 5,
    tags: ["evening", "party"],
    rating: 4.7,
    reviewCount: 15,
    dateAdded: "2024-12-05",
    popularity: 120,
    isOnSale: false,
    isPreOrder: false
  },
  {
    id: "b5",
    name: "Shoulder Bag Classic",
    category: "Bags",
    price: 49.99,
    image: "https://via.placeholder.com/300x400?text=Shoulder+Bag",
    description: "Timeless shoulder bag design.",
    sizes: ["One Size"],
    colors: ["Brown", "Black"],
    stock: 45,
    tags: ["classic", "work"],
    rating: 4.6,
    reviewCount: 32,
    dateAdded: "2024-09-10",
    popularity: 210,
    isOnSale: false,
    isPreOrder: false
  },

  // TOPS
  {
    id: "t1",
    name: "Basic White T-Shirt",
    category: "Tops",
    price: 19.99,
    image: "https://via.placeholder.com/300x400?text=White+Tee",
    description: "Premium cotton white tee.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["White"],
    stock: 200,
    tags: ["basic", "essential"],
    rating: 4.4,
    reviewCount: 150,
    dateAdded: "2024-01-15",
    popularity: 500,
    isOnSale: false,
    isPreOrder: false
  },
  {
    id: "t2",
    name: "Striped Long Sleeve",
    category: "Tops",
    price: 29.99,
    image: "https://via.placeholder.com/300x400?text=Striped+Top",
    description: "Breton stripe long sleeve top.",
    sizes: ["XS", "S", "M", "L"],
    colors: ["Navy/White"],
    stock: 78,
    tags: ["classic", "casual"],
    rating: 4.5,
    reviewCount: 45,
    dateAdded: "2024-10-05",
    popularity: 280,
    isOnSale: false,
    isPreOrder: false
  },
  {
    id: "t3",
    name: "Silk Blouse Elegant",
    category: "Tops",
    price: 54.99,
    originalPrice: 74.99,
    image: "https://via.placeholder.com/300x400?text=Silk+Blouse",
    description: "Luxurious silk blouse for work or evening.",
    sizes: ["S", "M", "L"],
    colors: ["Ivory", "Black"],
    stock: 15,
    tags: ["work", "elegant"],
    rating: 4.8,
    reviewCount: 20,
    dateAdded: "2024-11-01",
    popularity: 190,
    isOnSale: true,
    isPreOrder: false
  },
  {
    id: "t4",
    name: "Graphic Tee Vintage",
    category: "Tops",
    price: 24.99,
    image: "https://via.placeholder.com/300x400?text=Graphic+Tee",
    description: "Vintage inspired graphic t-shirt.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Faded Black"],
    stock: 9,
    tags: ["vintage", "casual"],
    rating: 4.3,
    reviewCount: 35,
    dateAdded: "2024-09-15",
    popularity: 240,
    isOnSale: false,
    isPreOrder: false
  },
  {
    id: "t5",
    name: "Crop Top Summer",
    category: "Tops",
    price: 22.99,
    image: "https://via.placeholder.com/300x400?text=Crop+Top",
    description: "Cute crop top for hot summer days.",
    sizes: ["XS", "S", "M"],
    colors: ["Pink", "Yellow"],
    stock: 0,
    tags: ["summer", "trendy"],
    rating: 4.2,
    reviewCount: 18,
    dateAdded: "2024-12-15",
    popularity: 160,
    isOnSale: false,
    isPreOrder: true
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: "r1",
    productId: "h1",
    userName: "John D.",
    rating: 5,
    date: "2024-11-10",
    text: "Great quality hat, fits perfectly.",
    verified: true
  },
  {
    id: "r2",
    productId: "h1",
    userName: "Sarah M.",
    rating: 4,
    date: "2024-11-12",
    text: "Love the style but slightly tight.",
    verified: true
  }
];
