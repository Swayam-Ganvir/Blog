"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ShoppingCart, Menu, X, Star, ChevronDown } from 'lucide-react';

// --- MOCK DATA ---
const products = [
  { id: 1, name: 'Blueberries', category: 'Berries', price: 25, image: 'https://placehold.co/300x300/EBF5FF/3B82F6?text=Blueberries' },
  { id: 2, name: 'Apple', category: 'Tropical', price: 52, image: 'https://placehold.co/300x300/FEE2E2/EF4444?text=Apple' },
  { id: 3, name: 'Mango', category: 'Tropical', price: 254, image: 'https://placehold.co/300x300/FEF3C7/F59E0B?text=Mango' },
  { id: 4, name: 'Strawberries', category: 'Berries', price: 45, image: 'https://placehold.co/300x300/FCE7F3/EC4899?text=Strawberries' },
  { id: 5, name: 'Orange', category: 'Citrus', price: 30, image: 'https://placehold.co/300x300/FFF7ED/F97316?text=Orange' },
  { id: 6, name: 'Banana', category: 'Tropical', price: 15, image: 'https://placehold.co/300x300/FEFDE8/EAB308?text=Banana' },
  { id: 7, name: 'Grapes', category: 'Berries', price: 60, image: 'https://placehold.co/300x300/F5F3FF/8B5CF6?text=Grapes' },
  { id: 8, name: 'Lemon', category: 'Citrus', price: 20, image: 'https://placehold.co/300x300/F7FEE7/84CC16?text=Lemon' },
];

const categories = ['All Fruits', 'Citrus', 'Berries', 'Tropical'];

// --- Reusable Glassmorphism Card Component ---
const GlassCard = ({ children, className = '' }) => (
  <div className={`bg-black/10 backdrop-blur-xl rounded-2xl border border-white/10 shadow-lg ${className}`}>
    {children}
  </div>
);

// --- Header Component ---
const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navLinks = ['HOME', 'FRUITS', 'VEGETABLES', 'GRAINS', 'ABOUT'];

  const menuVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.1 } },
  };

  const linkVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.header 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div className="container mx-auto px-4 py-4">
        <GlassCard className="flex items-center justify-between p-4">
          <div className="flex items-center gap-4">
            <img src="https://placehold.co/40x40/A7F3D0/059669?text=FF" alt="Fresh Fruits Logo" className="rounded-full" />
            <h1 className="text-xl font-bold text-white hidden sm:block">Fresh Fruits</h1>
          </div>

          <div className="hidden lg:flex items-center justify-center flex-1">
            <div className="relative w-full max-w-md">
              <input 
                type="text" 
                placeholder="Search Products..." 
                className="w-full bg-white/20 text-white placeholder-gray-300 rounded-full py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-green-300"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300" size={20}/>
            </div>
          </div>
          
          <nav className="hidden lg:flex items-center gap-6 text-white font-medium">
            {navLinks.map(link => <a key={link} href="#" className="hover:text-green-300 transition-colors">{link}</a>)}
          </nav>

          <div className="flex items-center gap-4">
            <button className="text-white hover:text-green-300 transition-colors">
              <ShoppingCart size={24} />
            </button>
            <button className="text-white hover:text-green-300 transition-colors hidden lg:block">LOGOUT</button>
            <button className="lg:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <Menu size={28} />
            </button>
          </div>
        </GlassCard>
      </div>
      
      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden px-4"
          >
            <GlassCard className="p-4 mt-2">
              <motion.nav variants={menuVariants} initial="hidden" animate="visible" className="flex flex-col items-center gap-4 text-white">
                {navLinks.map(link => <motion.a variants={linkVariants} key={link} href="#" className="hover:text-green-300 transition-colors">{link}</motion.a>)}
                <motion.a variants={linkVariants} href="#" className="hover:text-green-300 transition-colors">LOGOUT</motion.a>
              </motion.nav>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};


// --- Product Card Component ---
const ProductCard = ({ product }) => (
  <motion.div
    variants={{
      hidden: { opacity: 0, y: 50 },
      visible: { opacity: 1, y: 0 }
    }}
    whileHover={{ y: -10, scale: 1.05 }}
    transition={{ duration: 0.3 }}
  >
    <GlassCard className="p-4 flex flex-col items-center text-center text-white overflow-hidden">
      <motion.img 
        src={product.image} 
        alt={product.name} 
        className="w-48 h-48 object-cover rounded-lg mb-4"
        initial={{ scale: 1.2 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      />
      <h3 className="text-xl font-bold">{product.name}</h3>
      <p className="text-green-300">{product.category}</p>
      <div className="my-4 flex items-center gap-2">
        <span className="text-2xl font-bold">₹{product.price}</span>
      </div>
      <motion.button 
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="bg-green-500 text-white font-bold py-2 px-6 rounded-full w-full transition-colors hover:bg-green-600"
      >
        Add to Cart
      </motion.button>
    </GlassCard>
  </motion.div>
);

// --- Main Page Component ---
export default function FreshFruitsPage() {
  const [activeCategory, setActiveCategory] = useState('All Fruits');

  const filteredProducts = products.filter(p => 
    activeCategory === 'All Fruits' || p.category === activeCategory
  );
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      }
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#0A1D1A] text-white font-sans overflow-x-hidden">
      {/* --- BACKGROUND GRADIENT --- */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
          <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-gradient-to-br from-emerald-500/30 to-lime-600/30 rounded-full filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-gradient-to-tl from-teal-500/30 to-green-600/30 rounded-full filter blur-3xl animate-pulse animation-delay-4000"></div>
      </div>
      
      <div className="relative z-10">
        <Header />

        <main className="container mx-auto px-4 pt-40 pb-20">
          {/* --- HERO SECTION --- */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-center mb-12"
          >
            <span className="bg-lime-500/20 text-lime-300 text-sm font-medium px-4 py-1 rounded-full">
              Naturally Sweet
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold my-4 tracking-tight">
              Fresh Fruits
            </h1>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Explore our delicious range of farm-fresh fruits packed with nutrients and flavor.
            </p>
          </motion.div>

          {/* --- FILTERS --- */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mb-8"
          >
            <GlassCard className="p-4 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 flex-wrap justify-center">
                {categories.map(cat => (
                  <button 
                    key={cat} 
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeCategory === cat ? 'bg-green-500 text-white' : 'bg-white/10 hover:bg-white/20'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm">Sort by:</span>
                <div className="relative">
                  <select className="bg-white/10 rounded-full appearance-none py-2 pl-4 pr-10 focus:outline-none focus:ring-2 focus:ring-green-300">
                    <option>Price: Low to High</option>
                    <option>Price: High to Low</option>
                    <option>Name: A-Z</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300" size={16}/>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* --- PRODUCT GRID --- */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
          >
            <AnimatePresence>
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </AnimatePresence>
          </motion.div>
        </main>
      </div>
    </div> 
  );
}

