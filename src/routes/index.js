import express from 'express';
import userRoutes from './userRoutes.js';

const router = express.Router();

router.use('/users', userRoutes);

router.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Milik Tesa Yota',
    endpoints: [
      'GET /users - Get all users',
      'POST /users - Create new user',
      'GET /users/:id - Get user by ID'
    ]
  });
});

export default router;