'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { 
  Edit, 
  Settings, 
  Heart, 
  MessageCircle, 
  Share2, 
  Users, 
  Palette,
  Calendar,
  MapPin,
  Link,
  Camera,
  User
} from 'lucide-react';
import { mockArtworks, mockUsers } from '@/data/mockData';
import { Artwork, User as UserType } from '@/data/mockData';
import ArtworkCard from '@/components/artwork/ArtworkCard';

const ProfilePage: React.FC = () => {
  const { user } = useAuth();
  const router = useRouter();
  const [userArtworks, setUserArtworks] = useState<Artwork[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    bio: '',
    location: '',
    website: ''
  });

  useEffect(() => {
    if (!user) {
      router.push('/auth');
      return;
    }

    // Load user's artworks
    const artworks = mockArtworks.filter(artwork => artwork.artistId === user.id);
    setUserArtworks(artworks);

    // Initialize edit form
    setEditForm({
      bio: user.bio,
      location: 'San Francisco, CA', // Mock data
      website: 'https://example.com' // Mock data
    });
  }, [user, router]);

  const handleEditProfile = () => {
    setIsEditing(!isEditing);
  };

  const handleSaveProfile = () => {
    // In a real app, this would save to the backend
    console.log('Saving profile:', editForm);
    setIsEditing(false);
    alert('Profile updated successfully!');
  };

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

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900 pt-16">
      <div className="container mx-auto px-4 py-8">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gray-900/50 backdrop-blur-lg border border-purple-500/20 rounded-3xl p-8 mb-8"
        >
          <div className="flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-8">
            {/* Profile Picture */}
            <div className="relative">
              <motion.img
                whileHover={{ scale: 1.05 }}
                src={user.avatar}
                alt={user.username}
                className="w-32 h-32 rounded-full border-4 border-purple-500/30 shadow-lg"
              />
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="absolute bottom-2 right-2 p-2 bg-purple-500 rounded-full text-white hover:bg-purple-600 transition-colors"
              >
                <Camera className="w-4 h-4" />
              </motion.button>
            </div>

            {/* Profile Info */}
            <div className="flex-1 text-center md:text-left">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
                    {user.username}
                  </h1>
                  <div className="flex items-center justify-center md:justify-start space-x-4 text-gray-400 mb-4">
                    <div className="flex items-center space-x-1">
                      <Users className="w-4 h-4" />
                      <span>{user.followers} followers</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <User className="w-4 h-4" />
                      <span>{user.following} following</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>Joined {new Date(user.joinDate).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex space-x-3">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleEditProfile}
                    className="px-6 py-2 bg-gray-800/50 text-white font-semibold rounded-lg hover:bg-gray-700/50 transition-all duration-200 flex items-center space-x-2"
                  >
                    <Edit className="w-4 h-4" />
                    <span>{isEditing ? 'Cancel' : 'Edit Profile'}</span>
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-2 bg-gray-800/50 text-gray-400 rounded-lg hover:bg-gray-700/50 hover:text-white transition-all duration-200"
                  >
                    <Settings className="w-5 h-5" />
                  </motion.button>
                </div>
              </div>

              {/* Bio and Info */}
              {isEditing ? (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Bio
                    </label>
                    <textarea
                      value={editForm.bio}
                      onChange={(e) => setEditForm(prev => ({ ...prev, bio: e.target.value }))}
                      rows={3}
                      className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white placeholder-gray-400"
                      placeholder="Tell us about yourself..."
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Location
                      </label>
                      <input
                        type="text"
                        value={editForm.location}
                        onChange={(e) => setEditForm(prev => ({ ...prev, location: e.target.value }))}
                        className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white placeholder-gray-400"
                        placeholder="Your location"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Website
                      </label>
                      <input
                        type="url"
                        value={editForm.website}
                        onChange={(e) => setEditForm(prev => ({ ...prev, website: e.target.value }))}
                        className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white placeholder-gray-400"
                        placeholder="https://yourwebsite.com"
                      />
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleSaveProfile}
                    className="px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-200"
                  >
                    Save Changes
                  </motion.button>
                </div>
              ) : (
                <div>
                  <p className="text-gray-300 mb-4 max-w-2xl">
                    {editForm.bio}
                  </p>
                  <div className="flex flex-wrap items-center justify-center md:justify-start space-x-6 text-gray-400">
                    {editForm.location && (
                      <div className="flex items-center space-x-1">
                        <MapPin className="w-4 h-4" />
                        <span>{editForm.location}</span>
                      </div>
                    )}
                    {editForm.website && (
                      <div className="flex items-center space-x-1">
                        <Link className="w-4 h-4" />
                        <a 
                          href={editForm.website} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="hover:text-purple-400 transition-colors"
                        >
                          Website
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
        >
          {[
            { label: 'Artworks', value: userArtworks.length, icon: Palette },
            { label: 'Total Likes', value: userArtworks.reduce((sum, art) => sum + art.likes, 0), icon: Heart },
            { label: 'Comments', value: userArtworks.reduce((sum, art) => sum + art.comments.length, 0), icon: MessageCircle },
            { label: 'Followers', value: user.followers, icon: Users },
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

        {/* Artworks Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white flex items-center">
              <Palette className="w-6 h-6 mr-3 text-purple-400" />
              My Artworks ({userArtworks.length})
            </h2>
            {user.isArtist && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => router.push('/artist-dashboard')}
                className="px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-200"
              >
                Upload New Artwork
              </motion.button>
            )}
          </div>

          {userArtworks.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {userArtworks.map((artwork, index) => (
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
              <Palette className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">
                {user.isArtist ? 'No artworks yet' : 'No artworks to display'}
              </h3>
              <p className="text-gray-400 mb-6">
                {user.isArtist 
                  ? 'Start by uploading your first artwork!' 
                  : 'This user hasn\'t uploaded any artworks yet.'
                }
              </p>
              {user.isArtist && (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => router.push('/artist-dashboard')}
                  className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-200"
                >
                  Upload Artwork
                </motion.button>
              )}
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default ProfilePage;
