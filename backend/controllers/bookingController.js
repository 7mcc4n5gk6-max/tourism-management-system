const Booking = require('../models/Booking');
const Tour = require('../models/Tour');

exports.createBooking = async (req, res) => {
  try {
    const { tourId, bookDate, persons } = req.body;
    const tour = await Tour.findById(tourId);
    if (!tour) return res.status(404).json({ message: 'Tour not found' });

    const totalPrice = tour.price * persons;
    const booking = await Booking.create({
      user: req.user.id,
      tour: tourId,
      bookDate,
      persons,
      totalPrice,
    });
    res.status(201).json(booking);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id }).populate('tour');
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().populate('user tour');
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
