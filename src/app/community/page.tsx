'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Plus, Hash, MessageSquare, Database, ArrowRight, Search, X, Globe, Lock, ArrowLeft, Heart } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import axios from 'axios';
import { cn } from '@/lib/utils';

const CommunityPage = () => {
  const router = useRouter();
  const [communities, setCommunities] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newCommunity, setNewCommunity] = useState({
    name: '',
    description: '',
    category: 'AI/ML'
  });

  const categories = ['AI/ML', 'Healthcare', 'Finance', 'Agriculture', 'NLP', 'Computer Vision', 'Earth Science'];

  useEffect(() => {
    fetchCommunities();
  }, []);

  const fetchCommunities = async () => {
    try {
      // Mocking for now, will connect to API later
      setCommunities([
        { id: '1', name: 'AI Research Hub', description: 'Exploring the latest in Neural Networks, LLMs, and Generative AI.', members: 1240, category: 'AI/ML' },
        { id: '2', name: 'Green Data', description: 'Datasets for climate change, renewable energy, and sustainable farming.', members: 856, category: 'Agriculture' },
        { id: '3', name: 'Quant Finance', description: 'Collaborative space for financial modelling, stock data, and crypto analysis.', members: 2100, category: 'Finance' },
        { id: '4', name: 'NLP Enthusiasts', description: 'A community dedicated to Natural Language Processing, tokenization, and multi-lingual models.', members: 1540, category: 'NLP' },
        { id: '5', name: 'Visionaries', description: 'Focusing on Computer Vision, object detection, and image segmentation datasets.', members: 920, category: 'Computer Vision' },
        { id: '6', name: 'Earth Data Lab', description: 'Geospatial datasets, satellite imagery, and environmental mapping.', members: 670, category: 'Earth Science' },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreate = async () => {
    // API logic here
    alert("Success! Your community has been submitted for review. Since this is a demo, it will appear after manual approval.");
    setIsModalOpen(false);
  };

  return (
    <main className="min-h-screen">
      <Navbar />

      <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
        {/* Back Button */}
        <button 
          onClick={() => router.back()}
          className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-10 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span className="font-bold text-sm">Back to previous page</span>
        </button>

        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-16">
          <div>
            <h1 className="text-5xl font-bold font-space mb-4 tracking-tight">Communities</h1>
            <p className="text-muted-foreground text-lg max-w-xl">
              Join groups of data enthusiasts to share, collaborate, and discover specialized datasets.
            </p>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="group bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-3 transition-all shadow-xl shadow-primary/20 hover:scale-[1.02]"
          >
            <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform" />
            Create Community
          </button>
        </div>

        {/* Community Creation CTA Section */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-16 p-8 md:p-12 glass shadow-2xl shadow-primary/5 rounded-[3rem] border border-white/5 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[100px] -z-10" />
          <div className="flex flex-col md:flex-row items-center gap-10">
            <div className="w-24 h-24 rounded-3xl bg-primary flex items-center justify-center text-white shrink-0 shadow-xl shadow-primary/20">
              <Plus className="w-12 h-12" />
            </div>
            <div className="flex-1">
              <h2 className="text-3xl font-bold font-space mb-2">Build Your Own Community</h2>
              <p className="text-muted-foreground text-lg mb-6">Can't find a group for your specific niche? Start your own group and invite researchers to collaborate on unique datasets.</p>
              <div className="flex flex-wrap gap-4">
                 <button 
                  onClick={() => setIsModalOpen(true)}
                  className="bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-2xl font-bold transition-all flex items-center gap-2"
                >
                  <Plus className="w-5 h-5" />
                  Start a Community
                </button>
                <div className="flex items-center gap-2 text-sm text-muted-foreground font-medium px-4">
                   <div className="flex -space-x-2">
                      {[1,2,3].map(i => <div key={i} className="w-6 h-6 rounded-full border border-background bg-muted" />)}
                   </div>
                   <span>Join 500+ other creators</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Discovery Filter */}
        <div className="flex flex-wrap gap-3 mb-10">
          <button className="px-6 py-2.5 rounded-xl bg-primary text-white font-bold text-sm">All Communities</button>
          {categories.map(cat => (
            <button key={cat} className="px-6 py-2.5 rounded-xl bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground font-bold text-sm transition-all border border-border/50">
              {cat}
            </button>
          ))}
        </div>

        {/* Community Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {communities.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-6 rounded-[2rem] flex flex-col group cursor-pointer"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                  <Users className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-xl font-bold font-space">{item.name}</h3>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground font-bold uppercase tracking-wider">
                    <Hash className="w-3 h-3 text-primary" />
                    {item.category}
                  </div>
                </div>
              </div>

              <p className="text-muted-foreground text-sm mb-8 line-clamp-2 flex-grow">
                {item.description}
              </p>

              <div className="mt-auto pt-6 border-t border-border/50 flex items-center justify-between">
                <div className="flex items-center gap-4 text-sm text-muted-foreground font-bold">
                  <span className="flex items-center gap-1.5"><Users className="w-4 h-4" /> {item.members}</span>
                  <span className="flex items-center gap-1.5"><Database className="w-4 h-4" /> 12 Datasets</span>
                </div>
                <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                  <ArrowRight className="w-5 h-5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Create Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-xl glass-card p-8 md:p-10 rounded-[2.5rem] border border-white/10"
            >
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute right-6 top-6 p-2 hover:bg-muted rounded-xl transition-all"
              >
                <X className="w-5 h-5" />
              </button>

              <h2 className="text-3xl font-bold font-space mb-2">Create Community</h2>
              <p className="text-muted-foreground mb-8">Start a new space for collaboration.</p>

              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold ml-1">Community Name</label>
                  <input 
                    type="text" 
                    placeholder="e.g., Deep Learning Explorers"
                    className="w-full bg-muted/30 border border-border focus:border-primary/50 focus:outline-none rounded-2xl p-4 transition-all"
                    value={newCommunity.name}
                    onChange={(e) => setNewCommunity({ ...newCommunity, name: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold ml-1">Category</label>
                  <select 
                    className="w-full bg-muted/30 border border-border focus:border-primary/50 focus:outline-none rounded-2xl p-4 cursor-pointer"
                    value={newCommunity.category}
                    onChange={(e) => setNewCommunity({ ...newCommunity, category: e.target.value })}
                  >
                    {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold ml-1">Description</label>
                  <textarea 
                    rows={3}
                    placeholder="What is this community about?"
                    className="w-full bg-muted/30 border border-border focus:border-primary/50 focus:outline-none rounded-2xl p-4 transition-all resize-none"
                    value={newCommunity.description}
                    onChange={(e) => setNewCommunity({ ...newCommunity, description: e.target.value })}
                  />
                </div>

                <button 
                  onClick={handleCreate}
                  className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-2xl transition-all shadow-xl shadow-primary/20 mt-4"
                >
                  Confirm & Create
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Footer />
    </main>
  );
};

export default CommunityPage;
