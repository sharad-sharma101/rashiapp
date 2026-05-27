import pino from 'pino';

// Safely configure Pino to run on server and fallback on client
const isServer = typeof window === 'undefined';

export const logger = pino({
  level: process.env.LOG_LEVEL || 'info',
  browser: {
    asObject: true
  },
  // Pretty-printing is server-only and development-only
  transport: isServer && process.env.NODE_ENV !== 'production' ? {
    target: 'pino-pretty',
    options: {
      colorize: true,
      ignore: 'pid,hostname',
      translateTime: 'SYS:HH:MM:ss.l'
    }
  } : undefined
});
