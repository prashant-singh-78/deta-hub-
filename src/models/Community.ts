import { Schema, model, models } from 'mongoose';

const CommunitySchema = new Schema({
  name: { type: String, required: true, unique: true },
  description: { type: String, required: true },
  category: { type: String, required: true },
  creator: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  members: [{ type: Schema.Types.ObjectId, ref: 'User' }],
  datasets: [{ type: Schema.Types.ObjectId, ref: 'Dataset' }],
  image: { type: String },
  isPrivate: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

const Community = models.Community || model('Community', CommunitySchema);
export default Community;
