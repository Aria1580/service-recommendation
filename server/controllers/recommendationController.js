import Service from '../models/Service.js';
import Favorite from '../models/Favorite.js';
import RecentlyViewed from '../models/RecentlyViewed.js';
import asyncHandler from '../middlewares/asyncHandler.js';

export const getRecommendations = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const { limit = 10 } = req.query;

  // Get user's favorites categories
  const favorites = await Favorite.find({ user: userId }).populate('service');
  const favoriteCategories = [...new Set(favorites.map(f => f.service.category))];

  // Query for recommendations
  const query = {
    provider: { $ne: userId },
    availability: true
  };

  if (favoriteCategories.length > 0) {
    query.category = { $in: favoriteCategories };
  }

  const recommendations = await Service.find(query)
    .sort({ rating: -1, createdAt: -1 })
    .limit(parseInt(limit))
    .populate('provider', 'name city');

  res.json({ success: true, data: recommendations });
});

// Add other recommendation types: trending, popular, etc.
export const getTrending = asyncHandler(async (req, res) => {
  const services = await Service.find({ availability: true })
    .sort({ numReviews: -1, rating: -1 })
    .limit(10)
    .populate('provider', 'name');
  res.json({ success: true, data: services });
});
