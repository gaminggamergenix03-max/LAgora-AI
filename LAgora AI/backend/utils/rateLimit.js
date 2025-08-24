import rateLimit from 'express-rate-limit';
export const limiter = rateLimit({
  windowMs: 60 * 1000,
  max: Number(process.env.RATE_LIMIT_PER_MIN || 90),
  standardHeaders: true,
  legacyHeaders: false
});
