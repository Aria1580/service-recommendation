import User from '../models/User.js';
import asyncHandler from '../middlewares/asyncHandler.js';

export const getMe = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id).select('-password');
  res.json({ success: true, data: user });
});

export const updateProfile = asyncHandler(async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.user.id,
    { ...req.body },
    { new: true, runValidators: true }
  ).select('-password');

  res.json({ success: true, data: user });
});

export const getUsers = asyncHandler(async (req, res) => {
  const users = await User.find().select('-password');
  res.json({ success: true, data: users });
});

export default { getMe, updateProfile, getUsers };