import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI;

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
  isConnected: boolean;
}

declare global {
  var mongoose: MongooseCache | undefined;
}

let cached: MongooseCache = global.mongoose || { conn: null, promise: null, isConnected: false };

if (!global.mongoose) {
  global.mongoose = cached;
}

export async function connectToDatabase() {
  // If no MongoDB URI, return null (app will use localStorage fallback)
  if (!MONGODB_URI) {
    console.log('MongoDB URI not configured, using localStorage fallback');
    return null;
  }

  if (cached.conn && cached.isConnected) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
    };

    cached.promise = mongoose.connect(MONGODB_URI, opts).then((mongoose) => {
      cached.isConnected = true;
      return mongoose;
    });
  }

  try {
    cached.conn = await cached.promise;
    cached.isConnected = true;
  } catch (e) {
    cached.promise = null;
    cached.isConnected = false;
    console.error('MongoDB connection failed:', e);
    return null;
  }

  return cached.conn;
}

export function isMongoConnected() {
  return cached.isConnected;
}

export default connectToDatabase;
