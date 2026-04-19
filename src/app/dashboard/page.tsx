'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { motion } from 'framer-motion';
import { Database, Heart, Bookmark, Eye, Clock, Plus, Settings, Filter, ArrowLeft } from 'lucide-react';
import { cn } from '@/lib/utils';
import axios from 'axios';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface IDataset {
  _id: string;
  title: string;
  description: string;
  category: string;
  format: string;
  likes: number;
  saves: number;
  createdAt: string;
  sourceUrl?: string;
}

const DashboardPage = () => {
  const router = useRouter();
  const [datasets, setDatasets] = useState<IDataset[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [stats, setStats] = useState({
    uploads: 0,
    likes: 0,
    saves: 0,
    views: 0
  });

  useEffect(() => {
    const fetchUserDatasets = async () => {
      try {
        const response = await axios.get('/api/datasets');
        const data = response.data.data as IDataset[];
        setDatasets(data);
        
        // Calculate mock stats
        const totalLikes = data.reduce((acc: number, d: IDataset) => acc + (d.likes || 0), 0);
        const totalSaves = data.reduce((acc: number, d: IDataset) => acc + (d.saves || 0), 0);
        setStats({
          uploads: data.length,
          likes: totalLikes,
          saves: totalSaves,
          views: totalLikes * 5 // Mock views
        });
      } catch (error) {
        console.error('Fetch Error:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUserDatasets();
  }, []);

  return (
    <main className="min-h-screen">
      <Navbar />

      <div className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Back Button */}
          <button 
            onClick={() => router.back()}
            className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-10 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span className="font-bold text-sm">Back to home</span>
          </button>

          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
            <div>
              <h1 className="text-4xl font-bold font-jakarta mb-2">My Dashboard</h1>
              <p className="text-muted-foreground">Manage your datasets and track community engagement.</p>
            </div>
            <Link 
              href="/upload"
              className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all shadow-xl shadow-primary/20"
            >
              <Plus className="w-5 h-5" />
              Upload New Dataset
            </Link>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              { label: 'Total Uploads', value: stats.uploads, icon: <Database className="w-5 h-5" />, color: 'bg-primary/10 text-primary' },
              { label: 'Total Likes', value: stats.likes, icon: <Heart className="w-5 h-5" />, color: 'bg-accent/10 text-accent' },
              { label: 'Saved Items', value: stats.saves, icon: <Bookmark className="w-5 h-5" />, color: 'bg-secondary/10 text-secondary' },
              { label: 'Total Views', value: stats.views, icon: <Eye className="w-5 h-5" />, color: 'bg-green-500/10 text-green-500' },
            ].map((stat, i) => (
              <motion.div 
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-6 rounded-3xl"
              >
                <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center mb-4 font-bold", stat.color)}>
                  {stat.icon}
                </div>
                <h3 className="text-muted-foreground text-sm font-medium mb-1">{stat.label}</h3>
                <p className="text-3xl font-bold">{stat.value}</p>
              </motion.div>
            ))}
          </div>

          {/* Table / List */}
          <div className="glass-card rounded-3xl overflow-hidden border border-border/50">
            <div className="p-6 border-b border-border/50 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <h2 className="text-xl font-bold">Your Datasets</h2>
              <div className="flex gap-3">
                <button className="p-2.5 rounded-xl border border-border hover:bg-muted transition-all">
                  <Filter className="w-5 h-5 text-muted-foreground" />
                </button>
                <button className="p-2.5 rounded-xl border border-border hover:bg-muted transition-all">
                  <Settings className="w-5 h-5 text-muted-foreground" />
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-muted/50 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                        <tr>
                            <th className="px-6 py-4">Dataset Name</th>
                            <th className="px-6 py-4">Category</th>
                            <th className="px-6 py-4">Format</th>
                            <th className="px-6 py-4">Created At</th>
                            <th className="px-6 py-4">Likes</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border/30">
                        {isLoading ? (
                            <tr>
                                <td colSpan={6} className="px-6 py-12 text-center text-muted-foreground animate-pulse">
                                    Loading your datasets...
                                </td>
                            </tr>
                        ) : datasets.length === 0 ? (
                            <tr>
                                <td colSpan={6} className="px-6 py-12 text-center text-muted-foreground">
                                    No datasets found. <Link href="/upload" className="text-primary hover:underline">Upload your first one!</Link>
                                </td>
                            </tr>
                        ) : (
                            datasets.map((d) => (
                                <tr key={d._id} className="hover:bg-muted/20 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col">
                                            {d.sourceUrl ? (
                                                <a 
                                                    href={d.sourceUrl} 
                                                    target="_blank" 
                                                    rel="noopener noreferrer"
                                                    className="font-bold text-sm text-primary hover:underline transition-all"
                                                >
                                                    {d.title}
                                                </a>
                                            ) : (
                                                <span className="font-bold text-sm">{d.title}</span>
                                            )}
                                            <span className="text-xs text-muted-foreground line-clamp-1 max-w-xs">{d.description}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="text-xs font-semibold px-2 py-1 bg-primary/10 text-primary rounded-full border border-primary/20">{d.category}</span>
                                    </td>
                                    <td className="px-6 py-4 font-medium text-xs text-muted-foreground">{d.format}</td>
                                    <td className="px-6 py-4 text-xs text-muted-foreground">
                                        <div className="flex items-center gap-2">
                                            <Clock className="w-3.5 h-3.5" />
                                            {d.createdAt ? new Date(d.createdAt).toLocaleDateString() : 'N/A'}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-sm font-bold">{d.likes}</td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex justify-end gap-2">
                                            <button className="p-2 hover:bg-muted rounded-lg transition-all text-primary"><Eye className="w-4 h-4" /></button>
                                            <button className="p-2 hover:bg-muted rounded-lg transition-all text-muted-foreground"><Settings className="w-4 h-4" /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
};

export default DashboardPage;
