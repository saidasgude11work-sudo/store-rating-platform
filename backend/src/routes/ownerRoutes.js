import express from 'express';
import { ownerDashboard } from '../controllers/ownerController.js';
import { authorize, protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.use(protect, authorize('OWNER'));
router.get('/dashboard', ownerDashboard);

export default router;
