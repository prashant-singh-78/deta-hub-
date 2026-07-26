'use client';

import React, { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, X, Check, ArrowRight, ArrowLeft, Link as LinkIcon, Info, Layers } from 'lucide-react';
import { DatasetCategory, DatasetSource } from '@/types/dataset';
import { cn } from '@/lib/utils';
import axios from 'axios';
import { useRouter } from 'next/navigation';

const UploadPage = () => {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [isUploading, setIsUploading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: DatasetCategory.OTHER,
    tags: [] as string[],
    source: DatasetSource.USER,
    sourceUrl: '',
    format: 'CSV',
  });
  const [file, setFile] = useState<File | null>(null);
  const [tagInput, setTagInput] = useState('');

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const handleAddTag = () => {
    if (tagInput && !formData.tags.includes(tagInput)) {
      setFormData({ ...formData, tags: [...formData.tags, tagInput] });
      setTagInput('');
    }
  };

  const removeTag = (tag: string) => {
    setFormData({ ...formData, tags: formData.tags.filter(t => t !== tag) });
  };

  const handleSubmit = async () => {
    setIsUploading(true);
    try {
      const data = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        if (key === 'tags') {
          data.append(key, JSON.stringify(value));
        } else if (typeof value === 'string') {
          data.append(key, value);
        }
      });
      if (file) data.append('file', file);

      await axios.post('/api/datasets', data);
      setStep(4); // Success step
    } catch (error) {
      console.error('Upload Error:', error);
      alert('Failed to upload dataset. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <main className="min-h-screen">
      <Navbar />
      
      <div className="pt-32 pb-20 px-6">
        <div className="max-w-3xl mx-auto">
          {/* Progress Header */}
          <div className="flex items-center justify-between mb-12">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center flex-1 last:flex-none">
                <div 
                  className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all",
                    step >= s ? "bg-primary text-white shadow-lg shadow-primary/20" : "bg-muted text-muted-foreground"
                  )}
                >
                  {step > s ? <Check className="w-5 h-5" /> : s}
                </div>
                {s < 3 && (
                  <div className={cn("h-1 flex-1 mx-4 rounded-full", step > s ? "bg-primary" : "bg-muted")} />
                )}
              </div>
            ))}
          </div>

          <div className="glass-card p-8 md:p-12 rounded-3xl relative overflow-hidden">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <Info className="w-6 h-6 text-primary" />
                    <h2 className="text-2xl font-bold font-jakarta">Basic Information</h2>
                  </div>
                  <p className="text-muted-foreground text-sm mb-8">Start by giving your dataset a clear title and description.</p>
                  
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold ml-1">Dataset Title</label>
                      <input 
                        type="text"
                        placeholder="e.g., Global Weather Patterns - 2024"
                        className="w-full bg-muted/30 border border-border focus:border-primary/50 focus:outline-none rounded-xl p-4 transition-all"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-sm font-semibold ml-1">Description</label>
                      <textarea 
                        rows={4}
                        placeholder="Explain what this dataset contains, how it was collected, and how users can use it..."
                        className="w-full bg-muted/30 border border-border focus:border-primary/50 focus:outline-none rounded-xl p-4 transition-all resize-none"
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="pt-6">
                    <button 
                      onClick={nextStep}
                      disabled={!formData.title || !formData.description}
                      className="w-full bg-primary hover:bg-primary/90 disabled:opacity-50 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all"
                    >
                      Continue
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <Layers className="w-6 h-6 text-primary" />
                    <h2 className="text-2xl font-bold font-jakarta">Categorization</h2>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold ml-1">Category</label>
                      <select 
                        className="w-full bg-muted/30 border border-border focus:border-primary/50 focus:outline-none rounded-xl p-4 transition-all appearance-none cursor-pointer"
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value as DatasetCategory })}
                      >
                        {Object.values(DatasetCategory).map(cat => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-semibold ml-1">File Format</label>
                      <input 
                        type="text"
                        placeholder="e.g., CSV, JSON, ZIP"
                        className="w-full bg-muted/30 border border-border focus:border-primary/50 focus:outline-none rounded-xl p-4 transition-all"
                        value={formData.format}
                        onChange={(e) => setFormData({ ...formData, format: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold ml-1">Tags (Press Enter)</label>
                    <div className="flex flex-wrap gap-2 p-3 bg-muted/30 border border-border rounded-xl min-h-[56px]">
                      {formData.tags.map(tag => (
                        <span key={tag} className="flex items-center gap-1.5 bg-primary/20 text-primary text-xs font-bold py-1.5 px-3 rounded-lg border border-primary/20">
                          {tag}
                          <X className="w-3 h-3 cursor-pointer hover:text-accent" onClick={() => removeTag(tag)} />
                        </span>
                      ))}
                      <input 
                        type="text"
                        placeholder="Add tags..."
                        className="bg-transparent focus:outline-none text-sm flex-1 ml-2"
                        value={tagInput}
                        onChange={(e) => setTagInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
                      />
                    </div>
                  </div>

                  <div className="flex gap-4 pt-6">
                    <button onClick={prevStep} className="flex-1 bg-muted hover:bg-muted/80 text-foreground font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all">
                      <ArrowLeft className="w-4 h-4" />
                      Back
                    </button>
                    <button onClick={nextStep} className="flex-[2] bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all">
                      Final Step
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <Upload className="w-6 h-6 text-primary" />
                    <h2 className="text-2xl font-bold font-jakarta">Data & Source</h2>
                  </div>

                  <div className="space-y-4">
                    <label className="text-sm font-semibold ml-1">Upload File (Optional)</label>
                    <div className="border-2 border-dashed border-border rounded-2xl p-12 text-center hover:border-primary/50 transition-all group cursor-pointer relative">
                      <input 
                        type="file" 
                        className="absolute inset-0 opacity-0 cursor-pointer" 
                        onChange={(e) => setFile(e.target.files?.[0] || null)}
                      />
                      <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                        <Upload className="w-8 h-8 text-primary" />
                      </div>
                      <p className="font-bold mb-1">{file ? file.name : "Drop file here or click to browse"}</p>
                      <p className="text-xs text-muted-foreground">Max size: 50MB (CSV, JSON, ZIP, etc.)</p>
                    </div>

                    <div className="relative py-4 flex items-center">
                      <div className="flex-grow border-t border-border"></div>
                      <span className="flex-shrink mx-4 text-xs font-bold text-muted-foreground uppercase">OR PROVIDE LINK</span>
                      <div className="flex-grow border-t border-border"></div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-semibold ml-1">External Source Link</label>
                        <div className="relative">
                            <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <input 
                                type="url"
                                placeholder="https://kaggle.com/datasets/..."
                                className="w-full bg-muted/30 border border-border focus:border-primary/50 focus:outline-none rounded-xl py-4 pl-12 pr-4 transition-all"
                                value={formData.sourceUrl}
                                onChange={(e) => setFormData({ ...formData, sourceUrl: e.target.value })}
                            />
                        </div>
                    </div>
                  </div>

                  <div className="flex gap-4 pt-6">
                    <button onClick={prevStep} className="flex-1 bg-muted hover:bg-muted/80 text-foreground font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all">
                      <ArrowLeft className="w-4 h-4" />
                      Back
                    </button>
                    <button 
                      onClick={handleSubmit} 
                      disabled={isUploading}
                      className="flex-[2] bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all"
                    >
                      {isUploading ? "Uploading..." : "Complete Upload"}
                      <Check className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-24 h-24 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce">
                    <Check className="w-12 h-12" />
                  </div>
                  <h2 className="text-3xl font-bold font-jakarta mb-4">Upload Successful!</h2>
                  <p className="text-muted-foreground mb-12 max-w-sm mx-auto">
                    Your dataset is now live and searchable by the global DataHub community.
                  </p>
                  <div className="flex gap-4">
                    <button 
                      onClick={() => router.push('/')}
                      className="flex-1 bg-muted hover:bg-muted/80 text-foreground font-bold py-4 rounded-xl transition-all"
                    >
                      Go Home
                    </button>
                    <button 
                      onClick={() => router.push('/dashboard')}
                      className="flex-1 bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl transition-all"
                    >
                      View Dashboard
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
};

export default UploadPage;
