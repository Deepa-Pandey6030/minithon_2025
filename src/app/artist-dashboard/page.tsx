'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { 
  Upload, 
  Image, 
  Palette, 
  Users, 
  Heart, 
  MessageCircle, 
  Share2,
  Plus,
  Edit,
  Trash2,
  Eye
} from 'lucide-react';
import { mockArtworks, mockUsers, categories } from '@/data/mockData';
import { Artwork, User } from '@/data/mockData';

const ArtistDashboard: React.FC = () => {
  const { user } = useAuth();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('upload');
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [otherArtists, setOtherArtists] = useState<User[]>([]);
  
  // Upload form state
  const [uploadForm, setUploadForm] = useState({
    title: '',
    description: '',
    category: 'Digital Painting',
    tags: '',
    image: null as File | null
  });

  useEffect(() => {
    if (!user) {
      router.push('/auth');
      return;
    }

    if (!user.isArtist) {
      router.push('/user-dashboard');
      return;
    }

    // Load user's artworks (filter mock data by current user)
    const userArtworks = mockArtworks.filter(artwork => artwork.artistId === user.id);
    setArtworks(userArtworks);

    // Load other artists
    const otherArtistsData = mockUsers.filter(u => u.id !== user.id && u.isArtist);
    setOtherArtists(otherArtistsData);
  }, [user, router]);

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!uploadForm.title || !uploadForm.description) {
      alert('Please fill in all required fields');
      return;
    }

    // Simulate upload
    const newArtwork: Artwork = {
      id: Date.now().toString(),
      title: uploadForm.title,
      description: uploadForm.description,
      artist: user?.username || 'Unknown',
      artistId: user?.id || '',
      category: uploadForm.category,
      image: uploadForm.image ? URL.createObjectURL(uploadForm.image) : 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=600&h=400&fit=crop',
      likes: 0,
      comments: [],
      createdAt: new Date().toISOString(),
      tags: uploadForm.tags.split(',').map(tag => tag.trim()).filter(tag => tag)
    };

    setArtworks(prev => [newArtwork, ...prev]);
    
    // Reset form
    setUploadForm({
      title: '',
      description: '',
      category: 'Digital Painting',
      tags: '',
      image: null
    });

    alert('Artwork uploaded successfully!');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadForm(prev => ({ ...prev, image: file }));
    }
  };

  const handleDeleteArtwork = (artworkId: string) => {
    if (confirm('Are you sure you want to delete this artwork?')) {
      setArtworks(prev => prev.filter(artwork => artwork.id !== artworkId));
    }
  };

  const tabs = [
    { id: 'upload', label: 'Upload Artwork', icon: Upload },
    { id: 'my-artworks', label: 'My Artworks', icon: Palette },
    { id: 'explore', label: 'Explore Artists', icon: Users },
  ];

  if (!user || !user.isArtist) {
    return null;
  }

  return (
    <ProtectedRoute requireAuth requireArtist>
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900 pt-16">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
            Artist Dashboard
          </h1>
          <p className="text-xl text-gray-300">
            Welcome back, {user.username}! Manage your creative portfolio.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
        >
          {[
            { label: 'Total Artworks', value: artworks.length, icon: Palette },
            { label: 'Total Likes', value: artworks.reduce((sum, art) => sum + art.likes, 0), icon: Heart },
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

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap justify-center gap-2 mb-8"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <motion.button
                key={tab.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/25'
                    : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700/50 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{tab.label}</span>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'upload' && (
            <motion.div
              key="upload"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              className="max-w-2xl mx-auto"
            >
              <div className="bg-gray-900/50 backdrop-blur-lg border border-purple-500/20 rounded-2xl p-8">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
                  <Upload className="w-6 h-6 mr-3 text-purple-400" />
                  Upload New Artwork
                </h2>

                <form onSubmit={handleUpload} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Artwork Title *
                    </label>
                    <input
                      type="text"
                      value={uploadForm.title}
                      onChange={(e) => setUploadForm(prev => ({ ...prev, title: e.target.value }))}
                      className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white placeholder-gray-400"
                      placeholder="Enter artwork title"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Description *
                    </label>
                    <textarea
                      value={uploadForm.description}
                      onChange={(e) => setUploadForm(prev => ({ ...prev, description: e.target.value }))}
                      rows={4}
                      className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white placeholder-gray-400"
                      placeholder="Describe your artwork..."
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Category
                    </label>
                    <select
                      value={uploadForm.category}
                      onChange={(e) => setUploadForm(prev => ({ ...prev, category: e.target.value }))}
                      className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white"
                    >
                      {categories.slice(1).map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Tags (comma-separated)
                    </label>
                    <input
                      type="text"
                      value={uploadForm.tags}
                      onChange={(e) => setUploadForm(prev => ({ ...prev, tags: e.target.value }))}
                      className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white placeholder-gray-400"
                      placeholder="e.g., digital, abstract, colorful"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Upload Image
                    </label>
                    <div className="border-2 border-dashed border-gray-600 rounded-lg p-6 text-center hover:border-purple-500 transition-colors">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="hidden"
                        id="image-upload"
                      />
                      <label htmlFor="image-upload" className="cursor-pointer">
                        <Image className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                        <p className="text-gray-400 mb-2">
                          {uploadForm.image ? uploadForm.image.name : 'Click to upload or drag and drop'}
                        </p>
                        <p className="text-sm text-gray-500">PNG, JPG, GIF up to 10MB</p>
                      </label>
                    </div>
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-200 shadow-lg hover:shadow-purple-500/25"
                  >
                    Upload Artwork
                  </motion.button>
                </form>
              </div>
            </motion.div>
          )}

          {activeTab === 'my-artworks' && (
            <motion.div
              key="my-artworks"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                  <Palette className="w-6 h-6 mr-3 text-purple-400" />
                  My Artworks ({artworks.length})
                </h2>
              </div>

              {artworks.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {artworks.map((artwork, index) => (
                    <motion.div
                      key={artwork.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-gray-900/50 backdrop-blur-lg border border-gray-700/50 rounded-2xl overflow-hidden hover:border-purple-500/30 transition-all duration-300"
                    >
                      <div className="relative">
                        <img
                          src={artwork.image}
                          alt={artwork.title}
                          className="w-full h-48 object-cover"
                        />
                        <div className="absolute top-2 right-2 flex space-x-1">
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="p-2 bg-black/50 backdrop-blur-sm text-white rounded-full hover:bg-black/70 transition-colors"
                          >
                            <Edit className="w-4 h-4" />
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => handleDeleteArtwork(artwork.id)}
                            className="p-2 bg-black/50 backdrop-blur-sm text-red-400 rounded-full hover:bg-red-500/20 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </motion.button>
                        </div>
                      </div>
                      <div className="p-4">
                        <h3 className="text-lg font-semibold text-white mb-2">{artwork.title}</h3>
                        <p className="text-sm text-gray-400 mb-3 line-clamp-2">{artwork.description}</p>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-purple-400">{artwork.category}</span>
                          <div className="flex items-center space-x-4 text-gray-400">
                            <div className="flex items-center space-x-1">
                              <Heart className="w-4 h-4" />
                              <span>{artwork.likes}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <MessageCircle className="w-4 h-4" />
                              <span>{artwork.comments.length}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Eye className="w-4 h-4" />
                              <span>0</span>
                            </div>
                          </div>
                        </div>
                      </div>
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
                  <h3 className="text-xl font-bold text-white mb-2">No artworks yet</h3>
                  <p className="text-gray-400 mb-6">Start by uploading your first artwork!</p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setActiveTab('upload')}
                    className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-200"
                  >
                    Upload Artwork
                  </motion.button>
                </motion.div>
              )}
            </motion.div>
          )}

          {activeTab === 'explore' && (
            <motion.div
              key="explore"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                  <Users className="w-6 h-6 mr-3 text-purple-400" />
                  Explore Other Artists
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {otherArtists.map((artist, index) => (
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
                      className="w-20 h-20 rounded-full mx-auto mb-4 border-2 border-purple-500/30"
                    />
                    <h3 className="text-xl font-bold text-white mb-2">{artist.username}</h3>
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
                      className="w-full py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-200"
                    >
                      Follow
                    </motion.button>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
    </ProtectedRoute>
  );
};

export default ArtistDashboard;
