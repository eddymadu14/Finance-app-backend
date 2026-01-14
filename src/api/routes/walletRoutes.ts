
import { Router, Request, Response } from 'express';
import { authenticateJWT } from '../../middlewares/auth';
import { getWalletByUserId } from '../../services/walletService';

export const walletRouter = Router();

walletRouter.get('/:userId', authenticateJWT, async (req: Request, res: Response) => {
  try {
    const wallet = await getWalletByUserId(req.params.userId);
    if (!wallet) return res.status(404).json({ message: 'Wallet not found' });
    res.json(wallet);
  } catch (err) {
    res.status(400).json({ message: err instanceof Error ? err.message : 'Error' });
  }
});


