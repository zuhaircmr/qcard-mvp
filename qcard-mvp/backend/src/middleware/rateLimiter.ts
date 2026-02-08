import { RateLimiterRedis, RateLimiterMemory } from 'rate-limiter-flexible';
import { Request, Response, NextFunction } from 'express';

// Use memory store for MVP (replace with Redis in production)
const rateLimiter = new RateLimiterMemory({
  keyType: 'string',
  points: 100, // Number of requests
  duration: 60, // Per 60 seconds
});

const authRateLimiter = new RateLimiterMemory({
  keyType: 'string', 
  points: 5, // Number of login attempts
  duration: 60 * 15, // Per 15 minutes
});

export const rateLimiterMiddleware = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const key = req.ip || 'anonymous';
    await rateLimiter.consume(key);
    next();
  } catch (error) {
    res.status(429).json({
      error: 'Too many requests',
      retryAfter: Math.round((error as any).msBeforeNext / 1000)
    });
  }
};

export const authRateLimiterMiddleware = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const key = req.ip || 'anonymous';
    await authRateLimiter.consume(key);
    next();
  } catch (error) {
    res.status(429).json({
      error: 'Too many authentication attempts. Please try again later.',
      retryAfter: Math.round((error as any).msBeforeNext / 1000)
    });
  }
};

export { rateLimiterMiddleware as rateLimiter };