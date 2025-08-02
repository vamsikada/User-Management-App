import express from 'express';
import { getUserProfile } from '../controllers/userController';  // Assuming you have a controller for this

const router = express.Router();

// GET route to fetch user profile
router.get('/profile', getUserProfile);

export default router;
