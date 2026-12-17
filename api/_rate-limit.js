/* ============================================================
   Simple in-memory rate limiter for serverless functions
   Uses IP-based tracking with sliding window
   ============================================================ */

const rateLimitStore = new Map();

function getClientIp(req) {
  // Try various headers for IP (Vercel provides x-forwarded-for)
  const forwarded = req.headers['x-forwarded-for'];
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return req.headers['x-real-ip'] || 'unknown';
}

function checkRateLimit(req, res, options = {}) {
  const {
    windowMs = 60 * 1000, // 1 minute window
    maxRequests = 10      // 10 requests per window
  } = options;

  const ip = getClientIp(req);
  const now = Date.now();
  const windowStart = now - windowMs;

  // Clean up old entries periodically
  if (rateLimitStore.size > 10000) {
    for (const [key, data] of rateLimitStore.entries()) {
      if (data.timestamp < windowStart) {
        rateLimitStore.delete(key);
      }
    }
  }

  const key = `${ip}:${req.path || req.url}`;
  const record = rateLimitStore.get(key) || { count: 0, timestamp: now };

  // Reset if window expired
  if (record.timestamp < windowStart) {
    record.count = 0;
    record.timestamp = now;
  }

  record.count++;
  rateLimitStore.set(key, record);

  // Check if limit exceeded
  if (record.count > maxRequests) {
    res.statusCode = 429;
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Retry-After', Math.ceil(windowMs / 1000));
    res.end(JSON.stringify({
      ok: false,
      error: 'Too many requests. Please try again later.'
    }));
    return false; // Rate limit exceeded
  }

  // Add rate limit headers
  res.setHeader('X-RateLimit-Limit', maxRequests);
  res.setHeader('X-RateLimit-Remaining', Math.max(0, maxRequests - record.count));
  res.setHeader('X-RateLimit-Reset', new Date(record.timestamp + windowMs).toISOString());

  return true; // Request allowed
}

module.exports = { checkRateLimit };
