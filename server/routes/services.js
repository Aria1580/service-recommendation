// server/routes/services.js
import express from 'express';
import { 
  createService, 
  getServices, 
  getService, 
  updateService, 
  deleteService,
  uploadMiddleware 
} from '../controllers/serviceController.js';
import { protect } from '../middlewares/auth.js';

const router = express.Router();

// Public routes
router.get('/', getServices);
router.get('/:id', getService);

// Protected routes (require authentication)
router.post('/', protect, uploadMiddleware, createService);
router.put('/:id', protect, updateService);
router.delete('/:id', protect, deleteService);

export default router;