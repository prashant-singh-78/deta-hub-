'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import DatasetCard from '@/components/DatasetCard';
import { motion } from 'framer-motion';
import { Layers, Info, Database, Filter, ArrowRight, ArrowLeft } from 'lucide-react';
import axios from 'axios';
import { DatasetCategory } from '@/types/dataset';
import { MOCK_DATASETS } from '@/lib/mockData';

const CategoryPage = () => {
  const params = useParams();
  const router = useRouter();
  const slug = decodeURIComponent(params.slug as string);
  const [datasets, setDatasets] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const categoryInfo: Record<string, string> = {
    'AI/ML': 'State-of-the-art datasets for training neural networks, large language models, and predictive algorithms.',
    'Healthcare': 'Medical imaging, clinical records, and genomic data used for health research.',
    'Agriculture': 'Satellite imagery, crop yield statistics, and soil analysis data for precision farming.',
    'Finance': 'Stock market histories, transaction records, and economic indicators for risk assessment.',
    'NLP': 'Curated text datasets for sentiment analysis and translational modeling.',
    'Computer Vision': 'Annotated image and video datasets for object detection and segmentation.',
    'IoT': 'Time-series data from sensors, smart devices, and industrial monitoring systems.',
    'Education': 'Learning analytics, student performance data, and curriculum-focused datasets.',
    'Government Data': 'Public records, infrastructure statistics, and social demographic data.',
    'Other': 'Miscellaneous and emerging datasets that don\'t fit into standard categories.'
  };

  useEffect(() => {
    const fetchCategoryDatasets = async () => {
      try {
        console.log('Fetching datasets for category:', slug);
        const res = await axios.get(`/api/datasets?category=${encodeURIComponent(slug)}`);
        
        const apiDatasets = res.data.data || [];
        
        // Always merge with mock data for better initial experience on local
        const normalizedSlug = slug.toLowerCase().replace(/[^a-z0-9]/g, '');
        const mockFiltered = MOCK_DATASETS.filter(d => {
          const normalizedCat = d.category.toLowerCase().replace(/[^a-z0-9]/g, '');
          
          return normalizedCat === normalizedSlug || 
                 d.category === slug ||
                 slug.toLowerCase().includes(normalizedCat) ||
                 normalizedCat.includes(slug.toLowerCase()) ||
                 (slug === 'AI/ML' && d.category === 'AI/ML') ||
                 (slug === 'CV' && d.category === 'Computer Vision') ||
                 (slug === 'NLP' && d.category === 'Natural Language Processing');
        });

        // Combine API results and mock results, removing duplicates by ID
        const combined = [...apiDatasets];
        mockFiltered.forEach((m: any) => {
          if (!combined.some((c: any) => (c.id || c._id) === (m.id || m._id))) {
            combined.push(m);
          }
        });

        setDatasets(combined);
      } catch (err) {
        console.error('Fetch error:', err);
        const normalizedSlug = slug.toLowerCase().replace(/[^a-z0-9]/g, '');
        const filtered = MOCK_DATASETS.filter(d => {
          const normalizedCat = d.category.toLowerCase().replace(/[^a-z0-9]/g, '');
          return normalizedCat === normalizedSlug || d.category === slug;
        });
        setDatasets(filtered);
      } finally {
        setLoading(false);
      }
    };
    fetchCategoryDatasets();
  }, [slug]);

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
          <span className="font-bold text-sm">Back to categories</span>
        </button>

        {/* Banner Section */}
        <div className="glass-card p-10 md:p-16 rounded-[3rem] mb-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[100px] -z-10" />
          
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center text-primary shrink-0">
                <Layers className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold font-space mb-4">{slug}</h1>
              <p className="text-muted-foreground text-lg max-w-3xl leading-relaxed">
                {categoryInfo[slug] || 'Comprehensive datasets categorized for your specific research and implementation needs.'}
              </p>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            <div className="space-y-8">
                <div className="glass-card p-6 rounded-3xl">
                    <h3 className="font-bold flex items-center gap-2 mb-4">
                        <Filter className="w-4 h-4 text-primary" />
                        Quick Filter
                    </h3>
                    <div className="space-y-2">
                        {['Latest', 'Most Liked', 'Largest'].map(f => (
                            <button key={f} className="w-full text-left text-sm px-4 py-2 hover:bg-white/5 rounded-xl transition-colors text-muted-foreground hover:text-foreground">
                                {f}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="glass-card p-6 rounded-3xl bg-secondary/5 border border-secondary/10">
                    <Info className="w-5 h-5 text-secondary mb-3" />
                    <p className="text-xs text-muted-foreground leading-relaxed">
                        Datasets in this category are verified by our community experts for quality and consistency.
                    </p>
                </div>
            </div>

            <div className="lg:col-span-3">
                <div className="flex justify-between items-center mb-8">
                    <h2 className="text-xl font-bold font-space">All {slug} Datasets</h2>
                    <span className="text-sm font-bold text-muted-foreground">{datasets.length} Datasets found</span>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 opacity-50">
                        {[1, 2, 3, 4].map(i => <div key={i} className="h-[250px] bg-muted/20 animate-pulse rounded-3xl" />)}
                    </div>
                ) : datasets.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {datasets.map((d) => (
                            <DatasetCard 
                                key={d._id || d.id}
                                id={d._id || d.id}
                                title={d.title}
                                description={d.description}
                                category={d.category}
                                likes={d.likes}
                                saves={d.saves}
                                views={d.views || 0}
                                tags={d.tags}
                                source={d.source}
                                imageUrl={d.imageUrl}
                                format={d.format}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 border-2 border-dashed border-border rounded-[2rem]">
                        <Database className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                        <h3 className="font-bold">No datasets in this category yet.</h3>
                        <p className="text-sm text-muted-foreground mt-2">Be the first to share one!</p>
                    </div>
                )}
            </div>
        </div>
      </div>

      <Footer />
    </main>
  );
};

export default CategoryPage;
