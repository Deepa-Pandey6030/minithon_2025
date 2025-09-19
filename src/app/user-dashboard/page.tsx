'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { 
  Heart, 
  MessageCircle, 
  Share2, 
  Users, 
  Palette,
  TrendingUp,
  Star,
  Eye
} from 'lucide-react';
import { mockArtworks, mockUsers, categories } from '@/data/mockData';
import { Artwork, User } from '@/data/mockData';
import SearchBar from '@/components/search/SearchBar';
import ArtworkCard from '@/components/artwork/ArtworkCard';

const UserDashboard: React.FC = () => {
  const { user } = useAuth();
  const router = useRouter();
  const [artworks, setArtworks] = useState<Artwork[]>(mockArtworks);
  const [filteredArtworks, setFilteredArtworks] = useState<Artwork[]>(mockArtworks);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [followedArtists, setFollowedArtists] = useState<User[]>([]);
  const [likedArtworks, setLikedArtworks] = useState<string[]>([]);

  useEffect(() => {
    if (!user) {
      router.push('/auth');
      return;
    }

    if (user.isArtist) {
      router.push('/artist-dashboard');
      return;
    }

    // Load followed artists (mock data)
    const followed = mockUsers.filter(u => u.isArtist).slice(0, 3);
    setFollowedArtists(followed);
  }, [user, router]);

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

    setFilteredArtworks(filtered);
  }, [artworks, selectedCategory, searchQuery]);

  const handleLike = (artworkId: string) => {
    setLikedArtworks(prev => 
      prev.includes(artworkId) 
        ? prev.filter(id => id !== artworkId)
        : [...prev, artworkId]
    );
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

  const handleFollowArtist = (artistId: string) => {
    const artist = mockUsers.find(u => u.id === artistId);
    if (artist && !followedArtists.find(a => a.id === artistId)) {
      setFollowedArtists(prev => [...prev, artist]);
    }
  };

  const handleUnfollowArtist = (artistId: string) => {
    setFollowedArtists(prev => prev.filter(artist => artist.id !== artistId));
  };

  if (!user || user.isArtist) {
    return null;
  }

  return (
    <ProtectedRoute requireAuth requireUser>
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900 pt-16">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
            Welcome, {user.username}!
          </h1>
          <p className="text-xl text-gray-300">
            Discover amazing artworks and connect with talented artists.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
        >
          {[
            { label: 'Artworks Liked', value: likedArtworks.length, icon: Heart },
            { label: 'Artists Followed', value: followedArtists.length, icon: Users },
            { label: 'Artworks Viewed', value: 42, icon: Eye },
            { label: 'Achievements', value: 3, icon: Star },
          ].map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="bg-gray-900/50 backdrop-blur-lg border border-purple-500/20 rounded-2xl p-6 text-center"
              >
                <Icon className="w-8 h-8 text-purple-400 mx-auto mb-3" />
                <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-gray-400">{stat.label}</div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-8"
        >
          <SearchBar
            onSearch={setSearchQuery}
            onFilterChange={setSelectedCategory}
            selectedCategory={selectedCategory}
            categories={categories}
          />
        </motion.div>

        {/* Followed Artists */}
        {followedArtists.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mb-8"
          >
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
              <Users className="w-6 h-6 mr-3 text-purple-400" />
              Artists You Follow
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {followedArtists.map((artist, index) => (
                <motion.div
                  key={artist.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gray-900/50 backdrop-blur-lg border border-gray-700/50 rounded-2xl p-6 hover:border-purple-500/30 transition-all duration-300"
                >
                  <div className="flex items-center space-x-4 mb-4">
                    <img
                      src={artist.avatar}
                      alt={artist.username}
                      className="w-12 h-12 rounded-full border-2 border-purple-500/30"
                    />
                    <div>
                      <h3 className="text-lg font-semibold text-white">{artist.username}</h3>
                      <p className="text-sm text-gray-400">{artist.followers} followers</p>
                    </div>
                  </div>
                  <p className="text-gray-300 text-sm mb-4 line-clamp-2">{artist.bio}</p>
                  <div className="flex space-x-2">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleUnfollowArtist(artist.id)}
                      className="flex-1 py-2 bg-red-500/20 text-red-400 font-semibold rounded-lg hover:bg-red-500/30 transition-all duration-200"
                    >
                      Unfollow
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 py-2 bg-purple-500/20 text-purple-400 font-semibold rounded-lg hover:bg-purple-500/30 transition-all duration-200"
                    >
                      View Profile
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Trending Artworks */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-8"
        >
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
            <TrendingUp className="w-6 h-6 mr-3 text-purple-400" />
            {searchQuery ? `Search Results for "${searchQuery}"` : 
             selectedCategory !== 'All' ? `${selectedCategory} Artworks` : 
             'Trending Artworks'}
          </h2>
          
          {filteredArtworks.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredArtworks.map((artwork, index) => (
                <motion.div
                  key={artwork.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <ArtworkCard
                    artwork={artwork}
                    onLike={handleLike}
                    onComment={handleComment}
                    onShare={handleShare}
                  />
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-16"
            >
              <div className="w-24 h-24 bg-gray-800/50 rounded-full flex items-center justify-center mx-auto mb-6">
                <Palette className="w-12 h-12 text-gray-400" />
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
        </motion.div>

        {/* Discover New Artists */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mb-8"
        >
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
            <Star className="w-6 h-6 mr-3 text-purple-400" />
            Discover New Artists
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockUsers.filter(u => u.isArtist && !followedArtists.find(a => a.id === u.id)).slice(0, 3).map((artist, index) => (
              <motion.div
                key={artist.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-900/50 backdrop-blur-lg border border-gray-700/50 rounded-2xl p-6 text-center hover:border-purple-500/30 transition-all duration-300"
              >
                <img
                  src={artist.avatar}
                  alt={artist.username}
                  className="w-16 h-16 rounded-full mx-auto mb-4 border-2 border-purple-500/30"
                />
                <h3 className="text-lg font-bold text-white mb-2">{artist.username}</h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">{artist.bio}</p>
                <div className="flex justify-center space-x-4 text-sm text-gray-400 mb-4">
                  <div>
                    <div className="font-semibold text-white">{artist.followers}</div>
                    <div>Followers</div>
                  </div>
                  <div>
                    <div className="font-semibold text-white">{artist.following}</div>
                    <div>Following</div>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleFollowArtist(artist.id)}
                  className="w-full py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-200"
                >
                  Follow
                </motion.button>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
    </ProtectedRoute>
  );
};

export default UserDashboard;
