import { body } from 'express-validator';
import { addressRule, emailRule, nameRule, newPasswordRule, passwordRule, validate } from './commonValidators.js';

export const signupValidator = [nameRule, emailRule, addressRule, passwordRule, validate];

export const loginValidator = [
  body('email').trim().isEmail().withMessage('Valid email is required').normalizeEmail(),
  body('password').notEmpty().withMessage('Password is required'),
  validate
];

export const updatePasswordValidator = [
  body('oldPassword').notEmpty().withMessage('Old password is required'),
  newPasswordRule,
  validate
];
