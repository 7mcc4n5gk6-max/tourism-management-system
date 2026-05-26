const express = require('express');
const router = express.Router();
const { getAllTours, getTourById, createTour, updateTour, deleteTour } = require('../controllers/tourController');
const protect = require('../middleware/authMiddleware');

router.get('/',       getAllTours);
router.get('/:id',    getTourById);
router.post('/',      protect, createTour);
router.put('/:id',    protect, updateTour);
router.delete('/:id', protect, deleteTour);

module.exports = router;