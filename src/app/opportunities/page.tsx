'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { 
  Briefcase, 
  Calendar, 
  MapPin, 
  Clock, 
  Users, 
  Star,
  Search,
  Filter,
  X,
  ExternalLink,
  Award,
  BookOpen,
  Building
} from 'lucide-react';
import { mockOpportunities } from '@/data/mockData';
import { Opportunity } from '@/data/mockData';

const OpportunitiesPage: React.FC = () => {
  const { user } = useAuth();
  const router = useRouter();
  const [opportunities, setOpportunities] = useState<Opportunity[]>(mockOpportunities);
  const [filteredOpportunities, setFilteredOpportunities] = useState<Opportunity[]>(mockOpportunities);
  const [selectedOpportunity, setSelectedOpportunity] = useState<Opportunity | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('All');
  const [showFilters, setShowFilters] = useState(false);

  const types = ['All', 'Scholarship', 'Exhibition', 'Job', 'Program', 'Contest'];

  useEffect(() => {
    let filtered = opportunities;

    // Filter by type
    if (selectedType !== 'All') {
      filtered = filtered.filter(opp => opp.type === selectedType);
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(opp =>
        opp.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        opp.organizer.toLowerCase().includes(searchQuery.toLowerCase()) ||
        opp.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        opp.location.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredOpportunities(filtered);
  }, [opportunities, selectedType, searchQuery]);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Scholarship': return Award;
      case 'Exhibition': return Building;
      case 'Job': return Briefcase;
      case 'Program': return BookOpen;
      case 'Contest': return Star;
      default: return Briefcase;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Scholarship': return 'from-green-400 to-emerald-500';
      case 'Exhibition': return 'from-purple-400 to-pink-500';
      case 'Job': return 'from-blue-400 to-cyan-500';
      case 'Program': return 'from-orange-400 to-red-500';
      case 'Contest': return 'from-yellow-400 to-orange-500';
      default: return 'from-gray-400 to-gray-500';
    }
  };

  const isDeadlineNear = (deadline: string) => {
    const deadlineDate = new Date(deadline);
    const now = new Date();
    const diffTime = deadlineDate.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 7 && diffDays > 0;
  };

  const isDeadlinePassed = (deadline: string) => {
    const deadlineDate = new Date(deadline);
    const now = new Date();
    return deadlineDate < now;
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
              className="w-16 h-16 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center mr-4"
            >
              <Briefcase className="w-8 h-8 text-white" />
            </motion.div>
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center"
            >
              <Star className="w-6 h-6 text-white" />
            </motion.div>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-green-400 via-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
            Opportunities
          </h1>
          <p className="text-xl text-gray-300">
            Discover scholarships, exhibitions, jobs, and programs for artists
          </p>
        </motion.div>

        {/* Featured Opportunity Banner */}
        {opportunities.find(opp => opp.isFeatured) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-8"
          >
            <div className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 rounded-2xl p-6">
              <div className="flex items-center space-x-3 mb-4">
                <Star className="w-6 h-6 text-yellow-400" />
                <span className="text-yellow-400 font-semibold">Featured Opportunity</span>
              </div>
              {(() => {
                const featured = opportunities.find(opp => opp.isFeatured);
                if (!featured) return null;
                const TypeIcon = getTypeIcon(featured.type);
                return (
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className={`w-12 h-12 bg-gradient-to-r ${getTypeColor(featured.type)} rounded-full flex items-center justify-center`}>
                        <TypeIcon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white">{featured.title}</h3>
                        <p className="text-gray-300">{featured.organizer} • {featured.location}</p>
                      </div>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedOpportunity(featured)}
                      className="px-6 py-2 bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-semibold rounded-lg hover:from-yellow-600 hover:to-orange-600 transition-all duration-200"
                    >
                      View Details
                    </motion.button>
                  </div>
                );
              })()}
            </div>
          </motion.div>
        )}

        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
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
                placeholder="Search opportunities..."
                className="w-full pl-12 pr-4 py-4 bg-gray-900/50 backdrop-blur-lg border border-gray-700/50 rounded-2xl text-white placeholder-gray-400 focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 text-lg"
              />
            </div>

            {/* Filter Toggle */}
            <div className="flex justify-center mb-6">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center space-x-2 px-6 py-3 bg-gray-800/50 backdrop-blur-lg border border-gray-700/50 rounded-xl text-white hover:bg-gray-700/50 transition-all duration-200"
              >
                <Filter className="w-5 h-5" />
                <span>Filters</span>
              </motion.button>
            </div>

            {/* Type Filters */}
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ 
                opacity: showFilters ? 1 : 0, 
                height: showFilters ? 'auto' : 0 
              }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="flex flex-wrap justify-center gap-3">
                {types.map((type) => {
                  const TypeIcon = getTypeIcon(type);
                  return (
                    <motion.button
                      key={type}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedType(type)}
                      className={`flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                        selectedType === type
                          ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg shadow-green-500/25'
                          : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700/50 hover:text-white border border-gray-700/50'
                      }`}
                    >
                      <TypeIcon className="w-4 h-4" />
                      <span>{type}</span>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Opportunities Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">
              {searchQuery ? `Search Results for "${searchQuery}"` : 
               selectedType !== 'All' ? `${selectedType} Opportunities` : 
               'All Opportunities'}
            </h2>
            <span className="text-gray-400">
              {filteredOpportunities.length} {filteredOpportunities.length === 1 ? 'opportunity' : 'opportunities'}
            </span>
          </div>

          {filteredOpportunities.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredOpportunities.map((opportunity, index) => {
                const TypeIcon = getTypeIcon(opportunity.type);
                const isNear = isDeadlineNear(opportunity.deadline);
                const isPassed = isDeadlinePassed(opportunity.deadline);
                
                return (
                  <motion.div
                    key={opportunity.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-gray-900/50 backdrop-blur-lg border border-gray-700/50 rounded-2xl overflow-hidden hover:border-green-500/30 transition-all duration-300"
                  >
                    <div className="relative">
                      <img
                        src={opportunity.image}
                        alt={opportunity.title}
                        className="w-full h-48 object-cover"
                      />
                      <div className="absolute top-2 left-2">
                        <div className={`px-3 py-1 bg-gradient-to-r ${getTypeColor(opportunity.type)} text-white text-xs font-medium rounded-full flex items-center space-x-1`}>
                          <TypeIcon className="w-3 h-3" />
                          <span>{opportunity.type}</span>
                        </div>
                      </div>
                      {isNear && !isPassed && (
                        <div className="absolute top-2 right-2 px-2 py-1 bg-red-500/80 backdrop-blur-sm text-white text-xs font-medium rounded-full">
                          <Clock className="w-3 h-3 inline mr-1" />
                          Deadline Soon
                        </div>
                      )}
                      {isPassed && (
                        <div className="absolute top-2 right-2 px-2 py-1 bg-gray-500/80 backdrop-blur-sm text-white text-xs font-medium rounded-full">
                          Expired
                        </div>
                      )}
                    </div>
                    
                    <div className="p-6">
                      <h3 className="text-lg font-bold text-white mb-2 line-clamp-2">
                        {opportunity.title}
                      </h3>
                      
                      <div className="flex items-center space-x-2 text-sm text-gray-400 mb-3">
                        <Building className="w-4 h-4" />
                        <span>{opportunity.organizer}</span>
                      </div>
                      
                      <div className="flex items-center space-x-2 text-sm text-gray-400 mb-3">
                        <MapPin className="w-4 h-4" />
                        <span>{opportunity.location}</span>
                      </div>
                      
                      <div className="flex items-center space-x-2 text-sm text-gray-400 mb-4">
                        <Calendar className="w-4 h-4" />
                        <span>Deadline: {new Date(opportunity.deadline).toLocaleDateString()}</span>
                      </div>
                      
                      <p className="text-gray-300 text-sm mb-4 line-clamp-3">
                        {opportunity.description}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex flex-wrap gap-1">
                          {opportunity.benefits.slice(0, 2).map((benefit, idx) => (
                            <span
                              key={idx}
                              className="px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded-full"
                            >
                              {benefit}
                            </span>
                          ))}
                          {opportunity.benefits.length > 2 && (
                            <span className="px-2 py-1 bg-gray-500/20 text-gray-400 text-xs rounded-full">
                              +{opportunity.benefits.length - 2} more
                            </span>
                          )}
                        </div>
                        
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setSelectedOpportunity(opportunity)}
                          className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold rounded-lg hover:from-green-600 hover:to-emerald-600 transition-all duration-200 text-sm"
                        >
                          View Details
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-16"
            >
              <Briefcase className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">No opportunities found</h3>
              <p className="text-gray-400 mb-6">
                Try adjusting your search or filter criteria
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setSearchQuery('');
                  setSelectedType('All');
                }}
                className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold rounded-lg hover:from-green-600 hover:to-emerald-600 transition-all duration-200"
              >
                Clear Filters
              </motion.button>
            </motion.div>
          )}
        </motion.div>

        {/* Opportunity Details Modal */}
        <AnimatePresence>
          {selectedOpportunity && (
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
                className="bg-gray-900/95 backdrop-blur-lg border border-green-500/20 rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-3">
                    {(() => {
                      const TypeIcon = getTypeIcon(selectedOpportunity.type);
                      return (
                        <div className={`w-12 h-12 bg-gradient-to-r ${getTypeColor(selectedOpportunity.type)} rounded-full flex items-center justify-center`}>
                          <TypeIcon className="w-6 h-6 text-white" />
                        </div>
                      );
                    })()}
                    <div>
                      <h2 className="text-2xl font-bold text-white">{selectedOpportunity.title}</h2>
                      <p className="text-gray-400">{selectedOpportunity.type}</p>
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setSelectedOpportunity(null)}
                    className="p-2 text-gray-400 hover:text-white transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </motion.button>
                </div>

                <div className="space-y-6">
                  <div>
                    <img
                      src={selectedOpportunity.image}
                      alt={selectedOpportunity.title}
                      className="w-full h-48 object-cover rounded-lg mb-4"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-2 text-gray-300">
                      <Building className="w-5 h-5 text-gray-400" />
                      <span>{selectedOpportunity.organizer}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-gray-300">
                      <MapPin className="w-5 h-5 text-gray-400" />
                      <span>{selectedOpportunity.location}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-gray-300">
                      <Calendar className="w-5 h-5 text-gray-400" />
                      <span>Deadline: {new Date(selectedOpportunity.deadline).toLocaleDateString()}</span>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-white mb-3">Description</h3>
                    <p className="text-gray-300">{selectedOpportunity.description}</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-white mb-3">Requirements</h3>
                    <ul className="space-y-2">
                      {selectedOpportunity.requirements.map((req, index) => (
                        <li key={index} className="flex items-start space-x-2 text-gray-300">
                          <span className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0"></span>
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-white mb-3">Benefits</h3>
                    <ul className="space-y-2">
                      {selectedOpportunity.benefits.map((benefit, index) => (
                        <li key={index} className="flex items-start space-x-2 text-gray-300">
                          <span className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0"></span>
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex space-x-4">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold rounded-lg hover:from-green-600 hover:to-emerald-600 transition-all duration-200"
                    >
                      Apply Now
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-6 py-3 border border-gray-600 text-gray-300 font-semibold rounded-lg hover:bg-gray-800/50 transition-all duration-200 flex items-center space-x-2"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Visit Website</span>
                    </motion.button>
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

export default OpportunitiesPage;
