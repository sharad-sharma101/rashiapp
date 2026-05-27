import mongoose from 'mongoose';
import { logger } from '../logger';

const MONGODB_URI = process.env.MONGODB_URI;

interface GlobalMongoose {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
  isMock: boolean;
}

// Global caching for Next.js hot-reloads
declare global {
  // eslint-disable-next-line no-var
  var mongooseCached: GlobalMongoose | undefined;
}

const cached: GlobalMongoose = global.mongooseCached || { conn: null, promise: null, isMock: false };

if (!global.mongooseCached) {
  global.mongooseCached = cached;
}

export async function connectToDatabase() {
  if (cached.conn) {
    logger.debug('Using cached MongoDB connection');
    return { conn: cached.conn, isMock: cached.isMock };
  }

  if (!MONGODB_URI) {
    logger.warn('MONGODB_URI environment variable is missing. Running in high-fidelity MOCK MODE.');
    cached.isMock = true;
    cached.conn = mongoose; // Use mongoose object as interface container
    return { conn: mongoose, isMock: true };
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
    };

    logger.info('Initializing MongoDB connection...');
    cached.promise = mongoose.connect(MONGODB_URI, opts)
      .then((m) => {
        logger.info('Successfully connected to MongoDB');
        cached.isMock = false;
        return m;
      })
      .catch((err) => {
        logger.error({ err }, 'Failed to connect to MongoDB');
        logger.warn('Falling back to high-fidelity MOCK MODE.');
        cached.isMock = true;
        // Return mongoose object so we don't throw blocking errors
        return mongoose;
      });
  }

  try {
    cached.conn = await cached.promise;
  } catch (e: unknown) {
    cached.promise = null;
    cached.isMock = true;
    cached.conn = mongoose;
    logger.error({ err: e }, 'Error awaiting database connection');
  }

  return { conn: cached.conn, isMock: cached.isMock };
}

export function isUsingMock(): boolean {
  return cached.isMock;
}
