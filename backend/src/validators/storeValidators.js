import { body, query } from 'express-validator';
import { storeIdParamRule, validate } from './commonValidators.js';

export const listStoreValidator = [
  query('sortBy').optional().isIn(['name', 'address', 'rating']).withMessage('Invalid sort field'),
  query('order').optional().isIn(['asc', 'desc']).withMessage('Invalid sort order'),
  validate
];

export const ratingValidator = [
  storeIdParamRule,
  body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
  validate
];
