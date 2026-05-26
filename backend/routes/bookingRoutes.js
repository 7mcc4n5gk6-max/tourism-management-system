const express = require('express');
const router = express.Router();
const { createBooking, getUserBookings, getAllBookings } = require('../controllers/bookingController');
const protect = require('../middleware/authMiddleware');

router.post('/',     protect, createBooking);
router.get('/mine',  protect, getUserBookings);
router.get('/all',   protect, getAllBookings);

module.exports = router;