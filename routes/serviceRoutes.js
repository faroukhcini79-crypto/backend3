const express = require('express');
const router = express.Router();
const {
  getServices,
  createService,
  updateService,
  deleteService,
  seedServices,
} = require('../controllers/serviceController');
const { protect, adminOnly } = require('../middleware/auth');

router.get('/', getServices);                                   // Public
router.post('/seed', protect, adminOnly, seedServices);         // Admin
router.post('/', protect, adminOnly, createService);            // Admin
router.put('/:id', protect, adminOnly, updateService);          // Admin
router.delete('/:id', protect, adminOnly, deleteService);       // Admin

module.exports = router;