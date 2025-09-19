'use client';

import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, MessageCircle, Share2, MoreHorizontal, Star, DollarSign, Gavel, CheckCircle, Mail, Facebook, Instagram, MessageCircle as WhatsApp } from 'lucide-react';
import { Artwork } from '@/data/mockData';

interface ArtworkCardProps {
  artwork: Artwork;
  onLike?: (artworkId: string) => void;
  onComment?: (artworkId: string) => void;
  onShare?: (artworkId: string) => void;
  onFavorite?: (artworkId: string) => void;
  onOpenLightbox?: (artworkId: string) => void;
}

const ArtworkCard: React.FC<ArtworkCardProps> = ({
  artwork,
  onLike,
  onComment,
  onShare,
  onFavorite,
  onOpenLightbox
}) => {
  const [isLiked, setIsLiked] = useState(false);
  const [likes, setLikes] = useState(artwork.likes);
  const [showComments, setShowComments] = useState(false);
  const [commentInput, setCommentInput] = useState('');
  const [comments, setComments] = useState(artwork.comments);
  const [isFavorited, setIsFavorited] = useState(artwork.isFavorited || false);
  const [isShareOpen, setIsShareOpen] = useState(false);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikes(prev => isLiked ? prev - 1 : prev + 1);
    onLike?.(artwork.id);
  };

  const handleComment = () => {
    setShowComments(!showComments);
    onComment?.(artwork.id);
  };

  const handleShare = () => {
    onShare?.(artwork.id);
    setIsShareOpen((v) => !v);
  };

  const handleFavorite = () => {
    setIsFavorited(!isFavorited);
    onFavorite?.(artwork.id);
  };

  const handleSubmitComment = () => {
    const text = commentInput.trim();
    if (!text) return;
    const newComment = {
      id: Math.random().toString(36).slice(2),
      userId: 'visitor',
      username: 'Visitor',
      avatar: `https://ui-avatars.com/api/?name=Visitor&background=random`,
      content: text,
      createdAt: new Date().toISOString(),
      likes: 0,
    };
    setComments((prev) => [newComment, ...prev]);
    setCommentInput('');
  };

  const shareUrls = useMemo(() => {
    const url = typeof window !== 'undefined' ? window.location.href : '';
    const text = encodeURIComponent(`Check out this artwork: ${artwork.title}`);
    return {
      whatsapp: `https://wa.me/?text=${text}%20${encodeURIComponent(url)}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      email: `mailto:?subject=${encodeURIComponent('Amazing Artwork')}&body=${text}%20${encodeURIComponent(url)}`,
      instagram: `https://www.instagram.com/`,
    };
  }, [artwork.title]);

  const getStatusIcon = () => {
    switch (artwork.status) {
      case 'Auctioned':
        return <Gavel className="w-3 h-3" />;
      case 'Sold':
        return <CheckCircle className="w-3 h-3" />;
      case 'For Sale':
        return <DollarSign className="w-3 h-3" />;
      default:
        return null;
    }
  };

  const getStatusColor = () => {
    switch (artwork.status) {
      case 'Auctioned':
        return 'bg-red-500/80 text-white';
      case 'Sold':
        return 'bg-green-500/80 text-white';
      case 'For Sale':
        return 'bg-blue-500/80 text-white';
      default:
        return 'bg-gray-500/80 text-white';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="group bg-gray-900/50 backdrop-blur-lg border border-gray-700/50 rounded-2xl overflow-hidden hover:border-purple-500/30 transition-all duration-300"
    >
      {/* Image Container */}
      <div className="relative overflow-hidden">
        <motion.img
          src={artwork.image}
          alt={artwork.title}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500 cursor-zoom-in"
          whileHover={{ scale: 1.05 }}
          onClick={() => onOpenLightbox?.(artwork.id)}
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Category Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileHover={{ opacity: 1, scale: 1 }}
          className="absolute top-4 left-4 px-3 py-1 bg-purple-500/80 backdrop-blur-sm text-white text-xs font-medium rounded-full"
        >
          {artwork.category}
          {artwork.subCategory && (
            <span className="ml-1 text-purple-200">• {artwork.subCategory}</span>
          )}
        </motion.div>

        {/* Status Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileHover={{ opacity: 1, scale: 1 }}
          className={`absolute top-4 right-4 px-3 py-1 ${getStatusColor()} backdrop-blur-sm text-xs font-medium rounded-full flex items-center space-x-1`}
        >
          {getStatusIcon()}
          <span>{artwork.status}</span>
        </motion.div>

        {/* Top-right Action Button */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileHover={{ opacity: 1, y: 0 }}
          className="absolute top-4 right-4 flex space-x-2"
        >
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="p-2 bg-black/50 backdrop-blur-sm text-white rounded-full hover:bg-black/70 transition-colors"
          >
            <MoreHorizontal className="w-4 h-4" />
          </motion.button>
        </motion.div>

        {/* Share dropdown */}
        {isShareOpen && (
          <div className="absolute top-12 right-4 bg-gray-900/95 border border-purple-500/20 rounded-lg shadow-lg backdrop-blur-lg p-2 z-10">
            <div className="flex flex-col space-y-1">
              <a href={shareUrls.whatsapp} target="_blank" className="flex items-center space-x-2 px-2 py-1 rounded text-green-400 hover:bg-gray-800/50">
                <WhatsApp className="w-4 h-4" />
                <span className="text-sm">WhatsApp</span>
              </a>
              <a href={shareUrls.email} className="flex items-center space-x-2 px-2 py-1 rounded text-blue-400 hover:bg-gray-800/50">
                <Mail className="w-4 h-4" />
                <span className="text-sm">Gmail</span>
              </a>
              <a href={shareUrls.facebook} target="_blank" className="flex items-center space-x-2 px-2 py-1 rounded text-blue-500 hover:bg-gray-800/50">
                <Facebook className="w-4 h-4" />
                <span className="text-sm">Facebook</span>
              </a>
              <a href={shareUrls.instagram} target="_blank" className="flex items-center space-x-2 px-2 py-1 rounded text-pink-400 hover:bg-gray-800/50">
                <Instagram className="w-4 h-4" />
                <span className="text-sm">Instagram</span>
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-white mb-1 group-hover:text-purple-400 transition-colors">
              {artwork.title}
            </h3>
            <p className="text-sm text-gray-400 mb-2 line-clamp-2">
              {artwork.description}
            </p>
          </div>
        </div>

        {/* Artist Info */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <img
              src={`https://ui-avatars.com/api/?name=${encodeURIComponent(artwork.artist)}&background=random`}
              alt={artwork.artist}
              className="w-8 h-8 rounded-full border border-purple-500/30"
            />
            <div>
              <p className="text-sm font-medium text-white">{artwork.artist}</p>
              <p className="text-xs text-gray-400">
                {new Date(artwork.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>
          
          {/* Price Display */}
          {artwork.price && (
            <div className="text-right">
              <p className="text-lg font-bold text-green-400">${artwork.price}</p>
              {artwork.isAuction && artwork.currentBid && (
                <p className="text-xs text-gray-400">Current: ${artwork.currentBid}</p>
              )}
            </div>
          )}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {artwork.tags.slice(0, 3).map((tag, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-gray-800/50 text-gray-300 text-xs rounded-full"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Engagement Stats */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleLike}
              className={`flex items-center space-x-1 px-2 py-1 rounded-lg transition-all duration-200 ${
                isLiked
                  ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                  : 'bg-gray-800/50 text-gray-400 hover:bg-gray-700/50 hover:text-red-400'
              }`}
            >
              <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
              <span className="text-sm font-medium">{likes}</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleComment}
              className="flex items-center space-x-1 px-2 py-1 bg-gray-800/50 text-gray-400 hover:bg-gray-700/50 hover:text-blue-400 rounded-lg transition-all duration-200"
            >
              <MessageCircle className="w-4 h-4" />
              <span className="text-sm font-medium">{comments.length}</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleFavorite}
              className={`flex items-center space-x-1 px-2 py-1 rounded-lg transition-all duration-200 ${
                isFavorited
                  ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                  : 'bg-gray-800/50 text-gray-400 hover:bg-gray-700/50 hover:text-yellow-400'
              }`}
            >
              <Star className={`w-4 h-4 ${isFavorited ? 'fill-current' : ''}`} />
            </motion.button>
          </div>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleShare}
            className="p-2 bg-gray-800/50 text-gray-400 hover:bg-gray-700/50 hover:text-green-400 rounded-lg transition-all duration-200"
          >
            <Share2 className="w-4 h-4" />
          </motion.button>
        </div>

        {/* Comments Section */}
        {showComments && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 pt-4 border-t border-gray-700/50"
          >
            {/* Add comment input */}
            <div className="flex items-center space-x-2 mb-4">
              <input
                value={commentInput}
                onChange={(e) => setCommentInput(e.target.value)}
                placeholder="Write a comment..."
                className="flex-1 px-3 py-2 bg-gray-800/60 text-gray-200 rounded-lg border border-gray-700/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleSubmitComment}
                className="px-3 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm rounded-lg"
              >
                Post
              </motion.button>
            </div>

            <div className="space-y-3">
              {comments.map((comment) => (
                <div key={comment.id} className="flex space-x-3">
                  <img
                    src={comment.avatar}
                    alt={comment.username}
                    className="w-6 h-6 rounded-full"
                  />
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="text-sm font-medium text-white">
                        {comment.username}
                      </span>
                      <span className="text-xs text-gray-400">
                        {new Date(comment.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-sm text-gray-300">{comment.content}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default ArtworkCard;
