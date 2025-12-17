export interface Product {
  id: number;
  name: string;
  price: number;
  category: "Hats" | "Dresses" | "Bags" | "Tops";
  image: string;
  description: string;
  inStock: boolean;
  isPreOrder?: boolean;
  colors: string[];
  sizes: string[];
  rating: number;
  reviewCount: number;
  tags: string[];
  dateAdded: string; // ISO date for sorting
  popularity: number; // mock score
}

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "The Classic Wide Brim",
    price: 89.00,
    category: "Hats",
    image: "https://via.placeholder.com/300x400/f5f5f5/333333?text=Wide+Brim+Hat",
    description: "A timeless essential for sunny days. Crafted from premium straw with a grosgrain ribbon detail.",
    inStock: true,
    colors: ["Natural", "Black"],
    sizes: ["S", "M", "L"],
    rating: 5,
    reviewCount: 12,
    tags: ["summer", "vacation", "accessories"],
    dateAdded: "2024-12-01",
    popularity: 95
  },
  {
    id: 2,
    name: "Silk Slip Dress",
    price: 180.00,
    category: "Dresses",
    image: "https://via.placeholder.com/300x400/e0e0e0/333333?text=Silk+Dress",
    description: "Effortlessly elegant. This 100% silk slip dress features a cowl neck and bias cut for a flattering drape.",
    inStock: true,
    colors: ["Champagne", "Black", "Emerald"],
    sizes: ["XS", "S", "M", "L"],
    rating: 4.8,
    reviewCount: 45,
    tags: ["evening", "silk", "party"],
    dateAdded: "2024-11-15",
    popularity: 98
  },
  {
    id: 3,
    name: "Structure Leather Tote",
    price: 250.00,
    category: "Bags",
    image: "https://via.placeholder.com/300x400/cccccc/333333?text=Leather+Tote",
    description: "Minimalist design meets maximum functionality. Fits a 15-inch laptop.",
    inStock: false,
    isPreOrder: true,
    colors: ["Tan", "Black"],
    sizes: ["One Size"],
    rating: 4.9,
    reviewCount: 8,
    tags: ["work", "leather", "bag"],
    dateAdded: "2024-12-10",
    popularity: 88
  },
  {
    id: 4,
    name: "Linen Button Down",
    price: 110.00,
    category: "Tops",
    image: "https://via.placeholder.com/300x400/dcdcdc/333333?text=Linen+Shirt",
    description: "Breathable European linen. The perfect oversized fit for effortless style.",
    inStock: true,
    colors: ["White", "Oatmeal", "Navy"],
    sizes: ["XS", "S", "M", "L", "XL"],
    rating: 4.5,
    reviewCount: 30,
    tags: ["casual", "linen", "basics"],
    dateAdded: "2024-10-05",
    popularity: 92
  },
  {
    id: 5,
    name: "Canvas Weekender",
    price: 145.00,
    category: "Bags",
    image: "https://via.placeholder.com/300x400/eeeeee/333333?text=Weekender",
    description: "Durable canvas with leather accents. Perfect for short getaways.",
    inStock: true,
    colors: ["Olive", "Beige"],
    sizes: ["One Size"],
    rating: 4.7,
    reviewCount: 22,
    tags: ["travel", "bag"],
    dateAdded: "2024-09-20",
    popularity: 75
  },
  {
    id: 6,
    name: "Ribbed Knit Tank",
    price: 45.00,
    category: "Tops",
    image: "https://via.placeholder.com/300x400/f0f0f0/333333?text=Knit+Tank",
    description: "A wardrobe staple. Soft cotton blend with a high neck.",
    inStock: true,
    colors: ["White", "Black", "Taupe"],
    sizes: ["XS", "S", "M", "L"],
    rating: 4.6,
    reviewCount: 150,
    tags: ["basics", "summer"],
    dateAdded: "2024-12-05",
    popularity: 100
  },
  {
    id: 7,
    name: "Wool Fedora",
    price: 95.00,
    category: "Hats",
    image: "https://via.placeholder.com/300x400/d3d3d3/333333?text=Wool+Fedora",
    description: "100% Wool felt with a structured brim. Adds a sophisticated touch to any coat.",
    inStock: true,
    colors: ["Camel", "Charcoal"],
    sizes: ["M", "L"],
    rating: 4.8,
    reviewCount: 19,
    tags: ["winter", "accessories"],
    dateAdded: "2024-11-01",
    popularity: 80
  },
  {
    id: 8,
    name: "Evening Maxi Dress",
    price: 220.00,
    category: "Dresses",
    image: "https://via.placeholder.com/300x400/c0c0c0/333333?text=Maxi+Dress",
    description: "Floor-length elegance. Features a deep V-neck and flowing silhouette.",
    inStock: true,
    colors: ["Midnight Blue", "Burgundy"],
    sizes: ["XS", "S", "M"],
    rating: 5,
    reviewCount: 5,
    tags: ["formal", "evening"],
    dateAdded: "2024-12-12",
    popularity: 65
  },
  {
    id: 9,
    name: "Oversized Cotton Tee",
    price: 55.00,
    category: "Tops",
    image: "https://via.placeholder.com/300x400/e5e5e5/333333?text=Cotton+Tee",
    description: "Heavyweight organic cotton. Boxy fit.",
    inStock: true,
    colors: ["White", "Black", "Grey"],
    sizes: ["S", "M", "L", "XL"],
    rating: 4.3,
    reviewCount: 60,
    tags: ["casual", "basics"],
    dateAdded: "2024-08-15",
    popularity: 85
  },
  {
    id: 10,
    name: "Mini Crossbody",
    price: 120.00,
    category: "Bags",
    image: "https://via.placeholder.com/300x400/dddddd/333333?text=Crossbody",
    description: "Compact and chic. Holds just the essentials.",
    inStock: false,
    colors: ["Red", "Black"],
    sizes: ["One Size"],
    rating: 4.4,
    reviewCount: 15,
    tags: ["accessories", "bag"],
    dateAdded: "2024-10-20",
    popularity: 70
  },
  {
    id: 11,
    name: "Summer Sundress",
    price: 85.00,
    category: "Dresses",
    image: "https://via.placeholder.com/300x400/f8f8f8/333333?text=Sundress",
    description: "Lightweight floral print dress for warm days.",
    inStock: true,
    colors: ["Floral Blue", "Floral Pink"],
    sizes: ["XS", "S", "M", "L"],
    rating: 4.7,
    reviewCount: 28,
    tags: ["summer", "casual"],
    dateAdded: "2024-06-01",
    popularity: 90
  },
  {
    id: 12,
    name: "Bucket Hat",
    price: 40.00,
    category: "Hats",
    image: "https://via.placeholder.com/300x400/eeeeee/333333?text=Bucket+Hat",
    description: "Trendy canvas bucket hat. Reversible design.",
    inStock: true,
    colors: ["Khaki", "Black"],
    sizes: ["One Size"],
    rating: 4.2,
    reviewCount: 35,
    tags: ["casual", "streetwear"],
    dateAdded: "2024-09-10",
    popularity: 82
  }
];
