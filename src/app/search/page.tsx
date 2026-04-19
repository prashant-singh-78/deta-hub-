'use client';

import React, { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import DatasetCard from '@/components/DatasetCard';
import { Search, Globe, ExternalLink, Filter, Database, Loader2, Sparkles, MessageSquare, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import axios from 'axios';

const SearchPage = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const query = searchParams.get('q') || '';
  const [results, setResults] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const externalPlatforms = [
    { name: 'Kaggle', url: `https://www.kaggle.com/search?q=${query}`, icon: <Database className="w-5 h-5 text-[#20BEFF]" /> },
    { name: 'Hugging Face', url: `https://huggingface.co/datasets?search=${query}`, icon: <Sparkles className="w-5 h-5 text-[#FFD21E]" /> },
    { name: 'Google Dataset Search', url: `https://datasetsearch.research.google.com/search?query=${query}`, icon: <Globe className="w-5 h-5 text-[#4285F4]" /> },
    { name: 'Papers with Code', url: `https://paperswithcode.com/datasets?q=${query}`, icon: <ExternalLink className="w-5 h-5 text-[#FF3366]" /> },
    { name: 'Data.gov', url: `https://catalog.data.gov/dataset?q=${query}`, icon: <Globe className="w-5 h-5 text-[#005288]" /> },
    { name: 'UCI ML Repository', url: `https://archive.ics.uci.edu/datasets?search=${query}`, icon: <Database className="w-5 h-5 text-accent" /> },
  ];

  useEffect(() => {
    if (query) {
      fetchLocalResults();
    }
  }, [query]);

  const fetchLocalResults = async () => {
    setIsLoading(true);
    try {
      const response = await axios.get(`/api/datasets?search=${query}`);
      setResults(response.data.data);
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setIsLoading(false);
    }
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
          <span className="font-bold text-sm">Back to home</span>
        </button>

        {/* Search Status */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold font-space mb-2 flex items-center gap-4">
            <Search className="w-8 h-8 text-primary" />
            Results for "{query}"
          </h1>
          <p className="text-muted-foreground">
            We found {results.length} results in our internal database and categorized links to global repositories.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Main Results */}
          <div className="lg:col-span-3">
            <h2 className="text-xl font-bold font-space mb-6 flex items-center gap-3">
              <Database className="w-5 h-5 text-primary" />
              DataHub Internal Results
            </h2>

            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-20 grayscale opacity-50">
                <Loader2 className="w-10 h-10 animate-spin mb-4" />
                <p className="font-bold">Searching repository...</p>
              </div>
            ) : results.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {results.map((d) => (
                  <DatasetCard 
                    key={d._id}
                    id={d._id}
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
              <div className="glass-card p-12 rounded-[2rem] text-center border-dashed border-2 border-border/50">
                <Search className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-lg font-bold mb-2">No local results found</h3>
                <p className="text-muted-foreground text-sm">
                  Try adjusting your keywords or explore our global platform links on the right.
                </p>
              </div>
            )}
          </div>

          {/* External Platforms Sidebar */}
          <div className="space-y-6">
            <h2 className="text-xl font-bold font-space mb-6 flex items-center gap-3">
              <Globe className="w-5 h-5 text-secondary" />
              Search Elsewhere
            </h2>
            
            <div className="space-y-3">
              {externalPlatforms.map((platform) => (
                <a 
                  key={platform.name}
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card p-4 rounded-2xl flex items-center justify-between hover:border-primary/50 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 group-hover:bg-primary/10 transition-colors">
                      {platform.icon}
                    </div>
                    <span className="font-bold text-sm">{platform.name}</span>
                  </div>
                  <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </a>
              ))}
            </div>

            <div className="glass-card p-6 rounded-2xl bg-primary/5 border border-primary/10 mt-8">
              <div className="flex items-center gap-2 mb-3 text-primary">
                <Sparkles className="w-5 h-5" />
                <span className="font-bold text-sm">Smart Suggestion</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Researchers often find better results on <strong>Kaggle</strong> for CSV data and <strong>Hugging Face</strong> for large language models.
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
};

export default SearchPage;
