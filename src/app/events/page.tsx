'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Users, 
  Video,
  Globe,
  UserPlus,
  CheckCircle,
  X,
  Search,
  Filter
} from 'lucide-react';
import { mockEvents } from '@/data/mockData';
import { Event } from '@/data/mockData';

const EventsPage: React.FC = () => {
  const { user } = useAuth();
  const router = useRouter();
  const [events, setEvents] = useState<Event[]>(mockEvents);
  const [filteredEvents, setFilteredEvents] = useState<Event[]>(mockEvents);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('All');
  const [rsvpEvents, setRsvpEvents] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);

  const types = ['All', 'Workshop', 'Live Talk', 'Meetup', 'Exhibition'];

  useEffect(() => {
    let filtered = events;

    // Filter by type
    if (selectedType !== 'All') {
      filtered = filtered.filter(event => event.type === selectedType);
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(event =>
        event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.hosts.some(host => host.toLowerCase().includes(searchQuery.toLowerCase())) ||
        event.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    setFilteredEvents(filtered);
  }, [events, selectedType, searchQuery]);

  const handleRSVP = (eventId: string) => {
    if (rsvpEvents.includes(eventId)) {
      setRsvpEvents(prev => prev.filter(id => id !== eventId));
      // Remove from event's rsvpUsers
      setEvents(prev => prev.map(event => 
        event.id === eventId 
          ? { ...event, rsvpUsers: event.rsvpUsers.filter(id => id !== user?.id) }
          : event
      ));
    } else {
      setRsvpEvents(prev => [...prev, eventId]);
      // Add to event's rsvpUsers
      setEvents(prev => prev.map(event => 
        event.id === eventId 
          ? { ...event, rsvpUsers: [...event.rsvpUsers, user?.id || 'anonymous'] }
          : event
      ));
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Workshop': return Users;
      case 'Live Talk': return Video;
      case 'Meetup': return UserPlus;
      case 'Exhibition': return Calendar;
      default: return Calendar;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Workshop': return 'from-blue-400 to-cyan-500';
      case 'Live Talk': return 'from-red-400 to-pink-500';
      case 'Meetup': return 'from-green-400 to-emerald-500';
      case 'Exhibition': return 'from-purple-400 to-violet-500';
      default: return 'from-gray-400 to-gray-500';
    }
  };

  const getUpcomingEvents = () => {
    const now = new Date();
    return events
      .filter(event => new Date(`${event.date}T${event.time}`) > now)
      .sort((a, b) => new Date(`${a.date}T${a.time}`).getTime() - new Date(`${b.date}T${b.time}`).getTime())
      .slice(0, 3);
  };

  const formatEventDate = (date: string, time: string) => {
    const eventDate = new Date(`${date}T${time}`);
    return eventDate.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getTimeUntilEvent = (date: string, time: string) => {
    const eventDate = new Date(`${date}T${time}`);
    const now = new Date();
    const diffTime = eventDate.getTime() - now.getTime();
    
    if (diffTime <= 0) return 'Event has passed';
    
    const days = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diffTime % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diffTime % (1000 * 60 * 60)) / (1000 * 60));
    
    if (days > 0) return `${days}d ${hours}h ${minutes}m`;
    if (hours > 0) return `${hours}h ${minutes}m`;
    return `${minutes}m`;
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
              className="w-16 h-16 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-full flex items-center justify-center mr-4"
            >
              <Calendar className="w-8 h-8 text-white" />
            </motion.div>
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center"
            >
              <Users className="w-6 h-6 text-white" />
            </motion.div>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 via-green-400 to-purple-400 bg-clip-text text-transparent mb-4">
            Artist Events
          </h1>
          <p className="text-xl text-gray-300">
            Join workshops, meetups, and live sessions with fellow artists
          </p>
        </motion.div>

        {/* Upcoming Events Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
            <Clock className="w-6 h-6 mr-3 text-blue-400" />
            Upcoming Events
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {getUpcomingEvents().map((event, index) => {
              const TypeIcon = getTypeIcon(event.type);
              const isRSVPed = rsvpEvents.includes(event.id);
              
              return (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gray-900/50 backdrop-blur-lg border border-blue-500/20 rounded-2xl overflow-hidden hover:border-blue-400/40 transition-all duration-300"
                >
                  <div className="relative">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-32 object-cover"
                    />
                    <div className="absolute top-2 left-2">
                      <div className={`px-3 py-1 bg-gradient-to-r ${getTypeColor(event.type)} text-white text-xs font-medium rounded-full flex items-center space-x-1`}>
                        <TypeIcon className="w-3 h-3" />
                        <span>{event.type}</span>
                      </div>
                    </div>
                    <div className="absolute top-2 right-2 px-2 py-1 bg-red-500/80 backdrop-blur-sm text-white text-xs font-medium rounded-full">
                      {getTimeUntilEvent(event.date, event.time)}
                    </div>
                  </div>
                  
                  <div className="p-4">
                    <h3 className="text-lg font-bold text-white mb-2 line-clamp-2">
                      {event.title}
                    </h3>
                    
                    <div className="space-y-2 text-sm text-gray-400 mb-4">
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4" />
                        <span>{formatEventDate(event.date, event.time)}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        {event.isOnline ? (
                          <>
                            <Globe className="w-4 h-4" />
                            <span>Online</span>
                          </>
                        ) : (
                          <>
                            <MapPin className="w-4 h-4" />
                            <span>{event.venue}</span>
                          </>
                        )}
                      </div>
                      <div className="flex items-center space-x-2">
                        <Users className="w-4 h-4" />
                        <span>{event.rsvpUsers.length} / {event.maxAttendees || '∞'} attendees</span>
                      </div>
                    </div>
                    
                    <p className="text-gray-300 text-sm mb-4 line-clamp-2">
                      {event.description}
                    </p>
                    
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleRSVP(event.id)}
                      className={`w-full py-2 font-semibold rounded-lg transition-all duration-200 flex items-center justify-center space-x-2 ${
                        isRSVPed
                          ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                          : 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white hover:from-blue-600 hover:to-cyan-600'
                      }`}
                    >
                      {isRSVPed ? (
                        <>
                          <CheckCircle className="w-4 h-4" />
                          <span>RSVP'd</span>
                        </>
                      ) : (
                        <>
                          <UserPlus className="w-4 h-4" />
                          <span>RSVP</span>
                        </>
                      )}
                    </motion.button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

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
                placeholder="Search events..."
                className="w-full pl-12 pr-4 py-4 bg-gray-900/50 backdrop-blur-lg border border-gray-700/50 rounded-2xl text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-lg"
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
                          ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg shadow-blue-500/25'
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

        {/* All Events */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">
              {searchQuery ? `Search Results for "${searchQuery}"` : 
               selectedType !== 'All' ? `${selectedType} Events` : 
               'All Events'}
            </h2>
            <span className="text-gray-400">
              {filteredEvents.length} {filteredEvents.length === 1 ? 'event' : 'events'}
            </span>
          </div>

          {filteredEvents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredEvents.map((event, index) => {
                const TypeIcon = getTypeIcon(event.type);
                const isRSVPed = rsvpEvents.includes(event.id);
                const isUpcoming = new Date(`${event.date}T${event.time}`) > new Date();
                
                return (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-gray-900/50 backdrop-blur-lg border border-gray-700/50 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all duration-300"
                  >
                    <div className="relative">
                      <img
                        src={event.image}
                        alt={event.title}
                        className="w-full h-48 object-cover"
                      />
                      <div className="absolute top-2 left-2">
                        <div className={`px-3 py-1 bg-gradient-to-r ${getTypeColor(event.type)} text-white text-xs font-medium rounded-full flex items-center space-x-1`}>
                          <TypeIcon className="w-3 h-3" />
                          <span>{event.type}</span>
                        </div>
                      </div>
                      {!isUpcoming && (
                        <div className="absolute top-2 right-2 px-2 py-1 bg-gray-500/80 backdrop-blur-sm text-white text-xs font-medium rounded-full">
                          Past Event
                        </div>
                      )}
                    </div>
                    
                    <div className="p-6">
                      <h3 className="text-lg font-bold text-white mb-2 line-clamp-2">
                        {event.title}
                      </h3>
                      
                      <div className="space-y-2 text-sm text-gray-400 mb-4">
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-4 h-4" />
                          <span>{formatEventDate(event.date, event.time)}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          {event.isOnline ? (
                            <>
                              <Globe className="w-4 h-4" />
                              <span>Online</span>
                            </>
                          ) : (
                            <>
                              <MapPin className="w-4 h-4" />
                              <span>{event.venue}</span>
                            </>
                          )}
                        </div>
                        <div className="flex items-center space-x-2">
                          <Users className="w-4 h-4" />
                          <span>Hosted by {event.hosts.join(', ')}</span>
                        </div>
                      </div>
                      
                      <p className="text-gray-300 text-sm mb-4 line-clamp-3">
                        {event.description}
                      </p>
                      
                      <div className="flex flex-wrap gap-1 mb-4">
                        {event.tags.slice(0, 3).map((tag, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-1 bg-blue-500/20 text-blue-400 text-xs rounded-full"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="text-sm text-gray-400">
                          {event.rsvpUsers.length} / {event.maxAttendees || '∞'} attendees
                        </div>
                        
                        {isUpcoming && (
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => handleRSVP(event.id)}
                            className={`px-4 py-2 font-semibold rounded-lg transition-all duration-200 text-sm ${
                              isRSVPed
                                ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                                : 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white hover:from-blue-600 hover:to-cyan-600'
                            }`}
                          >
                            {isRSVPed ? 'RSVP\'d' : 'RSVP'}
                          </motion.button>
                        )}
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
              <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">No events found</h3>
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
                className="px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-lg hover:from-blue-600 hover:to-cyan-600 transition-all duration-200"
              >
                Clear Filters
              </motion.button>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default EventsPage;
