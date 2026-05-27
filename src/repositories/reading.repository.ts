import { connectToDatabase, isUsingMock } from '../lib/db/connection';
import { Reading } from '../models/Reading';
import { logger } from '../lib/logger';
import { getDailyReadingText } from '../lib/astrology/engine';

// Mock storage
const mockReadings: Record<string, any> = {};

export async function getDailyReading(sign: string, dateStr: string) {
  await connectToDatabase();
  const cacheKey = `${sign}_${dateStr}`;

  if (isUsingMock()) {
    logger.debug(`getDailyReading: Mock fetching for ${cacheKey}`);
    if (mockReadings[cacheKey]) {
      return mockReadings[cacheKey];
    }
    
    // Generate mock score and text
    const text = getDailyReadingText(sign, 'Pisces'); // Default Moon Sign
    const newMock = {
      sign,
      date: dateStr,
      readingText: text,
      loveScore: Math.round(70 + ((sign.charCodeAt(0) + dateStr.charCodeAt(9)) % 30)),
      careerScore: Math.round(65 + ((sign.charCodeAt(1) + dateStr.charCodeAt(8)) % 35)),
      healthScore: Math.round(60 + ((sign.charCodeAt(2) + dateStr.charCodeAt(7)) % 40)),
      financeScore: Math.round(55 + ((sign.charCodeAt(3) + dateStr.charCodeAt(6)) % 45)),
      createdAt: new Date()
    };
    mockReadings[cacheKey] = newMock;
    return newMock;
  }

  logger.info(`getDailyReading: Fetching reading for ${cacheKey} from MongoDB`);
  let reading = await Reading.findOne({ sign, date: dateStr }).exec();
  
  if (!reading) {
    logger.info(`getDailyReading: Reading not found, generating new one for ${cacheKey}`);
    const text = getDailyReadingText(sign, 'Pisces');
    const newDoc = new Reading({
      sign,
      date: dateStr,
      readingText: text,
      loveScore: Math.round(70 + ((sign.charCodeAt(0) + dateStr.charCodeAt(9)) % 30)),
      careerScore: Math.round(65 + ((sign.charCodeAt(1) + dateStr.charCodeAt(8)) % 35)),
      healthScore: Math.round(60 + ((sign.charCodeAt(2) + dateStr.charCodeAt(7)) % 40)),
      financeScore: Math.round(55 + ((sign.charCodeAt(3) + dateStr.charCodeAt(6)) % 45))
    });
    reading = await newDoc.save();
  }
  
  return reading.toObject();
}
export default getDailyReading;
