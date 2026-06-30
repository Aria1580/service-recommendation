import mongoose from 'mongoose';
import mongoosePaginate from 'mongoose-paginate-v2';

const serviceSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String, required: true },
  price: { type: Number, required: true },
  provider: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  images: [{ type: String }],
  city: { type: String, required: true },
  address: String,
  rating: { type: Number, default: 0 },
  numReviews: { type: Number, default: 0 },
  tags: [String],
  availability: { type: Boolean, default: true },
}, { timestamps: true });

serviceSchema.plugin(mongoosePaginate);

const Service = mongoose.model('Service', serviceSchema);
export default Service;
