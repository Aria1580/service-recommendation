import express from 'express';
import { protect } from '../middlewares/auth.js';
import asyncHandler from '../middlewares/asyncHandler.js';

const router = express.Router();

router.get('/me', protect, asyncHandler(async (req, res) => {
  res.json({ success: true, user: req.user });
}));

router.put('/profile', protect, asyncHandler(async (req, res) => {
  res.json({ success: true, message: 'Profile updated' });
}));

export default router;