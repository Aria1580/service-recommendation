import express from 'express';
import { protect, admin } from '../middlewares/auth.js';

const router = express.Router();

router.get('/stats', protect, admin, (req, res) => {
  res.json({ success: true, message: 'Admin stats' });
});

export default router;