
import { Router, Request, Response } from 'express';
import { authenticateJWT } from '../../middlewares/auth';
import { transactionQueue } from '../../queues/transactionQueue';

export const transactionRouter = Router();

transactionRouter.post('/', authenticateJWT, async (req: Request, res: Response) => {
  const { senderId, receiverId, amount } = req.body;
  try {
    await transactionQueue.add('transaction', { senderId, receiverId, amount });
    res.status(201).json({ message: 'Transaction queued' });
  } catch (err) {
    res.status(400).json({ message: err instanceof Error ? err.message : 'Error' });
  }
});

