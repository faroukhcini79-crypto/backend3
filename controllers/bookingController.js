const Booking = require('../models/Booking');

// @route  POST /api/bookings
// @desc   Create new booking
// @access Private
const createBooking = async (req, res) => {
  try {
    const { firstName, lastName, phone, day, timeSlot, services, notes } = req.body;

    // Validate required fields
    if (!firstName || !lastName || !phone || !day || !timeSlot || !services?.length) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    // Check if slot already booked
    const existing = await Booking.findOne({ day, timeSlot, status: { $ne: 'cancelled' } });
    if (existing) {
      return res.status(409).json({ message: `Time slot ${timeSlot} on ${day} is already booked` });
    }

    const totalPrice = services.reduce((sum, s) => sum + Number(s.price), 0);

    const booking = await Booking.create({
      user: req.user._id,
      firstName,
      lastName,
      phone,
      day,
      timeSlot,
      services,
      totalPrice,
      notes: notes || '',
    });

    res.status(201).json({
      message: 'Booking confirmed successfully!',
      booking,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: 'This time slot is already taken' });
    }
    res.status(500).json({ message: error.message });
  }
};

// @route  GET /api/bookings/my
// @desc   Get current user's bookings
// @access Private
const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .sort({ createdAt: -1 });
    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route  GET /api/bookings/slots?day=Monday
// @desc   Get booked slots for a specific day
// @access Public
const getBookedSlots = async (req, res) => {
  try {
    const { day } = req.query;
    if (!day) return res.status(400).json({ message: 'Day is required' });

    const bookings = await Booking.find({
      day,
      status: { $ne: 'cancelled' },
    }).select('timeSlot -_id');

    const bookedSlots = bookings.map((b) => b.timeSlot);
    res.status(200).json(bookedSlots);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route  PUT /api/bookings/:id/cancel
// @desc   Cancel a booking
// @access Private
const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) return res.status(404).json({ message: 'Booking not found' });

    if (booking.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to cancel this booking' });
    }

    booking.status = 'cancelled';
    await booking.save();

    res.status(200).json({ message: 'Booking cancelled', booking });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route  GET /api/bookings/all  (Admin)
// @desc   Get all bookings
// @access Private/Admin
const getAllBookings = async (req, res) => {
  try {
    const { status, day } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (day) filter.day = day;

    const bookings = await Booking.find(filter)
      .populate('user', 'name email picture')
      .sort({ createdAt: -1 });

    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route  PUT /api/bookings/:id/status  (Admin)
// @desc   Update booking status
// @access Private/Admin
const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ['pending', 'confirmed', 'cancelled', 'completed'];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).populate('user', 'name email');

    if (!booking) return res.status(404).json({ message: 'Booking not found' });

    res.status(200).json({ message: 'Status updated', booking });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createBooking,
  getMyBookings,
  getBookedSlots,
  cancelBooking,
  getAllBookings,
  updateBookingStatus,
};