'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, Menu, X, Plus, Database, Users, LayoutDashboard, Globe, LogIn, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';

const Navbar = () => {
  const router = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [navSearch, setNavSearch] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (navSearch.trim()) {
      router.push(`/search?q=${encodeURIComponent(navSearch)}`);
      setNavSearch('');
    }
  };

  const navLinks = [
    { name: 'Discover', href: '/', icon: <Globe className="w-4 h-4" /> },
    { name: 'Community', href: '/community', icon: <Users className="w-4 h-4" /> },
    { name: 'Trending', href: '/search?q=trending', icon: <TrendingUp className="w-4 h-4 text-accent" /> },
  ];

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6',
        isScrolled ? 'bg-background/80 backdrop-blur-md border-b border-border py-4' : 'bg-transparent py-6'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-primary p-2 rounded-xl transition-transform group-hover:scale-110 shadow-[0_0_20px_rgba(99,102,241,0.5)]">
            <Database className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-bold font-space gradient-text tracking-tight">
            DataHub
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-muted-foreground hover:text-foreground flex items-center gap-2 transition-colors font-bold text-sm"
            >
              {link.icon}
              {link.name}
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="hidden lg:flex items-center gap-4">
          <form onSubmit={handleNavSearch} className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Quick search..."
              className="bg-muted/50 border border-border/50 rounded-full py-2 pl-10 pr-4 text-sm w-40 focus:w-64 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-foreground"
              value={navSearch}
              onChange={(e) => setNavSearch(e.target.value)}
            />
          </form>
          <Link
            href="/upload"
            className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-5 py-2.5 rounded-full text-sm font-bold transition-all shadow-lg hover:shadow-primary/20 hover:-translate-y-0.5 active:scale-95"
          >
            <Plus className="w-4 h-4" />
            Upload
          </Link>

          <Link
            href="/dashboard"
            className="p-2.5 rounded-full border border-border bg-card/50 hover:bg-card transition-all"
          >
            <LayoutDashboard className="w-5 h-5" />
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden p-2 text-foreground"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-background/95 backdrop-blur-xl border-b border-border p-6 lg:hidden"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="flex items-center gap-3 text-lg font-bold p-2 hover:bg-muted rounded-lg"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.icon}
                  {link.name}
                </Link>
              ))}
              <hr className="border-border my-2" />
              <div className="flex flex-col gap-3">
                <Link
                  href="/upload"
                  className="flex items-center justify-center gap-2 bg-primary text-white py-3 rounded-xl font-bold"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <Plus className="w-5 h-5" />
                  Upload Dataset
                </Link>

              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
