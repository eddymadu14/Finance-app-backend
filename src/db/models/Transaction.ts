

import mongoose, { Schema, Document } from 'mongoose';

export interface ITransaction extends Document {
  senderId: string;
  receiverId: string;
  amount: number;
  status: 'pending' | 'completed' | 'failed';
}

const TransactionSchema: Schema<ITransaction> = new Schema({
  senderId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  receiverId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  amount: { type: Number, required: true },
  status: { type: String, enum: ['pending', 'completed', 'failed'], default: 'pending' },
}, { timestamps: true });

export const Transaction = mongoose.model<ITransaction>('Transaction', TransactionSchema);

