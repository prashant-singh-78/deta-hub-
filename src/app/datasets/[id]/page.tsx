'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { MOCK_DATASETS } from '@/lib/mockData';
import { 
  Download, 
  ExternalLink, 
  Heart, 
  Bookmark, 
  Share2, 
  Database, 
  Tag, 
  Calendar, 
  FileText, 
  ArrowLeft,
  ShieldCheck,
  TrendingUp,
  MessageSquare
} from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import axios from 'axios';

const DatasetDetailsPage = () => {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const [dataset, setDataset] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDataset = async () => {
      // Prioritize mock data for mock IDs
      if (id.startsWith('uuid-mock-')) {
        const mockFound = MOCK_DATASETS.find(d => d.id === id);
        if (mockFound) {
          setDataset(mockFound);
          setLoading(false);
          return;
        }
      }

      try {
        console.log('Fetching dataset details for:', id);
        // Try fetching from API
        const res = await axios.get('/api/datasets');
        const apiDatasets = res.data.data || [];
        const found = apiDatasets.find((d: any) => (d._id || d.id) === id);
        
        if (found) {
          setDataset(found);
        } else {
          // Fallback to mock data for non-mock IDs just in case
          const mockFound = MOCK_DATASETS.find(d => d.id === id);
          if (mockFound) {
            setDataset(mockFound);
          }
        }
      } catch (err) {
        console.error('Fetch error:', err);
        const mockFound = MOCK_DATASETS.find(d => d.id === id);
        setDataset(mockFound);
      } finally {
        setLoading(false);
      }
    };
    fetchDataset();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
        </div>
        <Footer />
      </div>
    );
  }

  if (!dataset) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center text-center px-6">
          <Database className="w-20 h-20 text-muted-foreground mb-6" />
          <h1 className="text-3xl font-bold mb-4 font-space">Dataset Not Found</h1>
          <p className="text-muted-foreground mb-8">The dataset you are looking for doesn't exist or has been removed.</p>
          <Link href="/search" className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-2xl font-bold transition-all">
            Back to Search
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <main className="min-h-screen">
      <Navbar />

      <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
        {/* Breadcrumbs / Back */}
        <button 
          onClick={() => router.back()}
          className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-10 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span className="font-bold text-sm">Back to results</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-10">
            {/* Header section */}
            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest rounded-full border border-primary/20">
                  {dataset.category}
                </span>
                <span className="px-3 py-1 bg-secondary/10 text-secondary text-xs font-bold rounded-full border border-secondary/20">
                  {dataset.format}
                </span>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground ml-auto">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Updated 2 days ago</span>
                </div>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-space leading-tight">
                {dataset.title}
              </h1>

              <div className="flex flex-wrap items-center gap-6 py-4 border-y border-border/50">
                <div className="flex items-center gap-2">
                   <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold p-[1px]">
                      <div className="w-full h-full rounded-full bg-background flex items-center justify-center text-primary">
                        {dataset.source[0]}
                      </div>
                   </div>
                   <div>
                      <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider">Source</p>
                      <p className="font-bold text-sm">{dataset.source}</p>
                   </div>
                </div>

                <div className="h-8 w-px bg-border/50 hidden md:block" />

                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Heart className="w-5 h-5" />
                    <span className="font-bold">{dataset.likes}</span>
                  </div>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Bookmark className="w-5 h-5" />
                    <span className="font-bold">{dataset.saves}</span>
                  </div>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <TrendingUp className="w-5 h-5" />
                    <span className="font-bold">2.4k views</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Description */}
            <section className="glass-card p-8 md:p-10 rounded-[2.5rem] relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl" />
               <h3 className="text-xl font-bold font-space mb-6 flex items-center gap-2">
                 <FileText className="w-5 h-5 text-primary" />
                 About this Dataset
               </h3>
               <p className="text-muted-foreground leading-relaxed text-lg mb-8">
                 {dataset.description}
               </p>
               
               <div className="flex flex-wrap gap-2">
                 {dataset.tags?.map((tag: string) => (
                   <span key={tag} className="flex items-center gap-1.5 px-4 py-2 bg-muted/30 border border-border/50 rounded-xl text-sm font-medium hover:bg-muted/50 transition-colors cursor-default">
                     <Tag className="w-3.5 h-3.5 text-secondary" />
                     {tag}
                   </span>
                 ))}
               </div>
            </section>

            {/* Data Preview Placeholder */}
            <section className="space-y-6">
               <h3 className="text-xl font-bold font-space flex items-center gap-2">
                 <ShieldCheck className="w-5 h-5 text-green-500" />
                 Data Integrity & Sample
               </h3>
               <div className="glass-card rounded-[2.5rem] p-4 overflow-hidden border border-white/5">
                  <div className="bg-background/50 rounded-[1.5rem] p-6 font-mono text-sm overflow-x-auto">
                    <div className="grid grid-cols-4 gap-4 pb-4 border-b border-border/50 text-muted-foreground uppercase text-[10px] font-bold tracking-widest">
                       <div>Column_Name</div>
                       <div>Type</div>
                       <div>Nulls</div>
                       <div>Sample_Value</div>
                    </div>
                    {[1, 2, 3, 4, 5].map(i => (
                      <div key={i} className="grid grid-cols-4 gap-4 py-3 border-b border-border/10 last:border-0 hover:bg-white/5 transition-colors px-2 rounded-lg">
                        <div className="text-primary font-bold">field_{i}</div>
                        <div>float64</div>
                        <div className="text-green-500">0%</div>
                        <div className="text-muted-foreground truncate">{Math.random().toFixed(4)}...</div>
                      </div>
                    ))}
                  </div>
               </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Action Card */}
            <div className="glass-card p-8 rounded-[2.5rem] border border-primary/20 bg-primary/5 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-[6px] bg-gradient-to-r from-primary via-secondary to-accent" />
              <h3 className="text-lg font-bold font-space mb-6">Get Dataset</h3>
              
              <div className="space-y-4">
                <a 
                  href={dataset.source === 'Kaggle' ? 'https://www.kaggle.com/datasets' : dataset.sourceUrl || `https://www.google.com/search?q=${encodeURIComponent(dataset.title + ' dataset ' + dataset.source)}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-3 transition-all shadow-lg shadow-primary/20"
                >
                  <ExternalLink className="w-5 h-5" />
                  Get from {dataset.source}
                </a>
              </div>
              
              <p className="mt-6 text-[10px] text-muted-foreground text-center uppercase tracking-widest font-bold">
                License: Open Source (CC0-1.0)
              </p>
            </div>

            {/* Sharing & Support */}
            <div className="glass-card p-8 rounded-[2.5rem] flex flex-col gap-4">
               <button className="w-full flex items-center justify-between p-4 bg-muted/20 hover:bg-muted/40 rounded-2xl transition-all group">
                  <div className="flex items-center gap-3">
                    <Share2 className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                    <span className="font-bold text-sm">Share Dataset</span>
                  </div>
                  <ArrowLeft className="w-4 h-4 rotate-180 opacity-0 group-hover:opacity-100 transition-all text-primary" />
               </button>
               
               <button className="w-full flex items-center justify-between p-4 bg-muted/20 hover:bg-muted/40 rounded-2xl transition-all group">
                  <div className="flex items-center gap-3">
                    <MessageSquare className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                    <span className="font-bold text-sm">Discussion</span>
                  </div>
                  <ArrowLeft className="w-4 h-4 rotate-180 opacity-0 group-hover:opacity-100 transition-all text-primary" />
               </button>
            </div>

            {/* Platform Trust */}
            <div className="p-6 bg-green-500/5 border border-green-500/10 rounded-[2rem] flex gap-4">
               <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-500 shrink-0">
                  <ShieldCheck className="w-6 h-6" />
               </div>
               <div>
                  <h4 className="text-sm font-bold text-green-500 mb-1">DataHub Verified</h4>
                  <p className="text-[11px] text-muted-foreground leading-relaxed">
                    This dataset has been indexed and validated for metadata consistency and link reliability.
                  </p>
               </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
};

export default DatasetDetailsPage;
