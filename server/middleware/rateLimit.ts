/**
 * Rate Limiting Middleware
 * Implements API rate limiting to prevent abuse
 * Per PRD: Rate limiting on all public endpoints
 */

interface RateLimitEntry {
  count: number;
  resetTime: number;
}

const rateLimitStore = new Map<string, RateLimitEntry>();

// Cleanup old entries every 5 minutes
setInterval(() => {
  const now = Date.now();
  for (const [key, entry] of rateLimitStore.entries()) {
    if (entry.resetTime < now) {
      rateLimitStore.delete(key);
    }
  }
}, 5 * 60 * 1000);

interface RateLimitOptions {
  windowMs?: number;      // Time window in milliseconds
  maxRequests?: number;   // Maximum requests per window
  message?: string;       // Error message
  keyGenerator?: (req: any) => string; // Custom key generator
}

/**
 * Creates a rate limiting middleware
 */
export function rateLimit(options: RateLimitOptions = {}) {
  const {
    windowMs = 15 * 60 * 1000, // 15 minutes default
    maxRequests = 100,          // 100 requests per window default
    message = 'Too many requests, please try again later.',
    keyGenerator = (req) => req.ip || req.connection?.remoteAddress || 'unknown'
  } = options;

  return (req: any, res: any, next: any) => {
    const key = keyGenerator(req);
    const now = Date.now();
    
    let entry = rateLimitStore.get(key);
    
    if (!entry || entry.resetTime < now) {
      // Create new entry
      entry = {
        count: 1,
        resetTime: now + windowMs
      };
      rateLimitStore.set(key, entry);
    } else {
      // Increment existing entry
      entry.count++;
    }

    // Set rate limit headers
    res.set('X-RateLimit-Limit', maxRequests.toString());
    res.set('X-RateLimit-Remaining', Math.max(0, maxRequests - entry.count).toString());
    res.set('X-RateLimit-Reset', new Date(entry.resetTime).toISOString());

    if (entry.count > maxRequests) {
      res.status(429).json({
        success: false,
        error: message,
        retryAfter: Math.ceil((entry.resetTime - now) / 1000)
      });
      return;
    }

    next();
  };
}

/**
 * Pre-configured rate limiters for different endpoints
 */

// General API rate limiter
export const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  maxRequests: 100,
  message: 'Too many requests from this IP, please try again after 15 minutes.'
});

// Strict rate limiter for AI endpoints
export const aiLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  maxRequests: 10,     // 10 requests per minute (per PRD: max 10 messages/minute)
  message: 'You are sending messages too quickly. Please wait a moment before trying again.'
});

// Contact form rate limiter
// More lenient in development, stricter in production
const isProduction = process.env.NODE_ENV === 'production';
export const contactLimiter = rateLimit({
  windowMs: isProduction ? 60 * 60 * 1000 : 60 * 1000, // 1 hour in prod, 1 minute in dev
  maxRequests: isProduction ? 5 : 100,                  // 5/hour in prod, 100/minute in dev
  message: 'Too many contact form submissions. Please try again later.'
});

export default rateLimit;
