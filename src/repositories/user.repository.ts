import { connectToDatabase, isUsingMock } from '../lib/db/connection';
import { User } from '../models/User';
import { logger } from '../lib/logger';

// In-Memory mock storage for local-only execution
// We initialize it with a default user "Arjun Sharma" so the dashboard is pre-populated
const mockUsers: Record<string, any> = {
  'arjun_sharma': {
    _id: 'arjun_sharma',
    id: 'arjun_sharma',
    name: 'Arjun Sharma',
    birthDate: '1994-11-12',
    birthTime: '06:42',
    birthPlace: 'Mumbai',
    sunSign: 'Scorpio',
    moonSign: 'Pisces',
    risingSign: 'Leo',
    isPremium: false,
    createdAt: new Date(),
    updatedAt: new Date()
  }
};

export async function createUser(userData: {
  name: string;
  birthDate: string;
  birthTime: string;
  birthPlace: string;
  sunSign: string;
  moonSign: string;
  risingSign: string;
}) {
  await connectToDatabase();
  
  if (isUsingMock()) {
    logger.debug('createUser: Running in mock mode');
    const mockId = 'user_' + Date.now();
    const newUser = {
      _id: mockId,
      id: mockId,
      ...userData,
      isPremium: false,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    mockUsers[mockId] = newUser;
    return newUser;
  }
  
  logger.info(`createUser: Saving user ${userData.name} to MongoDB`);
  const user = new User(userData);
  const saved = await user.save();
  return saved.toObject();
}

export async function getUserById(id: string) {
  await connectToDatabase();
  
  if (isUsingMock()) {
    logger.debug(`getUserById: Running in mock mode for ID ${id}`);
    return mockUsers[id] || null;
  }
  
  logger.info(`getUserById: Fetching user ${id} from MongoDB`);
  const doc = await User.findById(id).exec();
  return doc ? doc.toObject() : null;
}

export async function updateUserPremiumStatus(id: string, isPremium: boolean) {
  await connectToDatabase();
  
  if (isUsingMock()) {
    logger.debug(`updateUserPremiumStatus: Running in mock mode for ID ${id} -> ${isPremium}`);
    if (mockUsers[id]) {
      mockUsers[id].isPremium = isPremium;
      mockUsers[id].updatedAt = new Date();
      return mockUsers[id];
    }
    return null;
  }
  
  logger.info(`updateUserPremiumStatus: Updating user ${id} premium status in MongoDB to ${isPremium}`);
  const doc = await User.findByIdAndUpdate(id, { isPremium }, { new: true }).exec();
  return doc ? doc.toObject() : null;
}
