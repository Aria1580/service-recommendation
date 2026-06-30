import express from 'express';
import { register, login, logout, getMe } from '../controllers/authController.js';
import { protect } from '../middlewares/auth.js';
import asyncHandler from '../middlewares/asyncHandler.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post('/logout', logout);
router.get('/me', protect, getMe);

export default router;
