# Digital Art Portfolio Showcase

A modern, responsive web application for digital artists to showcase their work and connect with art enthusiasts. Built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.

## 🎨 Features

### Authentication System
- **Simulated Login/Signup** - No backend required, uses local state
- **User Types** - Artists and regular users with different dashboards
- **Demo Credentials**:
  - Artist: `alex@example.com` / `password`
  - User: `artlover@example.com` / `password`

### Navigation
- **Responsive Sticky Navbar** with smooth animations
- **Smart Routing** - Automatically redirects users to appropriate dashboards
- **Mobile-friendly** hamburger menu

### Hero Section
- **3D Animated Sphere** using Three.js and React Three Fiber
- **Interactive Elements** with Framer Motion animations
- **Gradient Backgrounds** and floating particles

### Artwork Management
- **Upload System** - Artists can upload artworks with metadata
- **Search & Filter** - Advanced filtering by category and search terms
- **Engagement Features** - Like, comment, and share functionality
- **Responsive Grid Layout** - Optimized for all screen sizes

### User Dashboards

#### Artist Dashboard
- **Upload Artwork** - Form with title, description, category, tags, and image upload
- **My Artworks** - View and manage uploaded artworks
- **Explore Artists** - Discover and follow other artists
- **Statistics** - Track followers, likes, and artwork count

#### User Dashboard
- **Explore Artworks** - Browse and discover new art
- **Follow Artists** - Connect with favorite creators
- **Like & Share** - Engage with the community
- **Personal Stats** - Track your activity

### Achievements & Badges
- **Gamification System** - Unlock badges for various achievements
- **Neon Effects** - Glowing animations for unlocked badges
- **Progress Tracking** - Visual progress indicators

### Profile Management
- **Editable Profiles** - Update bio, location, and website
- **Artwork Gallery** - Showcase personal collection
- **Social Stats** - Display followers, following, and engagement

## 🚀 Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **3D Graphics**: Three.js, React Three Fiber, React Three Drei
- **Icons**: Lucide React
- **State Management**: React Context API

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd digital-art-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 📱 Responsive Design

The application is fully responsive and optimized for:
- **Desktop** (1200px+)
- **Tablet** (768px - 1199px)
- **Mobile** (320px - 767px)

## 🎯 Key Components

### Authentication
- `AuthContext` - Global authentication state management
- `LoginForm` - User login with validation
- `SignupForm` - User registration with artist/user selection
- `ProtectedRoute` - Route protection based on user type

### Layout
- `Navbar` - Responsive navigation with animations
- `HeroSection` - 3D animated landing section

### Artwork
- `ArtworkCard` - Interactive artwork display with engagement features
- `SearchBar` - Advanced search and filtering system

### Pages
- `HomePage` - Landing page with artwork showcase
- `ArtistDashboard` - Artist-specific dashboard
- `UserDashboard` - User-specific dashboard
- `ProfilePage` - User profile management
- `AchievementsPage` - Badge and achievement system
- `ExplorePage` - Artwork discovery
- `ArtistsPage` - Artist directory

## 🎨 Design Features

- **Dark Theme** - Modern dark mode with purple/pink gradients
- **Glassmorphism** - Backdrop blur effects throughout
- **Smooth Animations** - Framer Motion for page transitions and interactions
- **3D Elements** - Three.js integration for immersive experiences
- **Neon Effects** - Glowing elements for badges and highlights
- **Hover Effects** - Interactive feedback on all clickable elements

## 🔧 Customization

### Adding New Categories
Update the `categories` array in `src/data/mockData.ts`:
```typescript
export const categories = [
  "All",
  "Abstract",
  "Realism",
  "Anime",
  "3D Art",
  "Digital Painting",
  "Photography",
  "Pixel Art",
  "Concept Art",
  "Your New Category" // Add here
];
```

### Adding New Badges
Update the `mockBadges` array in `src/data/mockData.ts`:
```typescript
{
  id: "new-badge",
  name: "New Achievement",
  description: "Description of the achievement",
  icon: "🏆",
  color: "text-yellow-400",
  glowColor: "shadow-yellow-400/50",
  unlocked: false
}
```

## 🚀 Deployment

The application can be deployed to any platform that supports Next.js:

- **Vercel** (Recommended)
- **Netlify**
- **AWS Amplify**
- **Railway**

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

If you have any questions or need help, please open an issue on GitHub.

---

**Built with ❤️ for the digital art community**