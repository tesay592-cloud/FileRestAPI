import express from 'express';
import { body, param } from 'express-validator';
import { getAllUsers, createUser, getUserById, updateUser, deleteUser } from '../controllers/userController.js';
import { handleValidationErrors } from '../middlewares/validation.js';

const router = express.Router();

router.get('/', getAllUsers);

router.post('/', [
  body('name').notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  handleValidationErrors
], createUser);

router.get('/:id', [
  param('id').isNumeric().withMessage('ID must be a number'),
  handleValidationErrors
], getUserById);

router.put('/:id', [
  param('id').isNumeric().withMessage('ID must be a number'),
  body('name').notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  handleValidationErrors
], updateUser);

router.delete('/:id', [
  param('id').isNumeric().withMessage('ID must be a number'),
  handleValidationErrors
], deleteUser);

export default router;