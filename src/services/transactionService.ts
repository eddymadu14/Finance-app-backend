
import { Transaction, ITransaction } from '../db/models/Transaction';
import { Wallet } from '../db/models/Wallet';
import mongoose from 'mongoose';

export const processTransaction = async (senderId: string, receiverId: string, amount: number) => {
  const session = await mongoose.startSession();
  session.startTransaction();
  try {
    const sender = await Wallet.findOne({ userId: senderId }).session(session);
    const receiver = await Wallet.findOne({ userId: receiverId }).session(session);
    if (!sender || !receiver) throw new Error('Wallet not found');
    if (sender.balance < amount) throw new Error('Insufficient funds');

    sender.balance -= amount;
    receiver.balance += amount;

    await sender.save({ session });
    await receiver.save({ session });

    const transaction = new Transaction({
      senderId,
      receiverId,
      amount,
      status: 'completed',
    });
    await transaction.save({ session });

    await session.commitTransaction();
    return transaction;
  } catch (err) {
    await session.abortTransaction();
    throw err;
  } finally {
    session.endSession();
  }
};

