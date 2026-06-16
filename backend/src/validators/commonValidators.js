import { body, param, query as queryParam, validationResult } from 'express-validator';
import { ApiError } from '../utils/apiError.js';

export const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,16}$/;

export const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const message = errors.array().map((err) => err.msg).join(', ');
    return next(new ApiError(422, message));
  }
  next();
};

export const nameRule = body('name')
  .trim()
  .isLength({ min: 20, max: 60 })
  .withMessage('Name must be between 20 and 60 characters');

export const emailRule = body('email')
  .trim()
  .isEmail()
  .withMessage('Email must be valid')
  .normalizeEmail();

export const addressRule = body('address')
  .trim()
  .isLength({ min: 1, max: 400 })
  .withMessage('Address is required and must be at most 400 characters');

export const passwordRule = body('password')
  .matches(passwordRegex)
  .withMessage('Password must be 8-16 characters with at least one uppercase letter and one special character');

export const newPasswordRule = body('newPassword')
  .matches(passwordRegex)
  .withMessage('New password must be 8-16 characters with at least one uppercase letter and one special character');

export const idParamRule = param('id').isInt({ min: 1 }).withMessage('Invalid id');
export const storeIdParamRule = param('storeId').isInt({ min: 1 }).withMessage('Invalid store id');

export const sortQueryRules = [
  queryParam('order').optional().isIn(['asc', 'desc']).withMessage('Order must be asc or desc')
];
