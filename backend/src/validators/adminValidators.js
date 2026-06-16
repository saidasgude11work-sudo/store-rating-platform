import { body, query } from 'express-validator';
import { addressRule, emailRule, idParamRule, nameRule, passwordRule, validate } from './commonValidators.js';

export const createUserValidator = [
  nameRule,
  emailRule,
  addressRule,
  passwordRule,
  body('role').isIn(['ADMIN', 'USER', 'OWNER']).withMessage('Role must be ADMIN, USER, or OWNER'),
  validate
];

export const createStoreValidator = [
  nameRule,
  emailRule,
  addressRule,
  body('ownerId').optional({ nullable: true, checkFalsy: true }).isInt({ min: 1 }).withMessage('Owner id must be valid'),
  validate
];

export const listUsersValidator = [
  query('role')
    .optional({ checkFalsy: true })
    .isIn(['ADMIN', 'USER', 'OWNER'])
    .withMessage('Invalid role filter'),

  query('sortBy')
    .optional({ checkFalsy: true })
    .isIn(['name', 'email', 'address', 'role', 'created_at'])
    .withMessage('Invalid user sort field'),

  query('order')
    .optional({ checkFalsy: true })
    .isIn(['asc', 'desc'])
    .withMessage('Invalid sort order'),

  validate
];

export const listStoresValidator = [
  query('sortBy').optional().isIn(['name', 'email', 'address', 'rating', 'created_at']).withMessage('Invalid store sort field'),
  query('order').optional().isIn(['asc', 'desc']).withMessage('Invalid sort order'),
  validate
];

export const userDetailsValidator = [idParamRule, validate];
