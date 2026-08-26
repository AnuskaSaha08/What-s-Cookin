import { LRUCache } from "lru-cache";

// Simple in-memory token bucket/rate limiter using LRU Cache
// Note: In a serverless/edge environment (like Vercel), this cache might be reset on each cold start.
// For production with strict limits, consider a Redis-based solution like Upstash.

const rateLimitCache = new LRUCache({
  max: 500, // Maximum number of IPs to track
  ttl: 60 * 1000, // 1 minute window
});

export const checkRateLimit = (ip, limit = 10) => {
  const currentUsage = rateLimitCache.get(ip) || 0;
  
  if (currentUsage >= limit) {
    return false; // Rate limit exceeded
  }
  
  rateLimitCache.set(ip, currentUsage + 1);
  return true; // OK
};

// Helper to get client IP from Next.js request
export const getClientIp = (request) => {
  const forwardedFor = request.headers.get('x-forwarded-for');
  if (forwardedFor) {
    return forwardedFor.split(',')[0].trim();
  }
  // Fallback for local dev or when header is missing
  return '127.0.0.1';
};
