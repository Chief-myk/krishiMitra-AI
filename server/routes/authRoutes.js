// routes/authRoutes.js
const express = require('express');
const { createUser, loginUserCtrl, getCurrentUser, googleSignUp, logout } = require('../controllers/userCtrl');
const { getLocation } = require("../middleware/location"); // Fixed typo: getlocation -> getLocation

const router = express.Router();

router.post('/register', createUser);
router.post('/login', loginUserCtrl);
router.get("/getCurrentUser", getCurrentUser);
router.post('/google-signup', googleSignUp);
router.get('/logout', logout);

router.get("/getLocation", getLocation);

module.exports = router;