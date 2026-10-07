import mongoose from 'mongoose';
import dotenv from 'dotenv';
// dotenv.config({path: '../config.env'});
dotenv.config({ path: require('path').resolve(__dirname, '../../config.env') });

const atlasUri = process.env.ATLAS_URI;
if (!atlasUri) {
  throw new Error('ATLAS_URI environment variable is not set.');
}

export const connectToServer = async () => {
  try {
    const connection = await mongoose.connect(atlasUri as string);
    console.log(`Connected to MongoDB with Mongoose: ${connection.connection.name}`);
  } catch (err) {
    console.error('Error connecting to MongoDB:', err);
    throw err;
  }
};