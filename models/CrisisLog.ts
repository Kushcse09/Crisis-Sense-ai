import mongoose, { Schema, Document } from 'mongoose';

export interface ICrisisLog extends Document {
  odId: string;
  timestamp: Date;
  mood: number;
  sleepHours: number;
  workHours: number;
  anxietyScore: number;
  socialActivity: number;
  notes: string;
  createdAt: Date;
  updatedAt: Date;
}

const CrisisLogSchema = new Schema<ICrisisLog>(
  {
    odId: { type: String, required: true, unique: true },
    timestamp: { type: Date, default: Date.now },
    mood: { type: Number, required: true, min: 1, max: 10 },
    sleepHours: { type: Number, required: true, min: 0, max: 24 },
    workHours: { type: Number, required: true, min: 0, max: 24 },
    anxietyScore: { type: Number, required: true, min: 1, max: 10 },
    socialActivity: { type: Number, required: true, min: 1, max: 10 },
    notes: { type: String, default: '' },
  },
  {
    timestamps: true,
  }
);

export const CrisisLog = mongoose.models.CrisisLog || mongoose.model<ICrisisLog>('CrisisLog', CrisisLogSchema);
