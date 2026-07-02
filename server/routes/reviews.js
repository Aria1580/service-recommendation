import express from 'express';
import { createReview } from '../controllers/reviewController.js';
import { protect } from '../middlewares/auth.js';

const router = express.Router();

router.post('/', protect, createReview);

export default router;