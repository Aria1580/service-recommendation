import express from 'express';
import { getRecommendations, getTrending } from '../controllers/recommendationController.js';
import { protect } from '../middlewares/auth.js';

const router = express.Router();

router.get('/', protect, getRecommendations);
router.get('/trending', getTrending);

export default router;
