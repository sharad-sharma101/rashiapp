import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IUser extends Document {
  name: string;
  birthDate: string; // YYYY-MM-DD
  birthTime: string; // HH:MM
  birthPlace: string;
  sunSign: string;
  moonSign: string;
  risingSign: string;
  isPremium: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>({
  name: { type: String, required: true },
  birthDate: { type: String, required: true },
  birthTime: { type: String, required: true },
  birthPlace: { type: String, required: true },
  sunSign: { type: String, required: true },
  moonSign: { type: String, required: true },
  risingSign: { type: String, required: true },
  isPremium: { type: Boolean, default: false },
}, {
  timestamps: true
});

export const User: Model<IUser> = mongoose.models.User || mongoose.model<IUser>('User', UserSchema);
export default User;
