'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { mockUsers, mockArtworks } from '@/data/mockData';
import { User, Artwork } from '@/data/mockData';
import { Users, Search, Filter, Heart, MessageCircle, Share2, UserPlus, UserMinus, Mail } from 'lucide-react';

const ArtistsPage: React.FC = () => {
  const { user } = useAuth();
  const router = useRouter();
  const [artists, setArtists] = useState<User[]>([]);
  const [filteredArtists, setFilteredArtists] = useState<User[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('followers');
  const [followedArtists, setFollowedArtists] = useState<string[]>([]);

  useEffect(() => {
    // Load artists (users with isArtist: true)
    const artistUsers = mockUsers.filter(u => u.isArtist);
    setArtists(artistUsers);
    setFilteredArtists(artistUsers);
  }, []);

  useEffect(() => {
    let filtered = artists;

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(artist =>
        artist.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
        artist.bio.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Sort artists
    switch (sortBy) {
      case 'followers':
        filtered = filtered.sort((a, b) => b.followers - a.followers);
        break;
      case 'newest':
        filtered = filtered.sort((a, b) => new Date(b.joinDate).getTime() - new Date(a.joinDate).getTime());
        break;
      case 'alphabetical':
        filtered = filtered.sort((a, b) => a.username.localeCompare(b.username));
        break;
    }

    setFilteredArtists(filtered);
  }, [artists, searchQuery, sortBy]);

  const handleFollow = (artistId: string) => {
    setFollowedArtists(prev => 
      prev.includes(artistId) 
        ? prev.filter(id => id !== artistId)
        : [...prev, artistId]
    );
  };

  const getArtistArtworks = (artistId: string): Artwork[] => {
    return mockArtworks.filter(artwork => artwork.artistId === artistId);
  };

  const getTotalLikes = (artistId: string): number => {
    const artistArtworks = getArtistArtworks(artistId);
    return artistArtworks.reduce((sum, artwork) => sum + artwork.likes, 0);
  };

  const handleEmailArtist = (artistEmail: string, artistName: string) => {
    const subject = encodeURIComponent(`Inquiry from Digital Art Portfolio - ${artistName}`);
    const body = encodeURIComponent(`Hello ${artistName},\n\nI came across your profile on the Digital Art Portfolio platform and I'm interested in your work. I would love to connect with you.\n\nBest regards,`);
    const mailtoLink = `mailto:${artistEmail}?subject=${subject}&body=${body}`;
    window.open(mailtoLink, '_blank');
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
              <Users className="w-8 h-8 text-white" />
            </motion.div>
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center"
            >
              <UserPlus className="w-6 h-6 text-white" />
            </motion.div>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
            Discover Artists
          </h1>
          <p className="text-xl text-gray-300">
            Connect with talented digital artists and explore their creative journeys
          </p>
        </motion.div>

        {/* Search and Sort */}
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
                placeholder="Search artists by name or bio..."
                className="w-full pl-12 pr-4 py-4 bg-gray-900/50 backdrop-blur-lg border border-gray-700/50 rounded-2xl text-white placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 text-lg"
              />
            </div>

            {/* Sort Options */}
            <div className="flex flex-wrap justify-center gap-2">
              {[
                { id: 'followers', label: 'Most Followers', icon: Users },
                { id: 'newest', label: 'Newest', icon: Filter },
                { id: 'alphabetical', label: 'A-Z', icon: Search },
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
            {searchQuery ? `Search Results for "${searchQuery}"` : 'All Artists'}
          </h2>
          <span className="text-gray-400">
            {filteredArtists.length} {filteredArtists.length === 1 ? 'artist' : 'artists'}
          </span>
        </motion.div>

        {/* Artists Grid */}
        {filteredArtists.length > 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredArtists.map((artist, index) => {
              const artistArtworks = getArtistArtworks(artist.id);
              const totalLikes = getTotalLikes(artist.id);
              const isFollowed = followedArtists.includes(artist.id);
              
              return (
                <motion.div
                  key={artist.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gray-900/50 backdrop-blur-lg border border-gray-700/50 rounded-2xl p-6 hover:border-purple-500/30 transition-all duration-300"
                >
                  {/* Artist Header */}
                  <div className="flex items-center space-x-4 mb-4">
                    <img
                      src={artist.avatar}
                      alt={artist.username}
                      className="w-16 h-16 rounded-full border-2 border-purple-500/30"
                    />
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white mb-1">{artist.username}</h3>
                      <p className="text-sm text-gray-400">
                        Joined {new Date(artist.joinDate).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  {/* Bio */}
                  <p className="text-gray-300 text-sm mb-4 line-clamp-3">{artist.bio}</p>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div className="text-center">
                      <div className="text-lg font-bold text-white">{artist.followers}</div>
                      <div className="text-xs text-gray-400">Followers</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-white">{artistArtworks.length}</div>
                      <div className="text-xs text-gray-400">Artworks</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-white">{totalLikes}</div>
                      <div className="text-xs text-gray-400">Likes</div>
                    </div>
                  </div>

                  {/* Sample Artworks */}
                  {artistArtworks.length > 0 && (
                    <div className="mb-4">
                      <h4 className="text-sm font-medium text-gray-400 mb-2">Recent Artworks</h4>
                      <div className="grid grid-cols-3 gap-2">
                        {artistArtworks.slice(0, 3).map((artwork) => (
                          <img
                            key={artwork.id}
                            src={artwork.image}
                            alt={artwork.title}
                            className="w-full h-16 object-cover rounded-lg"
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex space-x-2">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleFollow(artist.id)}
                      className={`flex-1 py-2 font-semibold rounded-lg transition-all duration-200 flex items-center justify-center space-x-2 ${
                        isFollowed
                          ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30'
                          : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600'
                      }`}
                    >
                      {isFollowed ? (
                        <>
                          <UserMinus className="w-4 h-4" />
                          <span>Unfollow</span>
                        </>
                      ) : (
                        <>
                          <UserPlus className="w-4 h-4" />
                          <span>Follow</span>
                        </>
                      )}
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => router.push(`/profile/${artist.id}`)}
                      className="px-4 py-2 bg-gray-800/50 text-gray-300 hover:bg-gray-700/50 hover:text-white rounded-lg transition-all duration-200"
                    >
                      View Profile
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleEmailArtist(artist.email, artist.username)}
                      className="px-4 py-2 bg-blue-500/20 text-blue-400 hover:bg-blue-500/30 hover:text-blue-300 rounded-lg transition-all duration-200"
                      title="Email Artist"
                    >
                      <Mail className="w-4 h-4" />
                    </motion.button>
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
              <Users className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">No artists found</h3>
            <p className="text-gray-400 mb-6">
              Try adjusting your search criteria
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setSearchQuery('');
                setSortBy('followers');
              }}
              className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-200"
            >
              Clear Search
            </motion.button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default ArtistsPage;
