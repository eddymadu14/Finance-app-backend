
import { Wallet, IWallet } from '../db/models/Wallet';

export const createWallet = async (userId: string): Promise<IWallet> => {
  const wallet = new Wallet({ userId, balance: 0 });
  return wallet.save();
};

export const getWalletByUserId = async (userId: string) => Wallet.findOne({ userId });
