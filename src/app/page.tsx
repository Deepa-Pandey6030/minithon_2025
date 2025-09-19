'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import HeroSection from '@/components/sections/HeroSection';
import SearchBar from '@/components/search/SearchBar';
import ArtworkCard from '@/components/artwork/ArtworkCard';
import FloatingActionButtons from '@/components/layout/FloatingActionButtons';
import { mockArtworks, categories } from '@/data/mockData';
import { Artwork } from '@/data/mockData';
import img1 from '@/assets/image 1.jpg';
import img2 from '@/assets/image 2.jpg';
import img3 from '@/assets/image 3.jpg';
import img4 from '@/assets/image 4.jpg';
import img5 from '@/assets/image 5.jpg';
import img7 from '@/assets/image 7.jpg';
import img8 from '@/assets/image 8.jpg';
import img9 from '@/assets/image 9.jpg';

export default function HomePage() {
  const { user } = useAuth();
  const router = useRouter();
  const [artworks, setArtworks] = useState<Artwork[]>(mockArtworks);
  const [filteredArtworks, setFilteredArtworks] = useState<Artwork[]>(mockArtworks);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    // Redirect logged-in users to their appropriate dashboard
    if (user) {
      if (user.isArtist) {
        router.push('/artist-dashboard');
        return;
      } else {
        router.push('/user-dashboard');
        return;
      }
    }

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

    setFilteredArtworks(filtered);
  }, [artworks, selectedCategory, searchQuery, user, router]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleFilterChange = (category: string) => {
    setSelectedCategory(category);
  };

  const handleLike = (artworkId: string) => {
    console.log('Liked artwork:', artworkId);
  };

  const handleComment = (artworkId: string) => {
    console.log('Commented on artwork:', artworkId);
  };

  const handleShare = (artworkId: string) => {
    console.log('Shared artwork:', artworkId);
    // Simulate share functionality
    if (navigator.share) {
      navigator.share({
        title: 'Check out this amazing artwork!',
        text: 'I found this incredible piece of digital art',
        url: window.location.href
      });
    } else {
      // Fallback for browsers that don't support Web Share API
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900">
      {/* Hero Section */}
      <HeroSection />

      {/* Search and Filter Section */}
      <section className="py-16">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
              Discover Amazing Art
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Explore a world of creativity from talented artists around the globe
            </p>
          </motion.div>

          <SearchBar
            onSearch={handleSearch}
            onFilterChange={handleFilterChange}
            selectedCategory={selectedCategory}
            categories={categories}
          />
        </div>
      </section>

      {/* Artworks Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-white">
                {searchQuery ? `Search Results for "${searchQuery}"` : 
                 selectedCategory !== 'All' ? `${selectedCategory} Artworks` : 
                 'Featured Artworks'}
              </h3>
              <span className="text-gray-400">
                {filteredArtworks.length} {filteredArtworks.length === 1 ? 'artwork' : 'artworks'}
              </span>
            </div>
          </motion.div>

          {filteredArtworks.length > 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {filteredArtworks.map((artwork, index) => (
                <motion.div
                  key={artwork.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <ArtworkCard
                    artwork={{
                      ...artwork,
                      image: [img1, img2, img3, img4, img5, img7, img8, img9][index % 8] || artwork.image,
                    }}
                    onLike={handleLike}
                    onComment={handleComment}
                    onShare={handleShare}
                  />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-center py-16"
            >
              <div className="w-24 h-24 bg-gray-800/50 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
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
                }}
                className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-200"
              >
                Clear Filters
              </motion.button>
            </motion.div>
          )}
        </div>
      </section>

      {/* Call to Action */}
      {!user && (
        <section className="py-16">
          <div className="container mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-gray-900/50 backdrop-blur-lg border border-purple-500/20 rounded-3xl p-12 max-w-4xl mx-auto"
            >
              <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
                Join Our Creative Community
              </h2>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                Whether you're an artist looking to showcase your work or an art lover seeking inspiration, 
                our platform connects creators and enthusiasts worldwide.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => router.push('/auth')}
                  className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-200 shadow-lg hover:shadow-purple-500/25"
                >
                  Get Started
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => router.push('/explore')}
                  className="px-8 py-4 border-2 border-purple-500/50 text-purple-400 font-semibold rounded-lg hover:bg-purple-500/10 transition-all duration-200"
                >
                  Explore More
                </motion.button>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Floating Action Buttons */}
      <FloatingActionButtons />
    </div>
  );
}