'use client';

import React from 'react';
import Link from 'next/link';
import {
  Download,
  ExternalLink,
  Heart,
  Bookmark,
  Eye,
  Tag,
  Database,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { DatasetCategory, DatasetSource } from '@/types/dataset';

interface DatasetCardProps {
  id: string;
  title: string;
  description: string;
  category: DatasetCategory;
  tags: string[];
  format: string;
  source: DatasetSource;
  likes: number;
  saves: number;
  views?: number;
  imageUrl?: string;
  index?: number;
}

const DatasetCard: React.FC<DatasetCardProps> = ({
  id,
  title,
  description,
  category,
  tags,
  format,
  source,
  likes,
  saves,
  views = 0,
  imageUrl,
  index = 0,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass-card group flex flex-col h-full overflow-hidden rounded-2xl border border-white/5"
    >
      {/* Image Preview */}
      <div className="relative aspect-video mb-5 -mx-5 -mt-5 overflow-hidden border-b border-border/10">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
            <Database className="w-10 h-10 text-primary/40" />
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>

      {/* Category and Format */}
      <div className="flex items-center justify-between mb-4">
        <span className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-wider rounded-full border border-primary/20">
          {category}
        </span>

        <span className="text-muted-foreground text-[10px] font-medium px-2 py-1 bg-muted rounded-md border border-border/50">
          {format}
        </span>
      </div>

      {/* Content */}
      <div className="flex-1">
        <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-1">
          {title}
        </h3>

        <p className="text-muted-foreground text-sm line-clamp-2 mb-4">
          {description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="flex items-center gap-1 text-[11px] text-muted-foreground bg-muted/30 px-2 py-0.5 rounded border border-border/30"
            >
              <Tag className="w-3 h-3" />
              {tag}
            </span>
          ))}

          {tags.length > 3 && (
            <span className="text-[11px] text-muted-foreground font-medium pt-0.5">
              +{tags.length - 3} more
            </span>
          )}
        </div>
      </div>

      {/* Source and Stats */}
      <div className="flex items-center justify-between pt-4 border-t border-border/30 mt-auto">
        <div className="flex items-center gap-2">
          <div className="p-1 rounded bg-muted/50 border border-border/50">
            <ExternalLink className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
          </div>

          <span className="text-xs font-semibold text-muted-foreground">
            {source}
          </span>
        </div>

        <div className="flex items-center gap-3">
          {/* Views */}
          <div className="flex items-center gap-1 text-muted-foreground">
            <Eye className="w-4 h-4" />
            <span className="text-xs font-medium">{views}</span>
          </div>

          {/* Likes */}
          <button className="flex items-center gap-1 text-muted-foreground hover:text-accent transition-colors">
            <Heart className="w-4 h-4" />
            <span className="text-xs font-medium">{likes}</span>
          </button>

          {/* Saves */}
          <button className="flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors">
            <Bookmark className="w-4 h-4" />
            <span className="text-xs font-medium">{saves}</span>
          </button>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
        <Link
          href={`/datasets/${id}`}
          className="flex-1 bg-primary hover:bg-primary/90 text-white text-xs font-bold py-2 rounded-lg flex items-center justify-center gap-2 transition-all"
        >
          <Eye className="w-3.5 h-3.5" />
          Details
        </Link>

        <button className="p-2 border border-border hover:bg-muted rounded-lg transition-colors">
          <Download className="w-3.5 h-3.5" />
        </button>
      </div>
    </motion.div>
  );
};

export default DatasetCard;
