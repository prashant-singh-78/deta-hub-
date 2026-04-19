'use client';

import React, { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import DatasetCard from '@/components/DatasetCard';
import { MOCK_DATASETS, FEATURED_CATEGORIES } from '@/lib/mockData';
import { Search, TrendingUp, Sparkles, ChevronRight, ArrowRight, Globe, Code, ShieldCheck, BrainCircuit, Activity, Sprout, Wallet, Image as ImageIcon, Landmark, Database, ExternalLink } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

export default function Home() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="hero-gradient" />
        <AnimatePresence mode="wait">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-7xl mx-auto text-center relative z-10"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold mb-6">
              <Sparkles className="w-3 h-3" />
              <span>Discover over 100,000+ open-source datasets</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold font-space mb-6 tracking-tight">
              The World&apos;s Datasets <br />
              <span className="gradient-text">In One Hub</span>
            </h1>
            
            <p className="max-w-2xl mx-auto text-muted-foreground text-lg mb-10 leading-relaxed font-sora">
              A centralized platform for researchers, data scientists, and ML engineers to search, discover, and share high-quality datasets from 15+ global platforms.
            </p>

            <div className="max-w-3xl mx-auto relative group">
              <div className="absolute inset-0 bg-primary/20 blur-2xl group-hover:bg-primary/30 transition-all rounded-full" />
              <form onSubmit={handleSearch} className="relative flex flex-col md:flex-row gap-2 p-2 glass rounded-2xl md:rounded-full border border-border/50 shadow-2xl focus-within:border-primary/50 transition-all">
                <div className="flex-1 relative flex items-center">
                  <Search className="absolute left-6 w-5 h-5 text-muted-foreground" />
                  <input 
                    type="text" 
                    placeholder="Search by keywords, tags, or platform (e.g., 'Kaggle NLP')" 
                    className="w-full bg-transparent py-4 pl-14 pr-6 focus:outline-none text-foreground font-medium"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <button type="submit" className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-xl md:rounded-full font-bold transition-all flex items-center justify-center gap-2 group/btn">
                  Find Datasets
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </form>
              
              <div className="mt-6 flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
                {['Kaggle', 'Hugging Face', 'Data.gov', 'UCI ML'].map(p => (
                  <span key={p} className="flex items-center gap-2 cursor-default"><div className="w-1.5 h-1.5 rounded-full bg-secondary" /> {p}</span>
                ))}
                <Link href="/search?q=all" className="flex items-center gap-2 hover:text-primary cursor-pointer transition-colors">+11 more</Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* FEATURED: New Arrivals Strip */}
      <section className="py-12 bg-primary/5 border-b border-border/50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-4">
            <div className="bg-primary p-3 rounded-2xl animate-pulse">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold font-space">New Arrivals</h3>
              <p className="text-sm text-muted-foreground">The latest datasets added to our global index.</p>
            </div>
          </div>
          <div className="flex-1 max-w-2xl overflow-hidden">
             <div className="flex gap-6 animate-scroll whitespace-nowrap">
                {MOCK_DATASETS.slice(-4).map((d) => (
                  <Link key={d.id} href={`/search?q=${d.title}`} className="glass-card px-6 py-3 rounded-full flex items-center gap-3 hover:border-primary/50 transition-all">
                    <div className="w-2 h-2 rounded-full bg-secondary" />
                    <span className="text-sm font-bold truncate max-w-[200px]">{d.title}</span>
                  </Link>
                ))}
             </div>
          </div>
          <Link href="/search?q=latest" className="bg-primary/20 text-primary hover:bg-primary/30 px-6 py-3 rounded-full text-sm font-bold transition-all">
            View All New
          </Link>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-24 px-6 bg-background relative border-b border-border/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-16">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-1 bg-primary rounded-full" />
                <span className="text-primary font-bold text-xs uppercase tracking-widest">Global Taxonomy</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold font-space mb-4">Explore by Category</h2>
              <p className="text-muted-foreground text-lg max-w-xl">High-quality datasets curated and verified by domain experts.</p>
            </div>
            <Link href="/search?q=all" className="hidden md:flex items-center gap-2 text-primary font-bold hover:underline transition-all">
              See all categories <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {FEATURED_CATEGORIES.map((cat, i) => (
              <Link key={i} href={`/categories/${encodeURIComponent(cat.name)}`}>
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-card group relative h-64 overflow-hidden rounded-[2.5rem] cursor-pointer"
                >
                  <img 
                    src={cat.imageUrl} 
                    alt={cat.name} 
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-40 group-hover:opacity-60"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                  
                  <div className="absolute inset-0 p-8 flex flex-col justify-end">
                    <div className="w-12 h-12 rounded-2xl bg-primary/20 backdrop-blur-md flex items-center justify-center mb-4 text-primary border border-primary/30 group-hover:bg-primary group-hover:text-white transition-all">
                      <span className="text-2xl">
                        {cat.name === 'AI/ML' && <BrainCircuit className="w-6 h-6" />}
                        {cat.name === 'Healthcare' && <Activity className="w-6 h-6" />}
                        {cat.name === 'Agriculture' && <Sprout className="w-6 h-6" />}
                        {cat.name === 'Finance' && <Wallet className="w-6 h-6" />}
                        {cat.name === 'Computer Vision' && <ImageIcon className="w-6 h-6" />}
                        {cat.name === 'Government Data' && <Landmark className="w-6 h-6" />}
                      </span>
                    </div>
                    <h4 className="text-2xl font-bold font-space mb-1">{cat.name}</h4>
                    <p className="text-muted-foreground font-medium">{cat.count} datasets</p>
                  </div>

                  <div className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0 backdrop-blur-sm">
                     <ArrowRight className="w-6 h-6 text-primary" />
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Discover Section (Trending) */}
      <section className="py-24 px-6 relative bg-primary/5 border-b border-border/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-accent/10 rounded-2xl">
                <TrendingUp className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h2 className="text-3xl font-bold font-space mb-1">Trending This Week</h2>
                <p className="text-muted-foreground">Latest and most active datasets discovered by community.</p>
              </div>
            </div>
            <Link href="/search?q=trending" className="flex items-center gap-2 text-primary font-bold hover:translate-x-1 transition-transform group">
                Explore Discoveries <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {MOCK_DATASETS.slice(0, 3).map((dataset, i) => (
              <DatasetCard key={dataset.id} {...dataset} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Kaggle Integration Section */}
      <section className="py-24 px-6 relative bg-background border-b border-border/50">
        <div className="max-w-7xl mx-auto">
          <div className="glass-card p-10 md:p-16 rounded-[3rem] bg-blue-500/5 border border-blue-500/10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[100px] -z-10" />
            
            <div className="flex flex-col lg:flex-row gap-12 items-center">
              <div className="flex-1 space-y-8">
                <div className="inline-flex items-center gap-3 px-4 py-2 bg-blue-500/10 rounded-full border border-blue-500/20 text-blue-500 font-bold text-sm">
                  <Database className="w-4 h-4" />
                  KAGGLE INTEGRATION
                </div>
                
                <h2 className="text-4xl md:text-5xl font-bold font-space leading-tight">
                  Search 50,000+ <br />
                  <span className="text-blue-500">Kaggle Datasets</span> Direct
                </h2>
                
                <p className="text-muted-foreground text-lg leading-relaxed max-w-xl">
                  We've indexed the best of Kaggle. From Titanic to Advanced LLM sets, find and reference them directly in your projects without leaving DataHub.
                </p>
                
                <div className="flex flex-wrap gap-4">
                  <a 
                    href="https://www.kaggle.com/datasets" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-bold transition-all flex items-center gap-2 group"
                  >
                    Browse Kaggle Collection
                    <ExternalLink className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
              
              <div className="flex-1 w-full grid grid-cols-1 md:grid-cols-2 gap-4">
                {MOCK_DATASETS.filter(d => d.source === 'Kaggle').slice(0, 2).map((d, i) => (
                  <motion.div 
                    key={d.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                    className="glass-card p-6 rounded-3xl border border-white/5 bg-white/5 hover:border-blue-500/30 transition-all group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-500 mb-4 group-hover:bg-blue-500 group-hover:text-white transition-all">
                      <Database className="w-5 h-5" />
                    </div>
                    <h4 className="font-bold mb-2 line-clamp-1">{d.title}</h4>
                    <p className="text-xs text-muted-foreground line-clamp-2 mb-4">{d.description}</p>
                    <Link href={`/datasets/${d.id}`} className="text-xs font-bold text-blue-500 hover:underline flex items-center gap-1">
                      View Reference <ArrowRight className="w-3 h-3" />
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why DataHub? */}
      <section className="py-24 px-6 bg-background relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-space mb-4">Why Researchers Choose DataHub?</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">The most comprehensive suite of data tools for the modern engineer</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="space-y-4">
              <div className="mx-auto w-16 h-16 rounded-3xl bg-primary/10 flex items-center justify-center text-primary mb-6">
                <Globe className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold font-space">15+ Platforms Integrated</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">Fetch metadata and search datasets from Kaggle, HF, openML, and government registries all in one place.</p>
            </div>
            
            <div className="space-y-4">
              <div className="mx-auto w-16 h-16 rounded-3xl bg-secondary/10 flex items-center justify-center text-secondary mb-6">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold font-space">Verified Sources</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">Our system validates dataset formats and source links to ensure you only download quality research material.</p>
            </div>
            
            <div className="space-y-4">
              <div className="mx-auto w-16 h-16 rounded-3xl bg-accent/10 flex items-center justify-center text-accent mb-6">
                <Code className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold font-space">API Access</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">Developer-first platform with robust API access to search and query dataset metadata programmatically.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
