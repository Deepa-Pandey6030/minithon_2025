'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { 
  Trophy, 
  Star, 
  Flame, 
  Users, 
  Heart, 
  MessageCircle,
  Crown,
  Zap,
  Target,
  Award
} from 'lucide-react';
import { mockBadges } from '@/data/mockData';
import { Badge } from '@/data/mockData';

const AchievementsPage: React.FC = () => {
  const { user } = useAuth();
  const router = useRouter();
  const [badges, setBadges] = useState<Badge[]>(mockBadges);
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    if (!user) {
      router.push('/auth');
      return;
    }
  }, [user, router]);

  const categories = [
    { id: 'all', label: 'All Badges', icon: Trophy },
    { id: 'unlocked', label: 'Unlocked', icon: Star },
    { id: 'locked', label: 'Locked', icon: Target },
  ];

  const filteredBadges = badges.filter(badge => {
    if (selectedCategory === 'unlocked') return badge.unlocked;
    if (selectedCategory === 'locked') return !badge.unlocked;
    return true;
  });

  const unlockedCount = badges.filter(badge => badge.unlocked).length;
  const totalCount = badges.length;

  const getBadgeIcon = (iconName: string) => {
    const iconMap: { [key: string]: React.ComponentType<any> } = {
      '⭐': Star,
      '🔥': Flame,
      '🏆': Trophy,
      '🦋': Users,
      '💎': Heart,
      '🎭': MessageCircle,
    };
    return iconMap[iconName] || Trophy;
  };

  if (!user) {
    return null;
  }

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
              className="w-20 h-20 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mr-4"
            >
              <Trophy className="w-10 h-10 text-white" />
            </motion.div>
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center"
            >
              <Crown className="w-6 h-6 text-white" />
            </motion.div>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 bg-clip-text text-transparent mb-4">
            Achievements & Badges
          </h1>
          <p className="text-xl text-gray-300 mb-6">
            Track your progress and unlock amazing rewards
          </p>
          
          {/* Progress Bar */}
          <div className="max-w-md mx-auto">
            <div className="flex justify-between text-sm text-gray-400 mb-2">
              <span>Progress</span>
              <span>{unlockedCount} / {totalCount}</span>
            </div>
            <div className="w-full bg-gray-800 rounded-full h-3">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(unlockedCount / totalCount) * 100}%` }}
                transition={{ duration: 1, delay: 0.5 }}
                className="bg-gradient-to-r from-yellow-400 to-orange-500 h-3 rounded-full shadow-lg"
              />
            </div>
          </div>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-8"
        >
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <motion.button
                key={category.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white shadow-lg shadow-yellow-400/25'
                    : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700/50 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{category.label}</span>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Badges Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredBadges.map((badge, index) => {
            const Icon = getBadgeIcon(badge.icon);
            return (
              <motion.div
                key={badge.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, rotateY: 5 }}
                className={`relative bg-gray-900/50 backdrop-blur-lg border rounded-2xl p-6 text-center transition-all duration-300 ${
                  badge.unlocked
                    ? 'border-yellow-500/30 hover:border-yellow-400/50 shadow-lg shadow-yellow-500/10'
                    : 'border-gray-700/50 hover:border-gray-600/50'
                }`}
              >
                {/* Glow Effect for Unlocked Badges */}
                {badge.unlocked && (
                  <motion.div
                    animate={{ 
                      boxShadow: [
                        '0 0 20px rgba(251, 191, 36, 0.3)',
                        '0 0 40px rgba(251, 191, 36, 0.5)',
                        '0 0 20px rgba(251, 191, 36, 0.3)'
                      ]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute inset-0 rounded-2xl"
                  />
                )}

                {/* Badge Icon */}
                <div className="relative z-10">
                  <motion.div
                    animate={badge.unlocked ? { 
                      scale: [1, 1.1, 1],
                      rotate: [0, 5, -5, 0]
                    } : {}}
                    transition={{ duration: 2, repeat: Infinity }}
                    className={`w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center ${
                      badge.unlocked
                        ? 'bg-gradient-to-r from-yellow-400 to-orange-500 shadow-lg shadow-yellow-400/30'
                        : 'bg-gray-800 border-2 border-gray-600'
                    }`}
                  >
                    <Icon className={`w-10 h-10 ${
                      badge.unlocked ? 'text-white' : 'text-gray-500'
                    }`} />
                  </motion.div>

                  {/* Badge Name */}
                  <h3 className={`text-xl font-bold mb-2 ${
                    badge.unlocked ? 'text-yellow-400' : 'text-gray-400'
                  }`}>
                    {badge.name}
                  </h3>

                  {/* Badge Description */}
                  <p className={`text-sm mb-4 ${
                    badge.unlocked ? 'text-gray-300' : 'text-gray-500'
                  }`}>
                    {badge.description}
                  </p>

                  {/* Status */}
                  <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                    badge.unlocked
                      ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                      : 'bg-gray-700/50 text-gray-500 border border-gray-600/50'
                  }`}>
                    {badge.unlocked ? (
                      <>
                        <Zap className="w-3 h-3 mr-1" />
                        Unlocked
                      </>
                    ) : (
                      <>
                        <Target className="w-3 h-3 mr-1" />
                        Locked
                      </>
                    )}
                  </div>

                  {/* Unlock Date */}
                  {badge.unlocked && badge.unlockedAt && (
                    <p className="text-xs text-gray-400 mt-2">
                      Unlocked on {new Date(badge.unlockedAt).toLocaleDateString()}
                    </p>
                  )}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Achievement Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {[
            { 
              label: 'Total Badges', 
              value: totalCount, 
              icon: Trophy,
              color: 'from-yellow-400 to-orange-500'
            },
            { 
              label: 'Unlocked', 
              value: unlockedCount, 
              icon: Star,
              color: 'from-green-400 to-emerald-500'
            },
            { 
              label: 'Completion Rate', 
              value: `${Math.round((unlockedCount / totalCount) * 100)}%`, 
              icon: Award,
              color: 'from-purple-400 to-pink-500'
            },
          ].map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="bg-gray-900/50 backdrop-blur-lg border border-purple-500/20 rounded-2xl p-6 text-center"
              >
                <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-full flex items-center justify-center mx-auto mb-3`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-gray-400">{stat.label}</div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-16 text-center"
        >
          <div className="bg-gray-900/50 backdrop-blur-lg border border-purple-500/20 rounded-3xl p-8 max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-white mb-4">
              Keep Creating to Unlock More Badges!
            </h2>
            <p className="text-gray-300 mb-6">
              Each artwork you create, like you give, and artist you follow brings you closer to new achievements.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => router.push('/')}
              className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-200 shadow-lg hover:shadow-purple-500/25"
            >
              Start Exploring
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AchievementsPage;
