import express from 'express';
import { getMe, login, signup, updatePassword } from '../controllers/authController.js';
import { protect } from '../middlewares/authMiddleware.js';
import { loginValidator, signupValidator, updatePasswordValidator } from '../validators/authValidators.js';

const router = express.Router();

router.post('/signup', signupValidator, signup);
router.post('/login', loginValidator, login);
router.get('/me', protect, getMe);
router.patch('/password', protect, updatePasswordValidator, updatePassword);

export default router;
