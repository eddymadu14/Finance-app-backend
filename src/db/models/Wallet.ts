
import mongoose, { Schema, Document } from 'mongoose';

export interface IWallet extends Document {
  userId: string;
  balance: number;
}

const WalletSchema: Schema<IWallet> = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  balance: { type: Number, default: 0 },
}, { timestamps: true });

export const Wallet = mongoose.model<IWallet>('Wallet', WalletSchema);
