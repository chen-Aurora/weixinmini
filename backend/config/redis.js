const redis = require('redis');

let redisClient = null;

const connectRedis = async () => {
  try {
    redisClient = redis.createClient({
      socket: {
        host: process.env.REDIS_HOST,
        port: parseInt(process.env.REDIS_PORT),
      },
    });

    redisClient.on('error', (err) => {
      console.error('Redis Client Error:', err.message);
    });

    await redisClient.connect();
    console.log('Redis Connected');
    return redisClient;
  } catch (error) {
    console.error(`Redis Connection Error: ${error.message}`);
    redisClient = null;
    return null;
  }
};

const getRedisClient = () => redisClient;

module.exports = { connectRedis, getRedisClient };
