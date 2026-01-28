const cache = {};
const CACHE_TTL = 60 * 1000; // 60 seconds

const cacheMiddleware = (req, res, next) => {
  const key = req.originalUrl;

  if (cache[key] && cache[key].expiry > Date.now()) {
    return res.status(200).json({
      fromCache: true,
      ...cache[key].data
    });
  }

  const originalJson = res.json.bind(res);

  res.json = (body) => {
    cache[key] = {
      data: body,
      expiry: Date.now() + CACHE_TTL
    };
    return originalJson(body);
  };

  next();
};

module.exports = cacheMiddleware;
