import { createClient } from "redis";
import config from "../config/index.js";

const redisClient = createClient({
    socket: {
        host: config.REDIS.REDIS_HOST,
        port: config.REDIS.REDIS_PORT,
    },
});

redisClient.on("error", (err) => {
    console.log("Error on connecting to Redis");
});

await redisClient.connect();

export default redisClient;
