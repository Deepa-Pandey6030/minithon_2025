'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { mockRetailers } from '@/data/mockData';
import { Retailer } from '@/data/mockData';
import { 
  Search, 
  Filter, 
  Star, 
  ShoppingCart, 
  Heart, 
  Package, 
  Truck, 
  Shield, 
  Award,
  Palette,
  PenTool,
  BookOpen,
  Sticker
} from 'lucide-react';

// Extended stationery products data
interface StationeryProduct {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  image: string;
  description: string;
  features: string[];
  rating: number;
  reviews: number;
  inStock: boolean;
  isPremium: boolean;
  isPopular: boolean;
  retailer: string;
  tags: string[];
}

const stationeryProducts: StationeryProduct[] = [
  {
    id: "1",
    name: "Premium Sketchbook Pro",
    category: "Sketchbooks",
    price: 24.99,
    originalPrice: 34.99,
    image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=300&fit=crop",
    description: "High-quality acid-free paper perfect for all drawing mediums",
    features: ["Acid-free paper", "Spiral bound", "200 pages", "Mixed media compatible"],
    rating: 4.8,
    reviews: 1247,
    inStock: true,
    isPremium: true,
    isPopular: true,
    retailer: "Art Supply Co.",
    tags: ["sketchbook", "premium", "mixed-media"]
  },
  {
    id: "2",
    name: "Professional Watercolor Set",
    category: "Paints",
    price: 89.99,
    originalPrice: 119.99,
    image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=300&fit=crop",
    description: "24-color professional watercolor set with premium pigments",
    features: ["24 colors", "Professional grade", "Lightfast pigments", "Travel case"],
    rating: 4.9,
    reviews: 892,
    inStock: true,
    isPremium: true,
    isPopular: true,
    retailer: "Art Supply Co.",
    tags: ["watercolor", "professional", "pigments"]
  },
  {
    id: "3",
    name: "Digital Drawing Tablet",
    category: "Digital Tools",
    price: 299.99,
    originalPrice: 399.99,
    image: "https://images.unsplash.com/photo-1556438064-2d7646166914?w=400&h=300&fit=crop",
    description: "High-resolution drawing tablet with pressure sensitivity",
    features: ["8192 pressure levels", "10.1 inch display", "USB-C connection", "Battery-free pen"],
    rating: 4.7,
    reviews: 2156,
    inStock: true,
    isPremium: true,
    isPopular: false,
    retailer: "Art Supply Co.",
    tags: ["tablet", "digital", "drawing"]
  },
  {
    id: "4",
    name: "Artist Pencil Set",
    category: "Drawing Tools",
    price: 19.99,
    originalPrice: 29.99,
    image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=300&fit=crop",
    description: "Complete set of graphite pencils for all drawing needs",
    features: ["12 pencils", "HB to 8B range", "Premium graphite", "Wooden case"],
    rating: 4.6,
    reviews: 1873,
    inStock: true,
    isPremium: false,
    isPopular: true,
    retailer: "Art Supply Co.",
    tags: ["pencils", "graphite", "drawing"]
  },
  {
    id: "5",
    name: "Custom Art Prints",
    category: "Printing",
    price: 12.99,
    originalPrice: 15.99,
    image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=300&fit=crop",
    description: "High-quality art prints on premium paper",
    features: ["Archival quality", "Multiple sizes", "Fast printing", "Custom framing"],
    rating: 4.5,
    reviews: 634,
    inStock: true,
    isPremium: false,
    isPopular: false,
    retailer: "Print & Frame Studio",
    tags: ["prints", "custom", "framing"]
  },
  {
    id: "6",
    name: "Designer Stickers Pack",
    category: "Accessories",
    price: 8.99,
    originalPrice: 12.99,
    image: "https://images.unsplash.com/photo-1556438064-2d7646166914?w=400&h=300&fit=crop",
    description: "Creative sticker pack for artists and designers",
    features: ["50+ designs", "Waterproof", "Multiple themes", "Easy application"],
    rating: 4.4,
    reviews: 421,
    inStock: true,
    isPremium: false,
    isPopular: true,
    retailer: "Stationery Design Co.",
    tags: ["stickers", "design", "creative"]
  }
];

const categories = [
  "All",
  "Sketchbooks",
  "Paints",
  "Digital Tools",
  "Drawing Tools",
  "Printing",
  "Accessories"
];

const StationeryPage: React.FC = () => {
  const { user } = useAuth();
  const router = useRouter();
  const [products, setProducts] = useState<StationeryProduct[]>(stationeryProducts);
  const [filteredProducts, setFilteredProducts] = useState<StationeryProduct[]>(stationeryProducts);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('popular');
  const [cart, setCart] = useState<string[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    let filtered = products;

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    // Sort products
    switch (sortBy) {
      case 'popular':
        filtered = filtered.sort((a, b) => b.reviews - a.reviews);
        break;
      case 'rating':
        filtered = filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'price-low':
        filtered = filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered = filtered.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        filtered = filtered.sort((a, b) => b.id.localeCompare(a.id));
        break;
    }

    setFilteredProducts(filtered);
  }, [products, selectedCategory, searchQuery, sortBy]);

  const handleAddToCart = (productId: string) => {
    setCart(prev => [...prev, productId]);
    // In a real app, this would add to cart and show notification
    alert('Product added to cart!');
  };

  const handleToggleFavorite = (productId: string) => {
    setFavorites(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Sketchbooks':
        return <BookOpen className="w-5 h-5" />;
      case 'Paints':
        return <Palette className="w-5 h-5" />;
      case 'Digital Tools':
        return <PenTool className="w-5 h-5" />;
      case 'Drawing Tools':
        return <PenTool className="w-5 h-5" />;
      case 'Printing':
        return <Package className="w-5 h-5" />;
      case 'Accessories':
        return <Sticker className="w-5 h-5" />;
      default:
        return <Package className="w-5 h-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900 pt-16">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="flex items-center justify-center mb-6">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mr-4"
            >
              <Package className="w-8 h-8 text-white" />
            </motion.div>
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center"
            >
              <ShoppingCart className="w-6 h-6 text-white" />
            </motion.div>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
            Premium Stationery
          </h1>
          <p className="text-xl text-gray-300">
            Discover high-quality art supplies and stationery for creative professionals
          </p>
        </motion.div>

        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <div className="max-w-4xl mx-auto">
            {/* Search Bar */}
            <div className="relative mb-6">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search stationery products..."
                className="w-full pl-12 pr-4 py-4 bg-gray-900/50 backdrop-blur-lg border border-gray-700/50 rounded-2xl text-white placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 text-lg"
              />
            </div>

            {/* Category and Sort Filters */}
            <div className="flex flex-wrap justify-center gap-2 mb-4">
              {categories.map((category) => (
                <motion.button
                  key={category}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedCategory(category)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                    selectedCategory === category
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/25'
                      : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700/50 hover:text-white'
                  }`}
                >
                  {getCategoryIcon(category)}
                  <span>{category}</span>
                </motion.button>
              ))}
            </div>

            {/* Sort Options */}
            <div className="flex flex-wrap justify-center gap-2">
              {[
                { id: 'popular', label: 'Most Popular', icon: Star },
                { id: 'rating', label: 'Highest Rated', icon: Award },
                { id: 'price-low', label: 'Price: Low to High', icon: Filter },
                { id: 'price-high', label: 'Price: High to Low', icon: Filter },
                { id: 'newest', label: 'Newest', icon: Filter },
              ].map((option) => {
                const Icon = option.icon;
                return (
                  <motion.button
                    key={option.id}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSortBy(option.id)}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-lg font-medium transition-all duration-200 text-sm ${
                      sortBy === option.id
                        ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg shadow-blue-500/25'
                        : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700/50 hover:text-white'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{option.label}</span>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Results Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex items-center justify-between mb-6"
        >
          <h2 className="text-2xl font-bold text-white">
            {searchQuery ? `Search Results for "${searchQuery}"` : 
             selectedCategory !== 'All' ? `${selectedCategory} Products` : 
             'All Products'}
          </h2>
          <span className="text-gray-400">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
          </span>
        </motion.div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredProducts.map((product, index) => {
              const isInCart = cart.includes(product.id);
              const isFavorited = favorites.includes(product.id);
              
              return (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gray-900/50 backdrop-blur-lg border border-gray-700/50 rounded-2xl overflow-hidden hover:border-purple-500/30 transition-all duration-300"
                >
                  {/* Product Image */}
                  <div className="relative overflow-hidden">
                    <motion.img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                      whileHover={{ scale: 1.05 }}
                    />
                    
                    {/* Badges */}
                    <div className="absolute top-4 left-4 flex flex-col space-y-2">
                      {product.isPremium && (
                        <span className="px-2 py-1 bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-xs font-medium rounded-full">
                          Premium
                        </span>
                      )}
                      {product.isPopular && (
                        <span className="px-2 py-1 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-medium rounded-full">
                          Popular
                        </span>
                      )}
                      {product.originalPrice && (
                        <span className="px-2 py-1 bg-green-500 text-white text-xs font-medium rounded-full">
                          Sale
                        </span>
                      )}
                    </div>

                    {/* Favorite Button */}
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => handleToggleFavorite(product.id)}
                      className={`absolute top-4 right-4 p-2 rounded-full transition-all duration-200 ${
                        isFavorited
                          ? 'bg-red-500 text-white'
                          : 'bg-black/50 text-white hover:bg-red-500'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${isFavorited ? 'fill-current' : ''}`} />
                    </motion.button>
                  </div>

                  {/* Product Info */}
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-purple-400 font-medium">{product.category}</span>
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="text-sm text-gray-300">{product.rating}</span>
                        <span className="text-xs text-gray-400">({product.reviews})</span>
                      </div>
                    </div>

                    <h3 className="text-lg font-bold text-white mb-2">{product.name}</h3>
                    <p className="text-gray-300 text-sm mb-4 line-clamp-2">{product.description}</p>

                    {/* Features */}
                    <div className="mb-4">
                      <div className="flex flex-wrap gap-1">
                        {product.features.slice(0, 2).map((feature, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-1 bg-gray-800/50 text-gray-300 text-xs rounded-full"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Price */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-2">
                        <span className="text-xl font-bold text-white">${product.price}</span>
                        {product.originalPrice && (
                          <span className="text-sm text-gray-400 line-through">${product.originalPrice}</span>
                        )}
                      </div>
                      <span className="text-sm text-gray-400">{product.retailer}</span>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex space-x-2">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleAddToCart(product.id)}
                        disabled={!product.inStock}
                        className={`flex-1 py-2 font-semibold rounded-lg transition-all duration-200 flex items-center justify-center space-x-2 ${
                          !product.inStock
                            ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                            : isInCart
                            ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                            : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600'
                        }`}
                      >
                        <ShoppingCart className="w-4 h-4" />
                        <span>{!product.inStock ? 'Out of Stock' : isInCart ? 'In Cart' : 'Add to Cart'}</span>
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-16"
          >
            <div className="w-24 h-24 bg-gray-800/50 rounded-full flex items-center justify-center mx-auto mb-6">
              <Package className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">No products found</h3>
            <p className="text-gray-400 mb-6">
              Try adjusting your search criteria
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
                setSortBy('popular');
              }}
              className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-200"
            >
              Clear Filters
            </motion.button>
          </motion.div>
        )}

        {/* Features Section */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <div className="bg-gray-900/50 backdrop-blur-lg border border-purple-500/20 rounded-3xl p-8">
            <h2 className="text-3xl font-bold text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-8">
              Why Choose Our Stationery?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Premium Quality</h3>
                <p className="text-gray-300">Only the finest materials and craftsmanship for professional artists</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Truck className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Fast Shipping</h3>
                <p className="text-gray-300">Quick and secure delivery to get your supplies when you need them</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Expert Curated</h3>
                <p className="text-gray-300">Handpicked by professional artists and art educators</p>
              </div>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default StationeryPage;
