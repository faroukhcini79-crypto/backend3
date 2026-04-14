const Service = require('../models/Service');

// @route  GET /api/services
// @desc   Get all active services
// @access Public
const getServices = async (req, res) => {
  try {
    const services = await Service.find({ isActive: true }).sort({ category: 1 });
    res.status(200).json(services);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route  POST /api/services  (Admin)
// @desc   Create a service
// @access Private/Admin
const createService = async (req, res) => {
  try {
    const service = await Service.create(req.body);
    res.status(201).json(service);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @route  PUT /api/services/:id  (Admin)
const updateService = async (req, res) => {
  try {
    const service = await Service.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!service) return res.status(404).json({ message: 'Service not found' });
    res.status(200).json(service);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @route  DELETE /api/services/:id  (Admin)
const deleteService = async (req, res) => {
  try {
    await Service.findByIdAndUpdate(req.params.id, { isActive: false });
    res.status(200).json({ message: 'Service deactivated' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Seed default services
const seedServices = async (req, res) => {
  try {
    await Service.deleteMany({});
    const defaults = [
      { name: 'Haircut (Cheveux)',      price: 7,  duration: 30, category: 'hair' },
      { name: 'Beard (Barbe)',          price: 5,  duration: 20, category: 'beard' },
      { name: 'Brushing',              price: 5,  duration: 20, category: 'hair' },
      { name: "Kid's Cut (Simple)",    price: 5,  duration: 25, category: 'kids' },
      { name: "Kid's Cut (Dégradé)",   price: 8,  duration: 30, category: 'kids' },
      { name: 'Mini Facial Soin',      price: 25, duration: 40, category: 'skin' },
      { name: 'Full Treatment',        price: 40, duration: 60, category: 'skin' },
      { name: 'Wax (Épilation Cir)',   price: 7,  duration: 20, category: 'other' },
      { name: 'Protein Treatment',     price: 60, duration: 60, category: 'hair' },
      { name: 'Hair Color',            price: 60, duration: 90, category: 'color' },
      { name: 'Blow Dry + Shampoo',    price: 7,  duration: 30, category: 'hair' },
    ];
    const services = await Service.insertMany(defaults);
    res.status(201).json({ message: `${services.length} services seeded`, services });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getServices, createService, updateService, deleteService, seedServices };