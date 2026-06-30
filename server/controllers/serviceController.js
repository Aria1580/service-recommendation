import Service from '../models/Service.js';
import asyncHandler from '../middlewares/asyncHandler.js';

export const createService = asyncHandler(async (req, res) => {
  const service = await Service.create({ ...req.body, provider: req.user.id });
  res.status(201).json({ success: true, data: service });
});

export const getServices = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10, category, city, minPrice, maxPrice } = req.query;
  const query = {};

  if (category) query.category = category;
  if (city) query.city = city;
  if (minPrice) query.price = { $gte: minPrice };
  if (maxPrice) query.price = { ...query.price, $lte: maxPrice };

  const options = {
    page: parseInt(page),
    limit: parseInt(limit),
    populate: { path: 'provider', select: 'name city' }
  };

  const services = await Service.paginate(query, options);
  res.json({ success: true, data: services });
});

export const getService = asyncHandler(async (req, res) => {
  const service = await Service.findById(req.params.id).populate('provider', 'name email');
  if (!service) {
    return res.status(404).json({ success: false, message: 'Service not found' });
  }
  res.json({ success: true, data: service });
});

// Add more: update, delete, etc.
export const updateService = asyncHandler(async (req, res) => {
  let service = await Service.findById(req.params.id);
  if (!service) {
    return res.status(404).json({ success: false, message: 'Service not found' });
  }

  if (service.provider.toString() !== req.user.id) {
    return res.status(403).json({ success: false, message: 'Not authorized' });
  }

  service = await Service.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json({ success: true, data: service });
});

export const deleteService = asyncHandler(async (req, res) => {
  const service = await Service.findById(req.params.id);
  if (!service) {
    return res.status(404).json({ success: false, message: 'Service not found' });
  }

  if (service.provider.toString() !== req.user.id) {
    return res.status(403).json({ success: false, message: 'Not authorized' });
  }

  await service.deleteOne();
  res.json({ success: true, message: 'Service deleted' });
});
