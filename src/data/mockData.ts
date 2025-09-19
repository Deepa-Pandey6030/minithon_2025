export interface User {
  id: string;
  username: string;
  email: string;
  avatar: string;
  isArtist: boolean;
  followers: number;
  following: number;
  bio: string;
  joinDate: string;
}

export interface Artwork {
  id: string;
  title: string;
  description: string;
  artist: string;
  artistId: string;
  category: string;
  subCategory?: string;
  image: string;
  likes: number;
  comments: Comment[];
  createdAt: string;
  tags: string[];
  status: 'For Sale' | 'Auctioned' | 'Sold';
  price?: number;
  startingBid?: number;
  currentBid?: number;
  isAuction: boolean;
  auctionEndTime?: string;
  isFavorited?: boolean;
}

export interface Comment {
  id: string;
  userId: string;
  username: string;
  avatar: string;
  content: string;
  createdAt: string;
  likes: number;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  glowColor: string;
  unlocked: boolean;
  unlockedAt?: string;
  condition: string;
  progress?: number;
  maxProgress?: number;
}

export interface Bid {
  id: string;
  userId: string;
  username: string;
  amount: number;
  timestamp: string;
}

export interface Opportunity {
  id: string;
  title: string;
  type: 'Scholarship' | 'Exhibition' | 'Job' | 'Program' | 'Contest';
  organizer: string;
  location: string;
  deadline: string;
  description: string;
  image: string;
  requirements: string[];
  benefits: string[];
  isFeatured: boolean;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  venue: string;
  isOnline: boolean;
  hosts: string[];
  type: 'Workshop' | 'Live Talk' | 'Meetup' | 'Exhibition';
  description: string;
  image: string;
  tags: string[];
  rsvpUsers: string[];
  maxAttendees?: number;
}

export interface Retailer {
  id: string;
  name: string;
  category: string;
  services: string[];
  labels: string[];
  image: string;
  description: string;
  contact: string;
  isVerified: boolean;
  isPopular: boolean;
}

export interface Review {
  id: string;
  userId: string;
  name: string;
  role: 'Artist' | 'Bidder' | 'Retailer' | 'User';
  rating: number;
  text: string;
  avatar: string;
  createdAt: string;
  isVideo?: boolean;
  videoUrl?: string;
}

export const mockUsers: User[] = [
  {
    id: "1",
    username: "AlexCyber",
    email: "alex@example.com",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    isArtist: true,
    followers: 1250,
    following: 89,
    bio: "Digital artist specializing in cyberpunk and futuristic themes",
    joinDate: "2023-01-15"
  },
  {
    id: "2",
    username: "MayaArt",
    email: "maya@example.com",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    isArtist: true,
    followers: 890,
    following: 156,
    bio: "Abstract artist exploring the intersection of technology and nature",
    joinDate: "2023-03-22"
  },
  {
    id: "3",
    username: "PixelMaster",
    email: "pixel@example.com",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    isArtist: true,
    followers: 2100,
    following: 45,
    bio: "Pixel art enthusiast and game designer",
    joinDate: "2022-11-08"
  },
  {
    id: "4",
    username: "ArtLover99",
    email: "artlover@example.com",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    isArtist: false,
    followers: 234,
    following: 567,
    bio: "Art enthusiast and collector",
    joinDate: "2023-06-10"
  }
];

export const mockArtworks: Artwork[] = [
  {
    id: "1",
    title: "Cyberpunk City",
    description: "A futuristic cityscape with neon lights and flying cars",
    artist: "AlexCyber",
    artistId: "1",
    category: "Digital Painting",
    subCategory: "Concept Art",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=600&h=400&fit=crop",
    likes: 120,
    comments: [
      {
        id: "1",
        userId: "4",
        username: "ArtLover99",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
        content: "Amazing work! The lighting is incredible",
        createdAt: "2024-01-15T10:30:00Z",
        likes: 5
      }
    ],
    createdAt: "2024-01-10T14:20:00Z",
    tags: ["cyberpunk", "futuristic", "neon", "city"],
    status: "For Sale",
    price: 250,
    isAuction: false,
    isFavorited: false
  },
  {
    id: "2",
    title: "Abstract Dreams",
    description: "Exploring the subconscious through abstract forms and colors",
    artist: "MayaArt",
    artistId: "2",
    category: "Abstract",
    subCategory: "Watercolor",
    image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=600&h=400&fit=crop",
    likes: 89,
    comments: [],
    createdAt: "2024-01-12T09:15:00Z",
    tags: ["abstract", "dreams", "colorful", "surreal"],
    status: "Auctioned",
    startingBid: 100,
    currentBid: 150,
    isAuction: true,
    auctionEndTime: "2024-02-15T18:00:00Z",
    isFavorited: false
  },
  {
    id: "3",
    title: "Pixel Adventure",
    description: "A retro-style pixel art scene from an adventure game",
    artist: "PixelMaster",
    artistId: "3",
    category: "Pixel Art",
    subCategory: "Game Art",
    image: "https://images.unsplash.com/photo-1556438064-2d7646166914?w=600&h=400&fit=crop",
    likes: 156,
    comments: [
      {
        id: "2",
        userId: "1",
        username: "AlexCyber",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
        content: "Love the retro vibes!",
        createdAt: "2024-01-13T16:45:00Z",
        likes: 3
      }
    ],
    createdAt: "2024-01-08T11:30:00Z",
    tags: ["pixel", "retro", "game", "adventure"],
    status: "Sold",
    price: 180,
    isAuction: false,
    isFavorited: true
  },
  {
    id: "4",
    title: "Digital Portrait",
    description: "A detailed digital portrait with dramatic lighting",
    artist: "AlexCyber",
    artistId: "1",
    category: "Digital Painting",
    subCategory: "Portrait",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop",
    likes: 203,
    comments: [],
    createdAt: "2024-01-05T13:20:00Z",
    tags: ["portrait", "digital", "lighting", "dramatic"],
    status: "For Sale",
    price: 320,
    isAuction: false,
    isFavorited: false
  },
  {
    id: "5",
    title: "Nature's Code",
    description: "Where technology meets nature in perfect harmony",
    artist: "MayaArt",
    artistId: "2",
    category: "Abstract",
    subCategory: "Acrylic",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=600&h=400&fit=crop",
    likes: 167,
    comments: [],
    createdAt: "2024-01-03T08:45:00Z",
    tags: ["nature", "technology", "abstract", "harmony"],
    status: "Auctioned",
    startingBid: 200,
    currentBid: 280,
    isAuction: true,
    auctionEndTime: "2024-02-20T20:00:00Z",
    isFavorited: true
  },
  {
    id: "6",
    title: "Space Explorer",
    description: "A pixel art astronaut exploring distant galaxies",
    artist: "PixelMaster",
    artistId: "3",
    category: "Pixel Art",
    subCategory: "Sci-Fi",
    image: "https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=600&h=400&fit=crop",
    likes: 134,
    comments: [],
    createdAt: "2024-01-01T12:00:00Z",
    tags: ["space", "pixel", "astronaut", "galaxy"],
    status: "For Sale",
    price: 95,
    isAuction: false,
    isFavorited: false
  }
];

export const mockBadges: Badge[] = [
  {
    id: "1",
    name: "Rising Star",
    description: "Upload your first artwork",
    icon: "⭐",
    color: "text-yellow-400",
    glowColor: "shadow-yellow-400/50",
    unlocked: true,
    unlockedAt: "2024-01-10T14:20:00Z"
  },
  {
    id: "2",
    name: "Trending Artist",
    description: "Get 100+ likes on a single artwork",
    icon: "🔥",
    color: "text-red-500",
    glowColor: "shadow-red-500/50",
    unlocked: true,
    unlockedAt: "2024-01-12T09:15:00Z"
  },
  {
    id: "3",
    name: "Community Favorite",
    description: "Reach 1000+ total likes",
    icon: "🏆",
    color: "text-purple-500",
    glowColor: "shadow-purple-500/50",
    unlocked: false
  },
  {
    id: "4",
    name: "Social Butterfly",
    description: "Follow 50+ artists",
    icon: "🦋",
    color: "text-blue-400",
    glowColor: "shadow-blue-400/50",
    unlocked: false
  },
  {
    id: "5",
    name: "Art Collector",
    description: "Like 100+ artworks",
    icon: "💎",
    color: "text-green-400",
    glowColor: "shadow-green-400/50",
    unlocked: false
  },
  {
    id: "6",
    name: "Critic's Choice",
    description: "Get 10+ comments on an artwork",
    icon: "🎭",
    color: "text-pink-400",
    glowColor: "shadow-pink-400/50",
    unlocked: false
  }
];

export const categories = [
  "All",
  "Abstract",
  "Realism",
  "Anime",
  "3D Art",
  "Digital Painting",
  "Photography",
  "Pixel Art",
  "Concept Art"
];

export const subCategories = {
  "Digital Painting": ["Portrait", "Landscape", "Concept Art", "Character Design"],
  "Abstract": ["Watercolor", "Acrylic", "Oil", "Mixed Media"],
  "Realism": ["Pencil", "Charcoal", "Oil", "Acrylic"],
  "3D Art": ["Modeling", "Texturing", "Animation", "Rendering"],
  "Pixel Art": ["Game Art", "Sci-Fi", "Fantasy", "Retro"],
  "Photography": ["Portrait", "Landscape", "Street", "Abstract"]
};

export const mockOpportunities: Opportunity[] = [
  {
    id: "1",
    title: "Digital Art Scholarship Program 2024",
    type: "Scholarship",
    organizer: "Art Institute of Technology",
    location: "San Francisco, CA",
    deadline: "2024-03-15",
    description: "Full scholarship for digital art students with exceptional portfolios",
    image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=600&h=400&fit=crop",
    requirements: ["Portfolio submission", "High school diploma", "Letter of recommendation"],
    benefits: ["Full tuition coverage", "Mentorship program", "Industry connections"],
    isFeatured: true
  },
  {
    id: "2",
    title: "Contemporary Art Exhibition",
    type: "Exhibition",
    organizer: "Modern Art Gallery",
    location: "New York, NY",
    deadline: "2024-02-28",
    description: "Submit your digital artworks for our upcoming contemporary art exhibition",
    image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=600&h=400&fit=crop",
    requirements: ["Original digital artwork", "Artist statement", "High-resolution images"],
    benefits: ["Gallery exposure", "Networking opportunities", "Potential sales"],
    isFeatured: false
  },
  {
    id: "3",
    title: "Game Art Designer Position",
    type: "Job",
    organizer: "Pixel Studios",
    location: "Remote",
    deadline: "2024-02-20",
    description: "Join our team as a game art designer for upcoming indie games",
    image: "https://images.unsplash.com/photo-1556438064-2d7646166914?w=600&h=400&fit=crop",
    requirements: ["3+ years experience", "Portfolio", "Proficiency in Photoshop/Blender"],
    benefits: ["Competitive salary", "Remote work", "Creative freedom"],
    isFeatured: true
  }
];

export const mockEvents: Event[] = [
  {
    id: "1",
    title: "Digital Art Masterclass",
    date: "2024-02-15",
    time: "18:00",
    venue: "Online via Zoom",
    isOnline: true,
    hosts: ["AlexCyber", "MayaArt"],
    type: "Workshop",
    description: "Learn advanced digital painting techniques from industry professionals",
    image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=600&h=400&fit=crop",
    tags: ["Digital Art", "Workshop", "Beginner Friendly"],
    rsvpUsers: ["user1", "user2"],
    maxAttendees: 50
  },
  {
    id: "2",
    title: "Artist Meet & Greet",
    date: "2024-02-20",
    time: "19:30",
    venue: "Art Gallery Downtown",
    isOnline: false,
    hosts: ["PixelMaster"],
    type: "Meetup",
    description: "Network with fellow artists and share your creative journey",
    image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=600&h=400&fit=crop",
    tags: ["Networking", "Community", "Art"],
    rsvpUsers: ["user3", "user4", "user5"],
    maxAttendees: 30
  },
  {
    id: "3",
    title: "Live Art Creation Session",
    date: "2024-02-25",
    time: "20:00",
    venue: "Twitch Live Stream",
    isOnline: true,
    hosts: ["AlexCyber"],
    type: "Live Talk",
    description: "Watch live art creation and ask questions in real-time",
    image: "https://images.unsplash.com/photo-1556438064-2d7646166914?w=600&h=400&fit=crop",
    tags: ["Live Stream", "Q&A", "Digital Art"],
    rsvpUsers: ["user6", "user7"],
    maxAttendees: 100
  }
];

export const mockRetailers: Retailer[] = [
  {
    id: "1",
    name: "Art Supply Co.",
    category: "Art Supplies",
    services: ["Brushes", "Paints", "Canvas", "Digital Tablets"],
    labels: ["Verified", "Popular"],
    image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=600&h=400&fit=crop",
    description: "Premium art supplies for professional and amateur artists",
    contact: "contact@artsupplyco.com",
    isVerified: true,
    isPopular: true
  },
  {
    id: "2",
    name: "Print & Frame Studio",
    category: "Printing Services",
    services: ["Art Prints", "Framing", "Canvas Printing", "Posters"],
    labels: ["Verified"],
    image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=600&h=400&fit=crop",
    description: "High-quality printing and framing services for digital artworks",
    contact: "info@printframestudio.com",
    isVerified: true,
    isPopular: false
  },
  {
    id: "3",
    name: "Stationery Design Co.",
    category: "Stationery",
    services: ["Custom Notebooks", "Stickers", "Greeting Cards", "Merchandise"],
    labels: ["Popular"],
    image: "https://images.unsplash.com/photo-1556438064-2d7646166914?w=600&h=400&fit=crop",
    description: "Transform your art into beautiful stationery and merchandise",
    contact: "hello@stationerydesign.com",
    isVerified: false,
    isPopular: true
  }
];

export const mockReviews: Review[] = [
  {
    id: "1",
    userId: "1",
    name: "Sarah Johnson",
    role: "Artist",
    rating: 5,
    text: "This platform has completely transformed my art career. The community is amazing and the opportunities are endless!",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    createdAt: "2024-01-10T10:00:00Z"
  },
  {
    id: "2",
    userId: "2",
    name: "Mike Chen",
    role: "Bidder",
    rating: 5,
    text: "I've discovered so many talented artists here. The auction system is fair and transparent.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    createdAt: "2024-01-08T15:30:00Z"
  },
  {
    id: "3",
    userId: "3",
    name: "Emma Davis",
    role: "Retailer",
    rating: 4,
    text: "Great platform for connecting with artists. The collaboration features are excellent.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    createdAt: "2024-01-05T09:15:00Z",
    isVideo: true,
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  }
];
