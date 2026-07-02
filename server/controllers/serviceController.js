// server/controllers/serviceController.js

import Service from "../models/Service.js";
import asyncHandler from "../middlewares/asyncHandler.js";
import { v2 as cloudinary } from "cloudinary";
import multer from "multer";
import path from "path";

// Cloudinary config
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Multer setup
const storage = multer.memoryStorage();

const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
  fileFilter: (req, file, cb) => {
    const filetypes = /jpeg|jpg|png|webp/;
    const mimetype = filetypes.test(file.mimetype);
    const extname = filetypes.test(
      path.extname(file.originalname).toLowerCase()
    );

    if (mimetype && extname) {
      return cb(null, true);
    }

    cb(new Error("Only jpeg, jpg, png, and webp images are allowed."));
  },
});

// Export ONLY ONCE
export const uploadMiddleware = upload.array("images", 5);

// ---------------------------------------------------------
// CREATE SERVICE
// ---------------------------------------------------------
export const createService = asyncHandler(async (req, res) => {
  let imageUrls = [];

  if (req.files && req.files.length > 0) {
    for (const file of req.files) {
      const result = await cloudinary.uploader.upload(
        `data:${file.mimetype};base64,${file.buffer.toString("base64")}`,
        {
          folder: "smart-services",
        }
      );

      imageUrls.push(result.secure_url);
    }
  }

  const service = await Service.create({
    ...req.body,
    provider: req.user.id,
    images: imageUrls,
  });

  res.status(201).json({
    success: true,
    data: service,
  });
});

// ---------------------------------------------------------
// GET ALL SERVICES
// ---------------------------------------------------------
export const getServices = asyncHandler(async (req, res) => {
  const {
    page = 1,
    limit = 10,
    category,
    city,
    minPrice,
    maxPrice,
    search,
  } = req.query;

  const query = {
    availability: true,
  };

  if (category) query.category = category;
  if (city) query.city = city;

  if (minPrice)
    query.price = {
      ...query.price,
      $gte: Number(minPrice),
    };

  if (maxPrice)
    query.price = {
      ...query.price,
      $lte: Number(maxPrice),
    };

  if (search) {
    query.$or = [
      {
        title: {
          $regex: search,
          $options: "i",
        },
      },
      {
        description: {
          $regex: search,
          $options: "i",
        },
      },
    ];
  }

  const options = {
    page: parseInt(page),
    limit: parseInt(limit),
    populate: {
      path: "provider",
      select: "name city avatar",
    },
    sort: {
      createdAt: -1,
    },
  };

  const services = await Service.paginate(query, options);

  res.json({
    success: true,
    data: services,
  });
});

// ---------------------------------------------------------
// GET SINGLE SERVICE
// ---------------------------------------------------------
export const getService = asyncHandler(async (req, res) => {
  const service = await Service.findById(req.params.id).populate(
    "provider",
    "name email city avatar bio"
  );

  if (!service) {
    return res.status(404).json({
      success: false,
      message: "Service not found",
    });
  }

  res.json({
    success: true,
    data: service,
  });
});

// ---------------------------------------------------------
// UPDATE SERVICE
// ---------------------------------------------------------
export const updateService = asyncHandler(async (req, res) => {
  let service = await Service.findById(req.params.id);

  if (!service) {
    return res.status(404).json({
      success: false,
      message: "Service not found",
    });
  }

  if (service.provider.toString() !== req.user.id) {
    return res.status(403).json({
      success: false,
      message: "Not authorized to update this service",
    });
  }

  service = await Service.findByIdAndUpdate(
    req.params.id,
    {
      ...req.body,
    },
    {
      new: true,
      runValidators: true,
    }
  );

  res.json({
    success: true,
    data: service,
  });
});

// ---------------------------------------------------------
// DELETE SERVICE
// ---------------------------------------------------------
export const deleteService = asyncHandler(async (req, res) => {
  const service = await Service.findById(req.params.id);

  if (!service) {
    return res.status(404).json({
      success: false,
      message: "Service not found",
    });
  }

  if (service.provider.toString() !== req.user.id) {
    return res.status(403).json({
      success: false,
      message: "Not authorized to delete this service",
    });
  }

  await service.deleteOne();

  res.json({
    success: true,
    message: "Service deleted successfully",
  });
});