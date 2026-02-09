const products = [
  {
    id: "1",
    name: "Classic Leather Wallet",
    description: "Handcrafted from premium full-grain leather, this classic bifold wallet features multiple card slots, a bill compartment, and a sleek minimalist design that ages beautifully over time.",
    price: 89.00,
    image: "assets/images/product-wallet.jpg",
    category: "wallets",
    rating: 4.8,
    reviews: 124,
    inStock: true,
    featured: true,
    sku: "WL-001"
  },
  {
    id: "2",
    name: "Premium Leather Belt",
    description: "A timeless accessory crafted from genuine Italian leather with a polished gold-tone buckle. This belt combines durability with elegance for any occasion.",
    price: 129.00,
    image: "assets/images/product-belt.jpg",
    category: "belts",
    rating: 4.9,
    reviews: 89,
    inStock: true,
    featured: true,
    sku: "BL-001"
  },
  {
    id: "3",
    name: "Handcrafted Messenger Bag",
    description: "Designed for the modern professional, this messenger bag features premium leather construction, multiple compartments for organization, and an adjustable shoulder strap for all-day comfort.",
    price: 299.00,
    image: "assets/images/product-messenger.jpg",
    category: "bags",
    rating: 4.7,
    reviews: 56,
    inStock: true,
    featured: true,
    sku: "BG-001"
  },
  {
    id: "4",
    name: "Vintage Leather Jacket",
    description: "A statement piece that combines classic biker styling with premium leather craftsmanship. Features zippered pockets, quilted lining, and a fit that gets better with age.",
    price: 499.00,
    image: "assets/images/product-jacket.jpg",
    category: "jackets",
    rating: 4.9,
    reviews: 42,
    inStock: true,
    featured: true,
    sku: "JK-001"
  },
  {
    id: "5",
    name: "Slim Card Holder",
    description: "Minimalist design meets maximum functionality. This slim card holder fits comfortably in any pocket while keeping your essential cards organized and accessible.",
    price: 49.00,
    image: "assets/images/product-cardholder.jpg",
    category: "wallets",
    rating: 4.6,
    reviews: 78,
    inStock: true,
    isNew: true,
    sku: "WL-002"
  },
  {
    id: "6",
    name: "Leather Watch Strap",
    description: "Upgrade your timepiece with this premium leather watch strap. Hand-stitched and available in multiple sizes for the perfect fit.",
    price: 69.00,
    image: "assets/images/product-watchstrap.jpg",
    category: "accessories",
    rating: 4.7,
    reviews: 34,
    inStock: true,
    isNew: true,
    sku: "AC-001"
  },
  {
    id: "7",
    name: "Travel Passport Cover",
    description: "Travel in style with this elegant passport cover. Features card slots for travel documents and boarding passes, all protected by premium leather.",
    price: 79.00,
    image: "assets/images/product-passport.jpg",
    category: "accessories",
    rating: 4.8,
    reviews: 45,
    inStock: true,
    isNew: true,
    sku: "AC-002"
  },
  {
    id: "8",
    name: "Leather Key Organizer",
    description: "Keep your keys organized and silent with this compact leather key organizer. Holds up to 6 keys in a sleek, pocket-friendly design.",
    price: 39.00,
    image: "assets/images/product-keyorganizer.jpg",
    category: "accessories",
    rating: 4.5,
    reviews: 67,
    inStock: true,
    isNew: true,
    sku: "AC-003"
  }
];

const categories = [
  {
    id: "1",
    name: "Wallets",
    slug: "wallets",
    image: "assets/images/category-wallets.jpg",
    productCount: 12
  },
  {
    id: "2",
    name: "Belts",
    slug: "belts",
    image: "assets/images/category-belts.jpg",
    productCount: 8
  },
  {
    id: "3",
    name: "Bags",
    slug: "bags",
    image: "assets/images/category-bags.jpg",
    productCount: 15
  },
  {
    id: "4",
    name: "Accessories",
    slug: "accessories",
    image: "assets/images/category-accessories.jpg",
    productCount: 20
  }
];

const testimonials = [
  {
    id: "1",
    name: "Sarah Johnson",
    avatar: "assets/images/testimonial-1.jpg",
    rating: 5,
    text: "The quality of my leather bag exceeded all expectations. You can feel the craftsmanship in every stitch. Absolutely worth every penny!"
  },
  {
    id: "2",
    name: "Michael Chen",
    avatar: "assets/images/testimonial-2.jpg",
    rating: 5,
    text: "I've owned my wallet for three years now and it looks even better than when I first got it. The patina that develops is simply beautiful."
  },
  {
    id: "3",
    name: "Emma Williams",
    avatar: "assets/images/testimonial-3.jpg",
    rating: 5,
    text: "Exceptional service and truly premium products. This is now my go-to for leather goods. Highly recommend to anyone looking for quality!"
  }
];

function getFeaturedProducts() {
  return products.filter(p => p.featured);
}

function getNewArrivals() {
  return products.filter(p => p.isNew);
}

function getProductsByCategory(category) {
  return products.filter(p => p.category === category);
}

function getProductById(id) {
  return products.find(p => p.id === id);
}
