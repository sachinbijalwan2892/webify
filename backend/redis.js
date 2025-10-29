const redis = require('redis');


const redisClient = redis.createClient({
    url: 'redis://:9rcTbbFYZFzRG6pKcH4Qel6dHlcsvBZ8@redis-17934.crce179.ap-south-1-1.ec2.redns.redis-cloud.com:17934'
});

redisClient.on('error', (err) => console.log('Redis Client Error', err));

(async () => {
    await redisClient.connect();
    console.log('✅ Connected to Redis Cloud!');
})();

module.exports = redisClient;
