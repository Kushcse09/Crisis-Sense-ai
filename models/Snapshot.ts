import mongoose, { Schema, Document } from 'mongoose';

export interface ISnapshot extends Document {
  odId: string;
  timestamp: Date;
  crisisRisk: number;
  severity: 'low' | 'medium' | 'high';
  explanation: string;
  hash: string;
  encryptedData: string;
  mock: boolean;
  createdAt: Date;
}

const SnapshotSchema = new Schema<ISnapshot>(
  {
    odId: { type: String, required: true, unique: true },
    timestamp: { type: Date, default: Date.now },
    crisisRisk: { type: Number, required: true, min: 0, max: 100 },
    severity: { type: String, enum: ['low', 'medium', 'high'], required: true },
    explanation: { type: String, required: true },
    hash: { type: String, required: true },
    encryptedData: { type: String, required: true },
    mock: { type: Boolean, default: true },
  },
  {
    timestamps: true,
  }
);

export const Snapshot = mongoose.models.Snapshot || mongoose.model<ISnapshot>('Snapshot', SnapshotSchema);
