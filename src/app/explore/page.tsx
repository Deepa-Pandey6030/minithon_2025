'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import SearchBar from '@/components/search/SearchBar';
import ArtworkCard from '@/components/artwork/ArtworkCard';
import Lightbox from '@/components/artwork/Lightbox';
import img1 from '@/assets/image 1.jpg';
import img2 from '@/assets/image 2.jpg';
import img3 from '@/assets/image 3.jpg';
import img4 from '@/assets/image 4.jpg';
import img5 from '@/assets/image 5.jpg';
import img7 from '@/assets/image 7.jpg';
import img8 from '@/assets/image 8.jpg';
import img9 from '@/assets/image 9.jpg';
import { mockArtworks, categories } from '@/data/mockData';
import { Artwork } from '@/data/mockData';
import { Search, Filter, TrendingUp } from 'lucide-react';

const ExplorePage: React.FC = () => {
  const { user } = useAuth();
  const router = useRouter();
  const [artworks, setArtworks] = useState<Artwork[]>(mockArtworks);
  const [filteredArtworks, setFilteredArtworks] = useState<Artwork[]>(mockArtworks);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('trending');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const assetImages = [img1, img2, img3, img4, img5, img7, img8, img9];

  useEffect(() => {
    let filtered = artworks;

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(artwork => artwork.category === selectedCategory);
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(artwork =>
        artwork.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        artwork.artist.toLowerCase().includes(searchQuery.toLowerCase()) ||
        artwork.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
        artwork.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Sort artworks
    switch (sortBy) {
      case 'trending':
        filtered = filtered.sort((a, b) => b.likes - a.likes);
        break;
      case 'newest':
        filtered = filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
      case 'oldest':
        filtered = filtered.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
        break;
      case 'most-liked':
        filtered = filtered.sort((a, b) => b.likes - a.likes);
        break;
    }

    setFilteredArtworks(filtered);
  }, [artworks, selectedCategory, searchQuery, sortBy]);

  const handleLike = (artworkId: string) => {
    console.log('Liked artwork:', artworkId);
  };

  const handleComment = (artworkId: string) => {
    console.log('Commented on artwork:', artworkId);
  };

  const handleShare = (artworkId: string) => {
    console.log('Shared artwork:', artworkId);
    if (navigator.share) {
      navigator.share({
        title: 'Check out this amazing artwork!',
        text: 'I found this incredible piece of digital art',
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  const idToIndex: Record<string, number> = Object.fromEntries(filteredArtworks.map((a, i) => [a.id, i]));
  const images = filteredArtworks.map((a, i) => assetImages[i % assetImages.length] || a.image);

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
              <Search className="w-8 h-8 text-white" />
            </motion.div>
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center"
            >
              <TrendingUp className="w-6 h-6 text-white" />
            </motion.div>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
            Explore Artworks
          </h1>
          <p className="text-xl text-gray-300">
            Discover amazing digital art from talented creators worldwide
          </p>
        </motion.div>

        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <SearchBar
            onSearch={setSearchQuery}
            onFilterChange={setSelectedCategory}
            selectedCategory={selectedCategory}
            categories={categories}
          />
        </motion.div>

        {/* Sort Options */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap justify-center gap-2 mb-8"
        >
          {[
            { id: 'trending', label: 'Trending', icon: TrendingUp },
            { id: 'newest', label: 'Newest', icon: Search },
            { id: 'oldest', label: 'Oldest', icon: Filter },
            { id: 'most-liked', label: 'Most Liked', icon: TrendingUp },
          ].map((option) => {
            const Icon = option.icon;
            return (
              <motion.button
                key={option.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSortBy(option.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  sortBy === option.id
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/25'
                    : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700/50 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{option.label}</span>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Results Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex items-center justify-between mb-6"
        >
          <h2 className="text-2xl font-bold text-white">
            {searchQuery ? `Search Results for "${searchQuery}"` : 
             selectedCategory !== 'All' ? `${selectedCategory} Artworks` : 
             'All Artworks'}
          </h2>
          <span className="text-gray-400">
            {filteredArtworks.length} {filteredArtworks.length === 1 ? 'artwork' : 'artworks'}
          </span>
        </motion.div>

        {/* Artworks Grid */}
        {filteredArtworks.length > 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {filteredArtworks.map((artwork, index) => (
              <motion.div
                key={artwork.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <ArtworkCard
                  artwork={{ ...artwork, image: assetImages[index % assetImages.length] || artwork.image }}
                  onLike={handleLike}
                  onComment={handleComment}
                  onShare={handleShare}
                  onOpenLightbox={(id) => {
                    const i = idToIndex[id] ?? 0;
                    setLightboxIndex(i);
                    setLightboxOpen(true);
                  }}
                />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-16"
          >
            <div className="w-24 h-24 bg-gray-800/50 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">No artworks found</h3>
            <p className="text-gray-400 mb-6">
              Try adjusting your search or filter criteria
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
                setSortBy('trending');
              }}
              className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-200"
            >
              Clear Filters
            </motion.button>
          </motion.div>
        )}
      </div>
      <Lightbox images={images} initialIndex={lightboxIndex} isOpen={lightboxOpen} onClose={() => setLightboxOpen(false)} />
    </div>
  );
};

export default ExplorePage;
