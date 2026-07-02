import Review from '../models/Review.js';
import Service from '../models/Service.js';
import asyncHandler from '../middlewares/asyncHandler.js';

export const createReview = asyncHandler(async (req, res) => {
  const { serviceId, rating, comment } = req.body;

  const review = await Review.create({
    user: req.user.id,
    service: serviceId,
    rating,
    comment
  });

  // Update service rating
  const reviews = await Review.find({ service: serviceId });
  const avgRating = reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length;

  await Service.findByIdAndUpdate(serviceId, {
    rating: avgRating.toFixed(1),
    numReviews: reviews.length
  });

  res.status(201).json({ success: true, data: review });
});

export default { createReview };