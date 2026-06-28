import mongoose from 'mongoose';
import logger from '../utils/logger.js';

export const connectDB = async () => {
  const mongoUri =
    process.env.MONGO_URI ||
    'mongodb://127.0.0.1:27017/es6_express_products';

  await mongoose.connect(mongoUri);
  logger.info(`MongoDB connected: ${mongoose.connection.host}`);
};
