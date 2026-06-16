import express from 'express';
import {
  createStore,
  createUser,
  dashboard,
  getUserDetails,
  listStores,
  listUsers
} from '../controllers/adminController.js';
import { authorize, protect } from '../middlewares/authMiddleware.js';
import {
  createStoreValidator,
  createUserValidator,
  listStoresValidator,
  listUsersValidator,
  userDetailsValidator
} from '../validators/adminValidators.js';

const router = express.Router();

router.use(protect, authorize('ADMIN'));

router.get('/dashboard', dashboard);
router.post('/users', createUserValidator, createUser);
router.get('/users', listUsersValidator, listUsers);
router.get('/users/:id', userDetailsValidator, getUserDetails);
router.post('/stores', createStoreValidator, createStore);
router.get('/stores', listStoresValidator, listStores);

export default router;
