'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { 
  Gavel, 
  Clock, 
  DollarSign, 
  Users, 
  TrendingUp,
  Heart,
  MessageCircle,
  Share2,
  Star,
  X
} from 'lucide-react';
import { mockArtworks, mockUsers } from '@/data/mockData';
import { Artwork, Bid } from '@/data/mockData';

const AuctionsPage: React.FC = () => {
  const { user } = useAuth();
  const router = useRouter();
  const [auctionArtworks, setAuctionArtworks] = useState<Artwork[]>([]);
  const [soldArtworks, setSoldArtworks] = useState<Artwork[]>([]);
  const [selectedArtwork, setSelectedArtwork] = useState<Artwork | null>(null);
  const [bidAmount, setBidAmount] = useState('');
  const [bidHistory, setBidHistory] = useState<Bid[]>([]);
  const [timeLeft, setTimeLeft] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    // Filter auction and sold artworks
    const auctions = mockArtworks.filter(artwork => artwork.isAuction && artwork.status === 'Auctioned');
    const sold = mockArtworks.filter(artwork => artwork.status === 'Sold');
    
    setAuctionArtworks(auctions);
    setSoldArtworks(sold);

    // Initialize countdown timers
    const timers: { [key: string]: string } = {};
    auctions.forEach(artwork => {
      if (artwork.auctionEndTime) {
        timers[artwork.id] = calculateTimeLeft(artwork.auctionEndTime);
      }
    });
    setTimeLeft(timers);

    // Update timers every second
    const interval = setInterval(() => {
      const updatedTimers: { [key: string]: string } = {};
      auctions.forEach(artwork => {
        if (artwork.auctionEndTime) {
          updatedTimers[artwork.id] = calculateTimeLeft(artwork.auctionEndTime);
        }
      });
      setTimeLeft(updatedTimers);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const calculateTimeLeft = (endTime: string): string => {
    const now = new Date().getTime();
    const end = new Date(endTime).getTime();
    const difference = end - now;

    if (difference <= 0) {
      return 'Auction Ended';
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    return `${days}d ${hours}h ${minutes}m ${seconds}s`;
  };

  const handleBid = () => {
    if (!selectedArtwork || !bidAmount) return;

    const bid = parseFloat(bidAmount);
    if (bid <= (selectedArtwork.currentBid || selectedArtwork.startingBid || 0)) {
      alert('Bid must be higher than current bid');
      return;
    }

    // Simulate bid placement
    const newBid: Bid = {
      id: Date.now().toString(),
      userId: user?.id || 'anonymous',
      username: user?.username || 'Anonymous',
      amount: bid,
      timestamp: new Date().toISOString()
    };

    setBidHistory(prev => [newBid, ...prev]);
    
    // Update artwork current bid
    setAuctionArtworks(prev => prev.map(artwork => 
      artwork.id === selectedArtwork.id 
        ? { ...artwork, currentBid: bid }
        : artwork
    ));

    setSelectedArtwork(prev => prev ? { ...prev, currentBid: bid } : null);
    setBidAmount('');
    
    alert('Bid placed successfully!');
  };

  const openAuctionModal = (artwork: Artwork) => {
    setSelectedArtwork(artwork);
    setBidAmount('');
    
    // Mock bid history
    const mockBids: Bid[] = [
      {
        id: '1',
        userId: 'user1',
        username: 'ArtCollector',
        amount: artwork.currentBid || artwork.startingBid || 0,
        timestamp: new Date(Date.now() - 3600000).toISOString()
      },
      {
        id: '2',
        userId: 'user2',
        username: 'ArtLover99',
        amount: (artwork.currentBid || artwork.startingBid || 0) - 10,
        timestamp: new Date(Date.now() - 7200000).toISOString()
      }
    ];
    setBidHistory(mockBids);
  };

  const handleLike = (artworkId: string) => {
    setAuctionArtworks(prev => prev.map(artwork => 
      artwork.id === artworkId 
        ? { ...artwork, likes: artwork.likes + 1 }
        : artwork
    ));
  };

  const handleFavorite = (artworkId: string) => {
    setAuctionArtworks(prev => prev.map(artwork => 
      artwork.id === artworkId 
        ? { ...artwork, isFavorited: !artwork.isFavorited }
        : artwork
    ));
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
              className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mr-4"
            >
              <Gavel className="w-8 h-8 text-white" />
            </motion.div>
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center"
            >
              <DollarSign className="w-6 h-6 text-white" />
            </motion.div>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 bg-clip-text text-transparent mb-4">
            Art Auctions
          </h1>
          <p className="text-xl text-gray-300">
            Bid on exclusive digital artworks from talented artists
          </p>
        </motion.div>

        {/* Live Auctions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
            <TrendingUp className="w-6 h-6 mr-3 text-red-400" />
            Live Auctions ({auctionArtworks.length})
          </h2>
          
          {auctionArtworks.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {auctionArtworks.map((artwork, index) => (
                <motion.div
                  key={artwork.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gray-900/50 backdrop-blur-lg border border-red-500/20 rounded-2xl overflow-hidden hover:border-red-400/40 transition-all duration-300"
                >
                  <div className="relative">
                    <img
                      src={artwork.image}
                      alt={artwork.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-2 left-2 px-2 py-1 bg-red-500/80 backdrop-blur-sm text-white text-xs font-medium rounded-full">
                      LIVE AUCTION
                    </div>
                    <div className="absolute top-2 right-2 px-2 py-1 bg-yellow-500/80 backdrop-blur-sm text-white text-xs font-medium rounded-full">
                      {timeLeft[artwork.id] || 'Loading...'}
                    </div>
                  </div>
                  
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-white mb-2">{artwork.title}</h3>
                    <p className="text-sm text-gray-400 mb-3">by {artwork.artist}</p>
                    
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <p className="text-sm text-gray-400">Current Bid</p>
                        <p className="text-xl font-bold text-green-400">
                          ${artwork.currentBid || artwork.startingBid}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-400">Starting Bid</p>
                        <p className="text-lg font-semibold text-white">
                          ${artwork.startingBid}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-4">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => handleLike(artwork.id)}
                          className="flex items-center space-x-1 text-gray-400 hover:text-red-400 transition-colors"
                        >
                          <Heart className="w-4 h-4" />
                          <span className="text-sm">{artwork.likes}</span>
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => handleFavorite(artwork.id)}
                          className={`transition-colors ${
                            artwork.isFavorited ? 'text-yellow-400' : 'text-gray-400 hover:text-yellow-400'
                          }`}
                        >
                          <Star className="w-4 h-4" />
                        </motion.button>
                      </div>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => openAuctionModal(artwork)}
                      className="w-full py-2 bg-gradient-to-r from-red-500 to-orange-500 text-white font-semibold rounded-lg hover:from-red-600 hover:to-orange-600 transition-all duration-200"
                    >
                      Place Bid
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <Gavel className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">No Live Auctions</h3>
              <p className="text-gray-400">Check back later for new auction opportunities</p>
            </div>
          )}
        </motion.div>

        {/* Sold Artworks */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
            <DollarSign className="w-6 h-6 mr-3 text-green-400" />
            Recently Sold ({soldArtworks.length})
          </h2>
          
          {soldArtworks.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {soldArtworks.map((artwork, index) => (
                <motion.div
                  key={artwork.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gray-900/50 backdrop-blur-lg border border-gray-700/50 rounded-2xl overflow-hidden hover:border-green-500/30 transition-all duration-300"
                >
                  <div className="relative">
                    <img
                      src={artwork.image}
                      alt={artwork.title}
                      className="w-full h-32 object-cover"
                    />
                    <div className="absolute top-2 left-2 px-2 py-1 bg-green-500/80 backdrop-blur-sm text-white text-xs font-medium rounded-full">
                      SOLD
                    </div>
                  </div>
                  
                  <div className="p-4">
                    <h3 className="text-sm font-semibold text-white mb-1">{artwork.title}</h3>
                    <p className="text-xs text-gray-400 mb-2">by {artwork.artist}</p>
                    <p className="text-lg font-bold text-green-400">${artwork.price}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <DollarSign className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">No Sold Artworks</h3>
              <p className="text-gray-400">Sold artworks will appear here</p>
            </div>
          )}
        </motion.div>

        {/* Auction Modal */}
        <AnimatePresence>
          {selectedArtwork && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-gray-900/95 backdrop-blur-lg border border-purple-500/20 rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-white">Auction Details</h2>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setSelectedArtwork(null)}
                    className="p-2 text-gray-400 hover:text-white transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </motion.button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <img
                      src={selectedArtwork.image}
                      alt={selectedArtwork.title}
                      className="w-full h-64 object-cover rounded-lg mb-4"
                    />
                    <h3 className="text-xl font-bold text-white mb-2">{selectedArtwork.title}</h3>
                    <p className="text-gray-400 mb-4">by {selectedArtwork.artist}</p>
                    <p className="text-gray-300 text-sm">{selectedArtwork.description}</p>
                  </div>

                  <div>
                    <div className="bg-gray-800/50 rounded-lg p-4 mb-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-gray-400">Current Bid</span>
                        <span className="text-2xl font-bold text-green-400">
                          ${selectedArtwork.currentBid || selectedArtwork.startingBid}
                        </span>
                      </div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-gray-400">Starting Bid</span>
                        <span className="text-lg font-semibold text-white">
                          ${selectedArtwork.startingBid}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Time Left</span>
                        <span className="text-lg font-semibold text-yellow-400">
                          {timeLeft[selectedArtwork.id] || 'Loading...'}
                        </span>
                      </div>
                    </div>

                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Your Bid
                      </label>
                      <input
                        type="number"
                        value={bidAmount}
                        onChange={(e) => setBidAmount(e.target.value)}
                        placeholder={`Min: $${(selectedArtwork.currentBid || selectedArtwork.startingBid || 0) + 1}`}
                        className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent text-white placeholder-gray-400"
                      />
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleBid}
                      className="w-full py-3 bg-gradient-to-r from-red-500 to-orange-500 text-white font-semibold rounded-lg hover:from-red-600 hover:to-orange-600 transition-all duration-200 mb-4"
                    >
                      Place Bid
                    </motion.button>

                    <div>
                      <h4 className="text-lg font-semibold text-white mb-3">Bid History</h4>
                      <div className="space-y-2 max-h-32 overflow-y-auto">
                        {bidHistory.map((bid) => (
                          <div key={bid.id} className="flex items-center justify-between bg-gray-800/30 rounded-lg p-2">
                            <div>
                              <p className="text-sm font-medium text-white">{bid.username}</p>
                              <p className="text-xs text-gray-400">
                                {new Date(bid.timestamp).toLocaleString()}
                              </p>
                            </div>
                            <span className="text-lg font-bold text-green-400">${bid.amount}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AuctionsPage;
