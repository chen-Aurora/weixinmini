require('dotenv').config();

module.exports = {
  port: parseInt(process.env.PORT) || 3000,
  mongodbUri: process.env.MONGODB_URI,
  redisHost: process.env.REDIS_HOST || 'localhost',
  redisPort: parseInt(process.env.REDIS_PORT) || 6379,
  aiApiKey: process.env.AI_API_KEY,
  aiApiUrl: process.env.AI_API_URL,
  aiModel: process.env.AI_MODEL || 'qwen-plus',
  cacheExpireTime: 3600,
  requestTimeout: 30000,
};
