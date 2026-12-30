import express from 'express';
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

// Protected route - Admin and Staff
router.get('/profile', protect, (req, res) => {
    res.status(200).json({
        message: 'Profile accessed successfully',
        user: req.user
    });
});

// Admin-only route
router.get('/admin-dashboard', protect, adminOnly, (req, res) => {
    res.status(200).json({
        message: 'Welcome to Admin Dashboard'
    });
});

export default router;