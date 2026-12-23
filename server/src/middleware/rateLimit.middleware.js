const requests = new Map();

export function rateLimit(limit = 100, windowMs = 60000) {
  return function (req, res, next) {
    const ip = req.ip;
    const now = Date.now();

    if (!requests.has(ip)) {
      requests.set(ip, []);
    }

    const timestamps = requests.get(ip).filter(
      time => now - time < windowMs
    );

    timestamps.push(now);
    requests.set(ip, timestamps);

    if (timestamps.length > limit) {
      return res.status(429).json({
        error: "Too many requests. Please try again later."
      });
    }

    next();
  };
}
