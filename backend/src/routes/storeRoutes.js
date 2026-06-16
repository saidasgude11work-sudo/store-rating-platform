import express from 'express';
import { listStoresForUsers, submitRating } from '../controllers/storeController.js';
import { authorize, protect } from '../middlewares/authMiddleware.js';
import { listStoreValidator, ratingValidator } from '../validators/storeValidators.js';

const router = express.Router();

router.get('/', protect, listStoreValidator, listStoresForUsers);
router.post('/:storeId/ratings', protect, authorize('USER'), ratingValidator, submitRating);
router.patch('/:storeId/ratings', protect, authorize('USER'), ratingValidator, submitRating);

export default router;
