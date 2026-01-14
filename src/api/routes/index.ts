
import { Router } from 'express';
import { authRouter } from './authRoutes';
import { transactionRouter } from './transactionRoutes';
import { walletRouter } from './walletRoutes';

export const router = Router();

router.use('/auth', authRouter);
router.use('/transactions', transactionRouter);
router.use('/wallets', walletRouter);


---

19. src/api/routes/authRoutes.ts

import { Router, Request, Response } from 'express';
import { createUser, findUserByEmail } from '../../services/userService';
import jwt from 'jsonwebtoken';
import { config } from '../../config';

export const authRouter = Router();

// Register
authRouter.post('/register', async (req: Request, res: Response) => {
  const { username, email, password } = req.body;
  try {
    const user = await createUser(username, email, password);
    res.status(201).json(user);
  } catch (err) {
    res.status(400).json({ message: err instanceof Error ? err.message : 'Error' });
  }
});

// Login
authRouter.post('/login', async (req: Request, res: Response) => {
  const { email, password } = req.body;
  try {
    const user = await findUserByEmail(email);
    if (!user) return res.status(404).json({ message: 'User not found' });
    const isMatch = await user.comparePassword(password);
    if (!isMatch) return res.status(401).json({ message: 'Invalid password' });

    const token = jwt.sign({ id: user._id, role: user.role }, config.jwtSecret, { expiresIn: '1h' });
    res.json({ token });
  } catch (err) {
    res.status(400).json({ message: err instanceof Error ? err.message : 'Error' });
  }
});

