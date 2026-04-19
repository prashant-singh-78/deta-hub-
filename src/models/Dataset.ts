import { Schema, model, models } from 'mongoose';
import { DatasetSource, DatasetCategory } from '@/types/dataset';

const DatasetSchema = new Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  tags: [{ type: String }],
  category: { 
    type: String, 
    enum: Object.values(DatasetCategory),
    default: DatasetCategory.OTHER 
  },
  format: { type: String, required: true }, // e.g., 'CSV', 'JSON', 'Images (ZIP)'
  source: { 
    type: String, 
    enum: Object.values(DatasetSource),
    default: DatasetSource.USER 
  },
  sourceUrl: { type: String },
  downloadUrl: { type: String },
  fileKey: { type: String }, // For local/S3 storage identifying
  fileSize: { type: Number }, // in bytes
  likes: { type: Number, default: 0 },
  saves: { type: Number, default: 0 },
  author: { type: String, default: 'Anonymous' },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

// Full-text search index
DatasetSchema.index({ title: 'text', description: 'text', tags: 'text' });

const Dataset = models.Dataset || model('Dataset', DatasetSchema);

export default Dataset;
