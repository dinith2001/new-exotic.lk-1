import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Car, 
  BarChart3, 
  Mail, 
  Users, 
  Settings, 
  Menu, 
  X, 
  Search, 
  Bell,
  ChevronRight,
  ChevronLeft,
  ArrowRight,
  ChevronDown,
  Instagram,
  Facebook,
  Youtube,
  Twitter,
  Linkedin,
  TrendingUp,
  AlertTriangle,
  Zap,
  MapPin,
  Heart,
  Eye,
  MessageSquare,
  Share,
  Phone,
  SlidersHorizontal,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ResponsiveContainer, 
  RadialBarChart, 
  RadialBar, 
  Legend, 
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  CartesianGrid
} from 'recharts';
import { cn } from './lib/utils';
import { 
  MOCK_LISTINGS, 
  MARKET_TRENDS, 
  HEATMAP_DATA, 
  FUNNEL_DATA, 
  DEPRECIATION_DATA, 
  SENTIMENT_DATA 
} from './data/mockData';

// --- Components ---

const Navbar = ({ isDealer = false }) => {
  return (
    <nav className={cn(
      "sticky top-0 z-50 w-full px-6 py-4 flex items-center justify-between transition-all duration-300",
      isDealer ? "bg-matte-black border-b border-white/10" : "bg-white/80 backdrop-blur-md border-b border-gray-100"
    )}>
      <div className="flex items-center gap-2">
        <div className={cn("w-10 h-10 rounded-full flex items-center justify-center font-serif font-bold text-xl", isDealer ? "bg-gold text-matte-black" : "bg-matte-black text-white")}>
          E
        </div>
        <span className={cn("text-2xl font-serif font-bold tracking-tight", isDealer ? "text-white" : "text-matte-black")}>
          EXOTICS<span className="text-gold">.LK</span>
        </span>
      </div>

      {!isDealer && (
        <div className="hidden md:flex items-center gap-8">
          {['Home', 'Collection', 'Sell', 'Login'].map((item) => (
            <a key={item} href="#" className="text-sm font-medium hover:text-gold transition-colors">
              {item}
            </a>
          ))}
        </div>
      )}

      {isDealer && (
        <div className="flex items-center gap-4">
          <button className="p-2 text-gray-400 hover:text-white transition-colors relative">
            <Bell size={20} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-rose-500 rounded-full" />
          </button>
          <div className="flex items-center gap-3 pl-4 border-l border-white/10">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-medium text-white">Platinum Motors</p>
              <p className="text-[10px] text-gray-400 uppercase tracking-widest">Dealer Admin</p>
            </div>
            <div className="w-8 h-8 rounded-full bg-gold/20 border border-gold/50 flex items-center justify-center text-gold font-bold text-xs">
              PM
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

const Sidebar = ({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (t: string) => void }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'inventory', label: 'Inventory', icon: Car },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'inbox', label: 'Inbox', icon: Mail },
    { id: 'staff', label: 'Staff', icon: Users },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="w-64 bg-matte-black border-r border-white/10 h-[calc(100vh-73px)] sticky top-[73px] hidden lg:flex flex-col py-6">
      <div className="flex-1 px-4 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
              activeTab === item.id 
                ? "bg-gold text-matte-black font-semibold shadow-lg shadow-gold/20" 
                : "text-gray-400 hover:bg-white/5 hover:text-white"
            )}
          >
            <item.icon size={20} className={cn("transition-transform group-hover:scale-110", activeTab === item.id ? "text-matte-black" : "text-gray-500")} />
            <span className="text-sm">{item.label}</span>
          </button>
        ))}
      </div>
      <div className="px-6 py-4">
        <div className="p-4 rounded-2xl bg-gradient-to-br from-gold/20 to-transparent border border-gold/20">
          <p className="text-xs font-medium text-gold mb-1">PRO PLAN</p>
          <p className="text-[10px] text-gray-400 mb-3">Your subscription expires in 12 days.</p>
          <button className="w-full py-2 bg-gold text-matte-black text-[10px] font-bold uppercase tracking-widest rounded-lg hover:bg-white transition-colors">
            Renew Now
          </button>
        </div>
      </div>
    </aside>
  );
};

const BrandBar = ({ onBrandClick }: { onBrandClick: (brand: string) => void }) => {
  const brands = [
    { name: 'Bugatti', domain: 'bugatti.com' },
    { name: 'Ferrari', domain: 'ferrari.com' },
    { name: 'Lamborghini', domain: 'lamborghini.com' },
    { name: 'Mercedes-Benz', domain: 'mercedes-benz.com' },
    { name: 'Rolls-Royce', domain: 'rolls-roycemotorcars.com' },
    { name: 'McLaren', domain: 'mclaren.com' },
    { name: 'Porsche', domain: 'porsche.com' },
    { name: 'Bentley', domain: 'bentleymotors.com' },
    { name: 'BMW', domain: 'bmw.com' },
    { name: 'Audi', domain: 'audi.com' },
  ];

  return (
    <div className="w-full bg-white py-16 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between mb-8">
          <h2 className="text-2xl md:text-3xl font-serif text-matte-black">Popular Makes</h2>
          <button 
            onClick={() => onBrandClick('')}
            className="text-sm font-medium text-gray-500 hover:text-gold transition-colors"
          >
            View all
          </button>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-10 gap-4">
          {brands.map((brand) => (
            <motion.button
              key={brand.name}
              onClick={() => onBrandClick(brand.name)}
              whileHover={{ y: -2 }}
              className="border border-gray-200 bg-white h-28 flex items-center justify-center p-6 cursor-pointer hover:shadow-md transition-all duration-200 rounded-sm"
            >
              <img 
                src={`https://logo.clearbit.com/${brand.domain}`} 
                alt={brand.name}
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
};

const PopularSearches = ({ onSearchClick }: { onSearchClick: (name: string) => void }) => {
  const searches = [
    { "name": "Porsche 911 GT3", "listings": "12 LISTINGS", "image": "https://images.unsplash.com/photo-1503376713259-8d8583486307?auto=format&fit=crop&q=80&w=300&h=200" },
    { "name": "Lamborghini Huracan", "listings": "8 LISTINGS", "image": "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&q=80&w=300&h=200" },
    { "name": "Mercedes-Benz G-Class", "listings": "15 LISTINGS", "image": "https://images.unsplash.com/photo-1520031441872-265e4ff70366?auto=format&fit=crop&q=80&w=300&h=200" },
    { "name": "Ferrari F8 Tributo", "listings": "5 LISTINGS", "image": "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=300&h=200" },
    { "name": "Rolls-Royce Cullinan", "listings": "3 LISTINGS", "image": "https://images.unsplash.com/photo-1631828886369-0f46c6b412bc?auto=format&fit=crop&q=80&w=300&h=200" },
    { "name": "Range Rover SV", "listings": "22 LISTINGS", "image": "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?auto=format&fit=crop&q=80&w=300&h=200" }
  ];

  return (
    <div className="w-full bg-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl md:text-3xl font-serif text-matte-black">Popular Searches</h2>
          <div className="flex gap-2">
            <button className="border border-gray-200 rounded-full p-2 text-gray-600 hover:bg-gray-50 cursor-pointer transition-colors">
              <ChevronLeft size={20} />
            </button>
            <button className="border border-gray-200 rounded-full p-2 text-gray-600 hover:bg-gray-50 cursor-pointer transition-colors">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {searches.map((item) => (
            <div 
              key={item.name}
              className="relative flex flex-row border border-gray-200 bg-white cursor-pointer hover:shadow-lg transition-shadow duration-300 group overflow-hidden rounded-sm"
            >
              <div className="w-1/3 h-28 shrink-0">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="w-2/3 flex flex-col justify-between p-4">
                <button 
                  onClick={() => onSearchClick(item.name)}
                  className="text-left text-sm font-medium text-gray-900 font-sans before:absolute before:inset-0 before:z-10"
                >
                  {item.name}
                </button>
                <div className="flex justify-between items-end relative z-20">
                  <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">{item.listings}</span>
                  <ArrowRight size={16} className="text-gray-400 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const ListingCard: React.FC<{ item: any, onClick: (title: string) => void }> = ({ item, onClick }) => (
  <div className="relative flex flex-col border border-gray-200 bg-white group cursor-pointer rounded-sm overflow-hidden hover:shadow-lg transition-shadow duration-300">
    <div className="relative w-full aspect-[3/2] overflow-hidden">
      <img 
        src={item.image} 
        alt={item.title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        referrerPolicy="no-referrer"
      />
      {item.isNew && (
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-sm text-matte-black shadow-sm z-20">
          New 3 hours ago
        </div>
      )}
      <button 
        onClick={(e) => { e.stopPropagation(); }}
        className="absolute top-3 right-3 bg-white p-2 rounded-full shadow-sm hover:scale-105 transition-transform relative z-20"
      >
        <Heart size={16} className="text-gray-600" />
      </button>
      <div className="absolute bottom-3 right-3 bg-black/70 text-white text-[10px] px-2 py-1 rounded font-bold">
        {item.imageCount || '1/12'}
      </div>
    </div>
    
    <div className="p-4 flex flex-col space-y-2">
      <div className="flex justify-between items-center relative z-20">
        <span className="text-lg font-bold text-gray-900 font-sans">{item.price}</span>
        <div className="flex items-center text-sm font-medium text-gray-900 hover:text-gray-600 transition-colors">
          <span>Contact</span>
          <Mail size={16} className="ml-1.5" />
        </div>
      </div>
      <button 
        onClick={() => onClick(item.title)}
        className="text-left text-base text-gray-800 font-sans before:absolute before:inset-0 before:z-10"
      >
        {item.title}
      </button>
      <p className="text-sm text-gray-500 font-sans">{item.location}</p>
    </div>
  </div>
);

const FeaturedListings = ({ onListingClick }: { onListingClick: (title: string) => void }) => {
  const listings = [
    { "price": "$124,997", "title": "2014 Ferrari FF", "location": "Sacramento, CA, United States", "imageCount": "1/50", "image": "https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&q=80&w=800" },
    { "price": "$41,956", "title": "1956 Ford Thunderbird", "location": "Calverton, United States", "imageCount": "1/10", "image": "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800" },
    { "price": "$288,000", "title": "2024 Porsche 911", "location": "Portland, OR, United States", "imageCount": "1/7", "image": "https://images.unsplash.com/photo-1503376713259-8d8583486307?auto=format&fit=crop&q=80&w=800" },
    { "price": "$3,200,000", "title": "2020 Bugatti Chiron", "location": "Miami, FL, United States", "imageCount": "1/35", "image": "https://images.unsplash.com/photo-1608848461950-0fe51dfc41cb?auto=format&fit=crop&q=80&w=800" },
    { "price": "$450,000", "title": "2023 Lamborghini Aventador", "location": "Los Angeles, CA, United States", "imageCount": "1/22", "image": "https://images.unsplash.com/photo-1519245659620-e859806a8d3b?auto=format&fit=crop&q=80&w=800" },
    { "price": "$1,100,000", "title": "2019 McLaren Senna", "location": "Dallas, TX, United States", "imageCount": "1/15", "image": "https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&q=80&w=800" }
  ];

  return (
    <div className="w-full bg-white py-16 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-2xl md:text-3xl font-serif text-matte-black mb-8">Featured</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {listings.map((item, idx) => (
            <ListingCard key={idx} item={{...item, isNew: idx === 0}} onClick={onListingClick} />
          ))}
        </div>
      </div>
    </div>
  );
};

const Footer = () => {
  return (
    <footer className="w-full">
      {/* Part 1: Newsletter Section */}
      <div className="bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl lg:text-4xl font-serif text-gray-900 mb-4">Get Luxury Trends & Tips</h2>
            <p className="text-gray-600 font-sans">Receive our top luxury picks and tips from our experts delivered to your inbox each week.</p>
          </div>
          <div>
            <div className="flex flex-col">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="border border-gray-300 p-4 w-full focus:outline-none focus:border-gray-500 transition-colors"
              />
              <button className="bg-[#111] text-white p-4 w-full mt-2 hover:bg-black transition-colors font-bold uppercase tracking-widest text-xs">
                Subscribe to Newsletter
              </button>
              <p className="text-[10px] text-gray-500 uppercase tracking-wide mt-4">
                BY SHARING YOUR EMAIL, YOU AGREE TO OUR <span className="font-bold text-gray-700">TERMS OF USE</span> AND <span className="font-bold text-gray-700">PRIVACY</span>.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Part 2: Main Footer */}
      <div className="bg-[#111111] text-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {/* Column 1 */}
            <div>
              <h4 className="text-xs text-gray-400 font-bold tracking-wider mb-6 uppercase">EXOTICS.LK</h4>
              <div className="space-y-4">
                {['About', 'Contact', 'Careers', 'Help & FAQ', 'Terms', 'Privacy'].map(link => (
                  <a key={link} href="#" className="text-sm text-gray-400 hover:text-white block transition-colors">{link}</a>
                ))}
              </div>
            </div>

            {/* Column 2 */}
            <div>
              <h4 className="text-xs text-gray-400 font-bold tracking-wider mb-6 uppercase">CATEGORIES</h4>
              <div className="space-y-4">
                {['Real Estate', 'Cars', 'Yachts', 'Jets', 'Watches', 'Jewelry', 'Lifestyle'].map(link => (
                  <a key={link} href="#" className="text-sm text-gray-400 hover:text-white block transition-colors">{link}</a>
                ))}
              </div>
            </div>

            {/* Column 3 */}
            <div>
              <h4 className="text-xs text-gray-400 font-bold tracking-wider mb-6 uppercase">CATALOG</h4>
              <div className="space-y-4">
                {['All Brands', 'All Businesses'].map(link => (
                  <a key={link} href="#" className="text-sm text-gray-400 hover:text-white block transition-colors">{link}</a>
                ))}
              </div>
            </div>

            {/* Column 4 */}
            <div>
              <h4 className="text-xs text-gray-400 font-bold tracking-wider mb-6 uppercase">FOR BUSINESS</h4>
              <div className="space-y-4">
                {['Sell With Us', 'Partner', 'Linking'].map(link => (
                  <a key={link} href="#" className="text-sm text-gray-400 hover:text-white block transition-colors">{link}</a>
                ))}
              </div>
            </div>

            {/* Column 5 */}
            <div>
              <h4 className="text-xs text-gray-400 font-bold tracking-wider mb-6 uppercase">MOBILE APP</h4>
              <div className="w-24 h-24 bg-white p-1 mb-4">
                <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://exotics.lk" alt="QR Code" className="w-full h-full" />
              </div>
              <img src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg" alt="App Store" className="h-8 opacity-80 hover:opacity-100 transition-opacity cursor-pointer" />
            </div>

            {/* Column 6 */}
            <div>
              <h4 className="text-xs text-gray-400 font-bold tracking-wider mb-6 uppercase">SETTINGS</h4>
              <div className="space-y-3">
                {[
                  { label: 'Language', value: 'English' },
                  { label: 'Currency', value: 'LKR' },
                  { label: 'Units', value: 'Metric' }
                ].map(setting => (
                  <div key={setting.label} className="w-full bg-transparent border border-gray-700 text-gray-300 p-2 text-sm flex justify-between items-center cursor-pointer hover:border-gray-500 transition-colors">
                    <span>{setting.value}</span>
                    <ChevronDown size={14} />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Part 3: Bottom Sub-Footer */}
          <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 bg-gold text-matte-black flex items-center justify-center font-bold text-xs rounded-sm">E</div>
              <span className="text-xs text-gray-500">Copyright © 2026 Exotics.lk B.V.®</span>
            </div>
            
            <div className="flex items-center space-x-6">
              {[Instagram, Facebook, Youtube, Twitter, Linkedin].map((Icon, idx) => (
                <Icon key={idx} size={20} className="text-gray-400 hover:text-white cursor-pointer transition-colors" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Pages ---

const HomePage = ({ onNavigate }: { onNavigate: (path: string) => void }) => (
  <div className="min-h-screen">
    <Navbar />
    <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
      <img 
        src="https://picsum.photos/seed/luxury-car/1920/1080" 
        className="absolute inset-0 w-full h-full object-cover brightness-50"
        alt="Hero"
      />
      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-serif text-white mb-6 leading-tight"
        >
          The Pinnacle of <span className="italic text-gold">Automotive Excellence</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-lg text-gray-300 mb-12 font-light tracking-wide"
        >
          Sri Lanka's premier marketplace for ultra-luxury vehicles. Curated, verified, and exceptional.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="bg-white p-2 rounded-full shadow-2xl flex items-center max-w-2xl mx-auto"
        >
          <div className="flex-1 flex items-center px-6 gap-3">
            <Search className="text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Search by Brand, Model, or Keyword..." 
              className="w-full py-3 outline-none text-matte-black"
            />
          </div>
          <button className="bg-matte-black text-white px-8 py-3 rounded-full font-medium hover:bg-gold transition-colors">
            Search
          </button>
        </motion.div>
      </div>
    </section>

    <BrandBar onBrandClick={(brand) => onNavigate(`/collection?brand=${brand.toLowerCase()}`)} />
    <PopularSearches onSearchClick={(query) => onNavigate(`/collection?search=${query.toLowerCase()}`)} />
    <FeaturedListings onListingClick={(title) => onNavigate(`/car/${title.toLowerCase().replace(/\s+/g, '-')}`)} />

    <section className="py-24 px-6 max-w-7xl mx-auto">
      <div className="flex items-end justify-between mb-12">
        <div>
          <h2 className="text-4xl mb-2">Trending Now</h2>
          <p className="text-gray-500">The most sought-after listings this week.</p>
        </div>
        <button className="text-gold font-medium flex items-center gap-2 group">
          View All Collection <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {MOCK_LISTINGS.slice(0, 3).map((car) => (
          <motion.div 
            key={car.id}
            whileHover={{ y: -10 }}
            className="group cursor-pointer"
          >
            <div className="aspect-[4/3] overflow-hidden rounded-2xl mb-4 relative">
              <img src={car.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={car.model} />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-matte-black">
                {car.year}
              </div>
            </div>
            <h3 className="text-xl mb-1">{car.make} {car.model}</h3>
            <p className="text-gold font-serif text-lg">LKR {car.price.toLocaleString()}</p>
          </motion.div>
        ))}
      </div>
    </section>
  </div>
);

const DealerDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="min-h-screen bg-matte-black text-white">
      <Navbar isDealer />
      <div className="flex">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        
        <main className="flex-1 p-8 overflow-y-auto max-h-[calc(100vh-73px)]">
          {/* AI Insight Bar */}
          <div className="mb-8 p-4 rounded-2xl bg-gradient-to-r from-blue-600/20 via-indigo-600/20 to-purple-600/20 border border-blue-500/30 flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-blue-500 flex items-center justify-center shadow-lg shadow-blue-500/40">
              <Zap size={20} className="text-white fill-white" />
            </div>
            <div className="flex-1">
              <p className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-1">AI Dealer Insight</p>
              <div className="flex items-center gap-6 overflow-hidden">
                <motion.p 
                  animate={{ x: [0, -20, 0] }}
                  transition={{ duration: 10, repeat: Infinity }}
                  className="text-sm font-medium text-white whitespace-nowrap"
                >
                  🔮 AI Prediction: Toyota Aqua 2017 demand is up 22% this week. Sourcing recommended.
                </motion.p>
                <div className="h-4 w-[1px] bg-white/10" />
                <p className="text-sm font-medium text-rose-400 whitespace-nowrap">
                  ⚠️ Price Alert: Your Honda Vezel is overpriced by LKR 485,000 vs Market Avg.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Listing Health Score */}
            <div className="bg-gunmetal p-6 rounded-3xl border border-white/5">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400">Listing Health</h3>
                <BarChart3 size={18} className="text-gold" />
              </div>
              <div className="h-48 flex items-center justify-center relative">
                <ResponsiveContainer width="100%" height="100%">
                  <RadialBarChart 
                    cx="50%" 
                    cy="50%" 
                    innerRadius="60%" 
                    outerRadius="100%" 
                    barSize={10} 
                    data={[{ name: 'Health', value: 84, fill: '#10b981' }]}
                    startAngle={90}
                    endAngle={-270}
                  >
                    <RadialBar background dataKey="value" cornerRadius={5} />
                  </RadialBarChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-4xl font-bold">84</span>
                  <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest">Excellent</span>
                </div>
              </div>
              <div className="mt-4 space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-400">Image Quality</span>
                  <span className="text-emerald-400 font-bold">High</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-400">Price Fairness</span>
                  <span className="text-emerald-400 font-bold">Fair</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-400">Description Depth</span>
                  <span className="text-rose-400 font-bold">Low</span>
                </div>
              </div>
            </div>

            {/* Price Competitiveness */}
            <div className="bg-gunmetal p-6 rounded-3xl border border-white/5">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400">Price Index</h3>
                <TrendingUp size={18} className="text-gold" />
              </div>
              <div className="h-48 flex flex-col items-center justify-center">
                <div className="w-full h-4 bg-white/5 rounded-full overflow-hidden flex mb-4">
                  <div className="h-full w-1/3 bg-emerald-500/50 border-r border-white/10" />
                  <div className="h-full w-1/3 bg-amber-500/50 border-r border-white/10 relative">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-full bg-white shadow-[0_0_10px_white]" />
                  </div>
                  <div className="h-full w-1/3 bg-rose-500/50" />
                </div>
                <div className="flex justify-between w-full text-[10px] font-bold uppercase tracking-widest text-gray-500">
                  <span>Under</span>
                  <span className="text-white">Fair Market</span>
                  <span>Over</span>
                </div>
                <div className="mt-8 text-center">
                  <p className="text-2xl font-bold">Fair Market</p>
                  <p className="text-xs text-gray-400 mt-1">Within 2.5% of market average</p>
                </div>
              </div>
            </div>

            {/* Time on Market Prediction */}
            <div className="bg-gunmetal p-6 rounded-3xl border border-white/5">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400">Sale Prediction</h3>
                <Zap size={18} className="text-gold" />
              </div>
              <div className="h-48 flex flex-col justify-center">
                <div className="mb-6">
                  <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">Estimated Sale in</p>
                  <p className="text-5xl font-bold text-gold">14 <span className="text-xl font-normal text-gray-500">Days</span></p>
                </div>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-[10px] uppercase tracking-widest text-gray-400 mb-1">
                      <span>Your Inventory</span>
                      <span className="text-white">14 Days</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: '63%' }}
                        className="h-full bg-gold"
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-[10px] uppercase tracking-widest text-gray-400 mb-1">
                      <span>Market Average</span>
                      <span className="text-white">22 Days</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: '100%' }}
                        className="h-full bg-white/20"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Customer Funnel */}
            <div className="bg-gunmetal p-6 rounded-3xl border border-white/5">
              <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-8">Conversion Funnel</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={FUNNEL_DATA} layout="vertical" margin={{ left: 40 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" horizontal={false} />
                    <XAxis type="number" hide />
                    <YAxis 
                      dataKey="name" 
                      type="category" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: '#9ca3af', fontSize: 12 }} 
                    />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#18181b', border: '1px solid #ffffff10', borderRadius: '12px' }}
                      itemStyle={{ color: '#fff' }}
                    />
                    <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={30}>
                      {FUNNEL_DATA.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-6 p-4 rounded-2xl bg-white/5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-rose-500/20 flex items-center justify-center text-rose-500">
                    <Heart size={20} fill="currentColor" />
                  </div>
                  <div>
                    <p className="text-xl font-bold">84</p>
                    <p className="text-[10px] text-gray-400 uppercase tracking-widest">Users favorited your cars</p>
                  </div>
                </div>
                <button className="text-xs font-bold text-gold hover:underline">View Leads</button>
              </div>
            </div>

            {/* Market Demand Heatmap */}
            <div className="bg-gunmetal p-6 rounded-3xl border border-white/5">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400">Top Buyer Locations</h3>
                <MapPin size={18} className="text-gold" />
              </div>
              <div className="space-y-4">
                {HEATMAP_DATA.map((item, idx) => (
                  <div key={item.location} className="flex items-center gap-4">
                    <span className="w-24 text-sm text-gray-300">{item.location}</span>
                    <div className="flex-1 h-3 bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${item.percentage}%` }}
                        transition={{ delay: idx * 0.1 }}
                        className="h-full bg-gradient-to-r from-gold/40 to-gold"
                      />
                    </div>
                    <span className="w-10 text-right text-xs font-bold text-gold">{item.percentage}%</span>
                  </div>
                ))}
              </div>
              <div className="mt-8 pt-6 border-t border-white/5">
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-4">Trending Models</h4>
                <div className="grid grid-cols-2 gap-4">
                  {MARKET_TRENDS.slice(0, 4).map((trend) => (
                    <div key={trend.model} className="flex items-center justify-between p-3 rounded-xl bg-white/5">
                      <span className="text-xs font-medium">{trend.model}</span>
                      <div className="flex items-center gap-1 text-emerald-400">
                        <TrendingUp size={12} />
                        <span className="text-[10px] font-bold">+{trend.growth}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Inventory Value / Depreciation */}
            <div className="bg-gunmetal p-6 rounded-3xl border border-white/5 lg:col-span-2">
              <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-8">Inventory Value Trend (90D)</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={DEPRECIATION_DATA}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 10 }} />
                    <YAxis hide />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#18181b', border: '1px solid #ffffff10', borderRadius: '12px' }}
                      itemStyle={{ color: '#fff' }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="value" 
                      stroke="#D4AF37" 
                      strokeWidth={3} 
                      dot={{ fill: '#D4AF37', strokeWidth: 2, r: 4 }}
                      activeDot={{ r: 6, strokeWidth: 0 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Profit Estimator */}
            <div className="bg-gunmetal p-6 rounded-3xl border border-white/5">
              <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-6">Profit Margin Estimator</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 block mb-2">Buy Price (LKR)</label>
                  <input type="text" defaultValue="35,000,000" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-gold/50 transition-colors" />
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 block mb-2">Fix/Prep Cost (LKR)</label>
                  <input type="text" defaultValue="1,200,000" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-gold/50 transition-colors" />
                </div>
                <div className="pt-4 mt-4 border-t border-white/5">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1">Projected Profit</p>
                  <p className="text-3xl font-bold text-emerald-400">LKR 4.5M</p>
                  <p className="text-[10px] text-gray-400 mt-1">Estimated based on market avg: LKR 40.7M</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
             {/* Review Sentiment */}
             <div className="bg-gunmetal p-6 rounded-3xl border border-white/5">
              <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-8">Review Sentiment Analysis</h3>
              <div className="flex items-center gap-8">
                <div className="h-48 w-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={SENTIMENT_DATA}
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {SENTIMENT_DATA.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex-1 space-y-4">
                  {SENTIMENT_DATA.map((item) => (
                    <div key={item.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.fill }} />
                        <span className="text-sm text-gray-300">{item.name}</span>
                      </div>
                      <span className="text-sm font-bold">{item.value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quality Alerts */}
            <div className="bg-gunmetal p-6 rounded-3xl border border-white/5">
              <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-6">Quality & Operational Alerts</h3>
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-start gap-4">
                  <AlertTriangle className="text-rose-500 shrink-0" size={20} />
                  <div>
                    <p className="text-sm font-bold text-rose-500">Missing Media Assets</p>
                    <p className="text-xs text-gray-400 mt-1">3 Listings (Defender, G63, Ghost) are missing interior photos. This reduces health score by 15%.</p>
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-start gap-4">
                  <MessageSquare className="text-amber-500 shrink-0" size={20} />
                  <div>
                    <p className="text-sm font-bold text-amber-500">Slow Response Time</p>
                    <p className="text-xs text-gray-400 mt-1">2 Unanswered leads are older than 4 hours. Market leaders respond within 15 mins.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

const CollectionPage = ({ onNavigate }: { onNavigate: (path: string) => void }) => {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  
  const filters = [
    { id: 'makes', label: 'All Makes' },
    { id: 'year', label: 'Year' },
    { id: 'price', label: 'Price' },
    { id: 'body', label: 'Body Style' },
    { id: 'country', label: 'All Countries' }
  ];

  const popularMakes = ['Ferrari', 'Bugatti', 'Lamborghini', 'Porsche', 'Koenigsegg', 'Pagani', 'Mercedes', 'Rolls-Royce', 'Aston Martin', 'Bentley'];
  const allMakes = ['Acura', 'Alfa Romeo', 'Aston Martin', 'Audi', 'BMW', 'Bentley', 'Bugatti', 'Cadillac', 'Chevrolet', 'Chrysler', 'Dodge', 'Ferrari', 'Ford', 'GMC', 'Honda', 'Hyundai', 'Infiniti', 'Jaguar', 'Jeep', 'Kia', 'Lamborghini', 'Land Rover', 'Lexus', 'Lincoln', 'Lotus', 'Maserati', 'Mazda', 'McLaren', 'Mercedes-Benz', 'Mini', 'Mitsubishi', 'Nissan', 'Pagani', 'Porsche', 'Ram', 'Rolls-Royce', 'Subaru', 'Tesla', 'Toyota', 'Volkswagen', 'Volvo'];

  const bodyStyles = ['SUV', 'Coupe', 'Pickup', 'Sedan', 'Cabriolet', 'Other'];

  const collectionListings = [
    { "price": "$124,997", "title": "2014 Ferrari FF", "location": "Sacramento, CA, United States", "image": "https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&q=80&w=800", isNew: true },
    { "price": "$41,956", "title": "1956 Ford Thunderbird", "location": "Calverton, United States", "image": "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800" },
    { "price": "$288,000", "title": "2024 Porsche 911", "location": "Portland, OR, United States", "image": "https://images.unsplash.com/photo-1503376713259-8d8583486307?auto=format&fit=crop&q=80&w=800" },
    { "price": "$3,200,000", "title": "2020 Bugatti Chiron", "location": "Miami, FL, United States", "image": "https://images.unsplash.com/photo-1608848461950-0fe51dfc41cb?auto=format&fit=crop&q=80&w=800" },
    { "price": "$450,000", "title": "2023 Lamborghini Aventador", "location": "Los Angeles, CA, United States", "image": "https://images.unsplash.com/photo-1519245659620-e859806a8d3b?auto=format&fit=crop&q=80&w=800" },
    { "price": "$1,100,000", "title": "2019 McLaren Senna", "location": "Dallas, TX, United States", "image": "https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&q=80&w=800" },
    { "price": "$550,000", "title": "2022 Ferrari 812 GTS", "location": "Dubai, UAE", "image": "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=800" },
    { "price": "$185,000", "title": "2021 Mercedes-Benz G63", "location": "London, UK", "image": "https://images.unsplash.com/photo-1520031441872-265e4ff70366?auto=format&fit=crop&q=80&w=800" },
    { "price": "$320,000", "title": "2023 Bentley Continental", "location": "Monaco", "image": "https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?auto=format&fit=crop&q=80&w=800" },
  ];

  const toggleDropdown = (id: string) => {
    setActiveDropdown(activeDropdown === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-white" onClick={() => setActiveDropdown(null)}>
      <Navbar />
      
      {/* Horizontal Filter Bar */}
      <div className="w-full border-b border-gray-200 py-4 mb-8 relative z-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center gap-3 overflow-x-auto scrollbar-hide">
          <button className="bg-[#111] text-white rounded-full px-5 py-2.5 text-sm font-medium flex items-center gap-2 flex-shrink-0 cursor-pointer hover:bg-black transition-colors">
            <SlidersHorizontal size={16} />
            All Filters
          </button>
          
          {filters.map(filter => (
            <div key={filter.id} className="relative flex-shrink-0" onClick={(e) => e.stopPropagation()}>
              <button 
                onClick={() => toggleDropdown(filter.id)}
                className={cn(
                  "bg-white border rounded-full px-4 py-2.5 text-sm text-gray-700 flex items-center gap-2 cursor-pointer hover:border-gray-400 transition-colors",
                  activeDropdown === filter.id ? "border-gray-900 shadow-sm" : "border-gray-300"
                )}
              >
                {filter.label}
                <ChevronDown size={14} className={cn("text-gray-400 transition-transform", activeDropdown === filter.id && "rotate-180")} />
              </button>

              <AnimatePresence>
                {activeDropdown === filter.id && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full left-0 mt-2 bg-white border border-gray-200 shadow-lg rounded-md z-50 overflow-hidden"
                  >
                    {filter.id === 'makes' && (
                      <div className="w-56 max-h-96 overflow-y-auto py-2">
                        <div className="px-4 py-2 text-xs text-gray-400 uppercase tracking-wider">Popular</div>
                        {popularMakes.map(make => (
                          <div key={make} className="px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 cursor-pointer transition-colors">
                            {make}
                          </div>
                        ))}
                        <div className="px-4 py-2 text-xs text-gray-400 uppercase tracking-wider mt-2 border-t border-gray-50">All</div>
                        {allMakes.map(make => (
                          <div key={make} className="px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 cursor-pointer transition-colors">
                            {make}
                          </div>
                        ))}
                      </div>
                    )}

                    {(filter.id === 'year' || filter.id === 'price') && (
                      <div className="w-72 p-4 flex gap-4 items-center">
                        <div className="flex-1 relative">
                          <select className="w-full border border-gray-300 rounded-md p-2 pr-8 text-sm text-gray-700 focus:outline-none focus:border-gray-500 bg-white appearance-none cursor-pointer">
                            <option>Min</option>
                            {filter.id === 'year' ? (
                              Array.from({ length: 50 }, (_, i) => 2024 - i).map(y => <option key={y}>{y}</option>)
                            ) : (
                              [10000, 50000, 100000, 250000, 500000, 1000000].map(p => <option key={p}>${p.toLocaleString()}</option>)
                            )}
                          </select>
                          <ChevronDown size={14} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                        </div>
                        <div className="flex-1 relative">
                          <select className="w-full border border-gray-300 rounded-md p-2 pr-8 text-sm text-gray-700 focus:outline-none focus:border-gray-500 bg-white appearance-none cursor-pointer">
                            <option>Max</option>
                            {filter.id === 'year' ? (
                              Array.from({ length: 50 }, (_, i) => 2024 - i).map(y => <option key={y}>{y}</option>)
                            ) : (
                              [50000, 100000, 250000, 500000, 1000000, 5000000].map(p => <option key={p}>${p.toLocaleString()}</option>)
                            )}
                          </select>
                          <ChevronDown size={14} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                        </div>
                      </div>
                    )}

                    {filter.id === 'body' && (
                      <div className="w-48 p-4 flex flex-col gap-3">
                        {bodyStyles.map(style => (
                          <label key={style} className="flex items-center gap-3 cursor-pointer group">
                            <input 
                              type="checkbox" 
                              className="w-4 h-4 border-gray-300 rounded text-black focus:ring-black cursor-pointer accent-black" 
                            />
                            <span className="text-sm text-gray-700 group-hover:text-black transition-colors">{style}</span>
                          </label>
                        ))}
                      </div>
                    )}

                    {filter.id === 'country' && (
                      <div className="w-56 py-2">
                        {['United States', 'United Kingdom', 'Germany', 'Italy', 'France', 'UAE', 'Japan'].map(c => (
                          <div key={c} className="px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 cursor-pointer transition-colors">
                            {c}
                          </div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
          
          <button className="ml-auto bg-white border border-gray-300 rounded-full px-4 py-2.5 text-sm text-gray-500 flex items-center gap-2 flex-shrink-0 cursor-pointer hover:border-gray-400 transition-colors">
            <Bell size={16} />
            Save Search
          </button>
        </div>
      </div>

      {/* Page Header */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 mb-8">
        <nav className="text-sm text-gray-500 mb-2">Cars</nav>
        <h1 className="text-4xl lg:text-5xl font-serif text-gray-900 mb-3">Luxury Cars for Sale</h1>
        <p className="text-sm text-gray-600 font-sans">18,000+ listings</p>
      </div>

      {/* Listing Grid */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {collectionListings.map((car, idx) => (
            <ListingCard 
              key={idx} 
              item={car} 
              onClick={(title) => onNavigate(`/car/${title.toLowerCase().replace(/\s+/g, '-')}`)} 
            />
          ))}
        </div>
      </div>
    </div>
  );
};

const CarDetailPage = ({ onNavigate }: { onNavigate: (path: string) => void }) => {
  const specs = [
    { label: 'Year', value: '2022' },
    { label: 'Mileage', value: '627 Km' },
    { label: 'Engine', value: '12 Cylinder' },
    { label: 'Gearbox', value: 'Automatic' },
    { label: 'Drive', value: 'Lhd' },
    { label: 'Fuel type', value: 'Petrol' },
  ];

  const details = [
    { key: 'VAT Type', value: 'Margin' },
    { key: 'Year', value: '2022' },
    { key: 'Location', value: 'Dubai, United Arab Emirates' },
    { key: 'Mileage', value: '627 Km' },
    { key: 'Engine', value: '6.5L V12' },
    { key: 'Color', value: 'Rosso Corsa' },
    { key: 'Interior color', value: 'Nero' },
  ];

  return (
    <div className="min-h-screen bg-white font-sans">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-6">
        {/* Breadcrumbs */}
        <nav className="text-sm text-gray-500 mb-6 flex items-center gap-2">
          <button onClick={() => onNavigate('/')} className="hover:text-gold">Home</button>
          <ChevronRight size={12} />
          <button onClick={() => onNavigate('/collection')} className="hover:text-gold">Cars</button>
          <ChevronRight size={12} />
          <span className="text-gray-900 font-medium">Ferrari 812 GTS</span>
        </nav>

        {/* Image Gallery */}
        <div className="h-[500px] flex gap-2 overflow-hidden rounded-sm mb-12">
          <div className="w-[60%] relative group">
            <img 
              src="https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&q=80&w=1200" 
              className="w-full h-full object-cover"
              alt="Ferrari 812 GTS Main"
            />
            <div className="absolute bottom-4 left-4 flex gap-2">
              <button className="bg-white px-4 py-2 rounded-full shadow-sm flex items-center gap-2 text-sm font-medium hover:bg-gray-50 transition-colors">
                <Heart size={16} /> Save
              </button>
              <button className="bg-white px-4 py-2 rounded-full shadow-sm flex items-center gap-2 text-sm font-medium hover:bg-gray-50 transition-colors">
                <Share size={16} /> Share
              </button>
            </div>
          </div>
          <div className="w-[40%] flex flex-col gap-2">
            <div className="h-1/2 relative">
              <img 
                src="https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=800" 
                className="w-full h-full object-cover"
                alt="Ferrari 812 GTS Side"
              />
            </div>
            <div className="h-1/2 flex gap-2">
              <div className="w-1/2 relative">
                <img 
                  src="https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=600" 
                  className="w-full h-full object-cover"
                  alt="Ferrari 812 GTS Detail"
                />
              </div>
              <div className="w-1/2 relative group">
                <img 
                  src="https://images.unsplash.com/photo-1611859328053-3cbc9f9399f4?auto=format&fit=crop&q=80&w=600" 
                  className="w-full h-full object-cover"
                  alt="Ferrari 812 GTS Interior"
                />
                <button className="absolute bottom-4 right-4 bg-black/70 text-white text-xs px-4 py-2 rounded font-bold hover:bg-black transition-colors">
                  19 Photos
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column */}
          <div className="lg:col-span-8">
            <div className="flex justify-between items-start mb-8">
              <div>
                <h1 className="text-4xl font-serif text-gray-900 mb-2">2022 Ferrari 812 GTS rwd</h1>
                <p className="text-sm text-gray-500 flex items-center gap-1">
                  <MapPin size={14} /> Dubai, United Arab Emirates
                </p>
              </div>
              <div className="text-right">
                <p className="text-3xl font-serif text-gray-900">Price On Request</p>
              </div>
            </div>

            {/* Quick Specs */}
            <div className="flex flex-wrap gap-x-12 gap-y-8 py-8 border-y border-gray-200 my-8">
              {specs.map((spec) => (
                <div key={spec.label}>
                  <p className="text-lg font-bold text-gray-900 mb-1">{spec.value}</p>
                  <p className="text-xs text-gray-500 uppercase tracking-widest">{spec.label}</p>
                </div>
              ))}
            </div>

            {/* About */}
            <section className="mb-12">
              <h2 className="text-2xl font-serif text-gray-900 mb-6">About This Car</h2>
              <div className="text-gray-800 leading-relaxed space-y-4">
                <p>
                  The Ferrari 812 GTS is the spider version of the 812 Superfast, from which it takes both its specifications and performance, most notably the power unit which, thanks to its ability to unleash a massive 800 cv at 8500 rpm, is the most powerful engine in its class.
                </p>
                <p>
                  This particular example is finished in the iconic Rosso Corsa over a Nero leather interior. It features a high level of specification including carbon fiber interior trim, passenger display, and the highly desirable suspension lifter.
                </p>
                <ul className="grid grid-cols-2 gap-2 mt-6">
                  {['Carbon Fiber Racing Seats', 'Passenger Display', 'JBL Premium Sound', 'Yellow Brake Calipers', 'Scuderia Ferrari Shields', 'Front & Rear Cameras'].map(f => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <div className="w-1 h-1 rounded-full bg-gold" /> {f}
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Car Details Table */}
            <section>
              <h2 className="text-2xl font-serif text-gray-900 mb-8">Car Details</h2>
              <div className="grid grid-cols-1 gap-y-6">
                {details.map((detail) => (
                  <div key={detail.key} className="flex border-b border-gray-100 pb-4">
                    <span className="w-1/3 text-gray-500 text-sm">{detail.key}</span>
                    <span className="w-2/3 text-gray-900 font-medium text-sm">{detail.value}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Column - Sticky Form */}
          <div className="lg:col-span-4">
            <div className="sticky top-24 self-start">
              <div className="border border-gray-200 bg-white p-6 shadow-sm rounded-sm">
                {/* Dealer Info */}
                <div className="flex items-center justify-between mb-8 pb-6 border-b border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 font-bold">
                      DL
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 text-sm">Dourado Luxury Cars</p>
                      <p className="text-[10px] text-gray-500 uppercase tracking-widest">Joined 2 years ago</p>
                    </div>
                  </div>
                  <button className="flex items-center gap-1 text-xs font-bold text-gray-900 hover:text-gold transition-colors">
                    <Phone size={14} /> Call Agent
                  </button>
                </div>

                {/* Form */}
                <form className="space-y-4">
                  <input 
                    type="text" 
                    placeholder="Your name" 
                    className="border border-gray-300 p-3 w-full text-sm focus:outline-none focus:border-black transition-colors"
                  />
                  <input 
                    type="email" 
                    placeholder="Your email address" 
                    className="border border-gray-300 p-3 w-full text-sm focus:outline-none focus:border-black transition-colors"
                  />
                  <div className="flex gap-2">
                    <select className="border border-gray-300 p-3 text-sm bg-white focus:outline-none focus:border-black">
                      <option>+971</option>
                      <option>+94</option>
                      <option>+1</option>
                    </select>
                    <input 
                      type="tel" 
                      placeholder="Phone number" 
                      className="border border-gray-300 p-3 flex-1 text-sm focus:outline-none focus:border-black transition-colors"
                    />
                  </div>
                  <textarea 
                    rows={4}
                    defaultValue="Please contact me regarding 2022 Ferrari 812 GTS rwd. I would like to receive more information and photos."
                    className="border border-gray-300 p-3 w-full text-sm focus:outline-none focus:border-black transition-colors resize-none"
                  />
                  <button className="w-full bg-[#0a4d4a] text-white py-4 font-bold uppercase tracking-widest text-xs hover:opacity-90 transition-opacity">
                    Send Message
                  </button>
                  
                  <div className="space-y-3 pt-2">
                    <label className="flex items-start gap-2 cursor-pointer group">
                      <input type="checkbox" className="mt-1 accent-[#0a4d4a]" />
                      <span className="text-[10px] text-gray-500 leading-tight group-hover:text-gray-700">
                        Notify me of similar listings and luxury news.
                      </span>
                    </label>
                    <label className="flex items-start gap-2 cursor-pointer group">
                      <input type="checkbox" className="mt-1 accent-[#0a4d4a]" />
                      <span className="text-[10px] text-gray-500 leading-tight group-hover:text-gray-700">
                        I agree to the <span className="font-bold">Terms of Use</span> and <span className="font-bold">Privacy Policy</span>.
                      </span>
                    </label>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* You Might Also Like */}
        <section className="border-t border-gray-200 mt-24 pt-16">
          <h2 className="text-3xl font-serif text-gray-900 mb-12">You Might Also Like</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { price: "$450,000", title: "2023 Lamborghini Aventador", location: "Los Angeles, CA", image: "https://images.unsplash.com/photo-1519245659620-e859806a8d3b?auto=format&fit=crop&q=80&w=800" },
              { price: "$288,000", title: "2024 Porsche 911", location: "Portland, OR", image: "https://images.unsplash.com/photo-1503376713259-8d8583486307?auto=format&fit=crop&q=80&w=800" },
              { price: "$1,100,000", title: "2019 McLaren Senna", location: "Dallas, TX", image: "https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&q=80&w=800" }
            ].map((item, idx) => (
              <div 
                key={idx}
                className="relative flex flex-col border border-gray-200 bg-white group cursor-pointer rounded-sm overflow-hidden hover:shadow-lg transition-shadow duration-300"
              >
                <div className="relative w-full aspect-[3/2] overflow-hidden">
                  <img src={item.image} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" alt={item.title} />
                  <button className="absolute top-3 right-3 bg-white p-2 rounded-full shadow-sm hover:scale-105 transition-transform relative z-20">
                    <Heart size={16} className="text-gray-600" />
                  </button>
                </div>
                <div className="p-4 flex flex-col space-y-2">
                  <div className="flex justify-between items-center relative z-20">
                    <span className="text-lg font-bold text-gray-900">{item.price}</span>
                    <div className="flex items-center text-sm font-medium text-gray-900">
                      <span>Contact</span>
                      <Mail size={16} className="ml-1.5" />
                    </div>
                  </div>
                  <button 
                    onClick={() => onNavigate(`/car/${idx}`)}
                    className="text-left text-base text-gray-800 before:absolute before:inset-0 before:z-10"
                  >
                    {item.title}
                  </button>
                  <p className="text-sm text-gray-500">{item.location}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

const SellPage = () => (
  <div className="min-h-screen bg-white">
    <Navbar />
    <div className="max-w-5xl mx-auto px-6 py-24">
      <div className="text-center mb-16">
        <h1 className="text-5xl mb-4">Sell Your Masterpiece</h1>
        <p className="text-gray-500 max-w-2xl mx-auto">Choose the path that suits your timeline. Whether you're a private owner or a certified dealer, we provide the platform for excellence.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="p-12 rounded-3xl border border-gray-100 hover:border-gold transition-colors cursor-pointer group">
          <div className="w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center mb-8 group-hover:bg-gold/10 transition-colors">
            <Users className="text-matte-black group-hover:text-gold" size={32} />
          </div>
          <h3 className="text-2xl mb-4">Private Seller</h3>
          <p className="text-gray-500 mb-8">List your vehicle directly to our exclusive network of buyers. Full control, zero commission.</p>
          <ul className="space-y-3 mb-12">
            {['Verified Listings', 'Direct Messaging', 'Secure Payments'].map(f => (
              <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                <div className="w-1.5 h-1.5 rounded-full bg-gold" /> {f}
              </li>
            ))}
          </ul>
          <button className="w-full py-4 bg-matte-black text-white rounded-xl font-bold hover:bg-gold transition-colors">
            Start Listing
          </button>
        </div>

        <div className="p-12 rounded-3xl bg-matte-black text-white cursor-pointer group relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 blur-3xl" />
          <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mb-8 group-hover:bg-gold/20 transition-colors">
            <Car className="text-gold" size={32} />
          </div>
          <h3 className="text-2xl mb-4">Certified Dealer</h3>
          <p className="text-gray-400 mb-8">Unlock the full power of Exotics.lk with our Dealer Command Center and AI Analytics.</p>
          <ul className="space-y-3 mb-12">
            {['Advanced Analytics', 'Inventory Management', 'AI Market Insights'].map(f => (
              <li key={f} className="flex items-center gap-2 text-sm text-gray-300">
                <div className="w-1.5 h-1.5 rounded-full bg-gold" /> {f}
              </li>
            ))}
          </ul>
          <button className="w-full py-4 bg-gold text-matte-black rounded-xl font-bold hover:bg-white transition-colors">
            Apply as Dealer
          </button>
        </div>
      </div>
    </div>
  </div>
);

export default function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  // Simple Router for Preview
  const renderPage = () => {
    if (currentPath.startsWith('/dealer')) return <DealerDashboard />;
    if (currentPath.startsWith('/collection')) return <CollectionPage onNavigate={navigate} />;
    if (currentPath.startsWith('/sell')) return <SellPage />;
    if (currentPath.startsWith('/car')) return <CarDetailPage onNavigate={navigate} />;
    return <HomePage onNavigate={navigate} />;
  };

  // Navigation Helper for Preview
  const navigate = (path: string) => {
    window.history.pushState({}, '', path);
    setCurrentPath(path);
  };

  return (
    <div className="font-sans selection:bg-gold selection:text-white">
      {/* Navigation for Preview Purposes */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] bg-matte-black/90 backdrop-blur-xl border border-white/10 px-6 py-3 rounded-full flex items-center gap-6 shadow-2xl">
        <button onClick={() => navigate('/')} className={cn("text-xs font-bold uppercase tracking-widest", currentPath === '/' ? "text-gold" : "text-gray-400")}>Home</button>
        <button onClick={() => navigate('/collection')} className={cn("text-xs font-bold uppercase tracking-widest", currentPath === '/collection' ? "text-gold" : "text-gray-400")}>Collection</button>
        <button onClick={() => navigate('/sell')} className={cn("text-xs font-bold uppercase tracking-widest", currentPath === '/sell' ? "text-gold" : "text-gray-400")}>Sell</button>
        <button onClick={() => navigate('/dealer')} className={cn("text-xs font-bold uppercase tracking-widest", currentPath === '/dealer' ? "text-gold" : "text-gray-400 underline decoration-gold underline-offset-4")}>Dealer Portal</button>
      </div>
      
      {renderPage()}
      <Footer />
    </div>
  );
}
