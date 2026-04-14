const express = require('express');
const router = express.Router();
const {
  createBooking,
  getMyBookings,
  getBookedSlots,
  cancelBooking,
  getAllBookings,
  updateBookingStatus,
} = require('../controllers/bookingController');
const { protect, adminOnly } = require('../middleware/auth');

router.get('/slots', getBookedSlots);                            // Public
router.post('/', protect, createBooking);                        // Private
router.get('/my', protect, getMyBookings);                       // Private
router.put('/:id/cancel', protect, cancelBooking);               // Private
router.get('/all', protect, adminOnly, getAllBookings);           // Admin
router.put('/:id/status', protect, adminOnly, updateBookingStatus); // Admin

module.exports = router;