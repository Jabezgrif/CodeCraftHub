const express = require('express');
const { registerUser, loginUser } = require('../controllers/userController');
const { verifyToken } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
// Example protected route
router.get('/profile', verifyToken, (req, res) => {
    res.send(`User ID: ${req.userId}`);
});

module.exports = router;
