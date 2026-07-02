import Favorite from '../models/Favorite.js';
import asyncHandler from '../middlewares/asyncHandler.js';

export const toggleFavorite = asyncHandler(async (req, res) => {
  const { serviceId } = req.body;

  const existing = await Favorite.findOne({
    user: req.user.id,
    service: serviceId
  });

  if (existing) {
    await existing.deleteOne();
    return res.json({ success: true, message: 'Removed from favorites' });
  } else {
    await Favorite.create({ user: req.user.id, service: serviceId });
    return res.status(201).json({ success: true, message: 'Added to favorites' });
  }
});

export const getFavorites = asyncHandler(async (req, res) => {
  const favorites = await Favorite.find({ user: req.user.id })
    .populate('service');
  res.json({ success: true, data: favorites });
});

export default { toggleFavorite, getFavorites };