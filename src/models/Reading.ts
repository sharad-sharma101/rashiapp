import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IReading extends Document {
  sign: string;
  date: string; // YYYY-MM-DD
  readingText: string;
  loveScore: number;
  careerScore: number;
  healthScore: number;
  financeScore: number;
  createdAt: Date;
}

const ReadingSchema = new Schema<IReading>({
  sign: { type: String, required: true },
  date: { type: String, required: true },
  readingText: { type: String, required: true },
  loveScore: { type: Number, required: true },
  careerScore: { type: Number, required: true },
  healthScore: { type: Number, required: true },
  financeScore: { type: Number, required: true }
}, {
  timestamps: { createdAt: true, updatedAt: false }
});

export const Reading: Model<IReading> = mongoose.models.Reading || mongoose.model<IReading>('Reading', ReadingSchema);
export default Reading;
