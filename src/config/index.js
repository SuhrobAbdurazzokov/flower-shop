import { config } from "dotenv";

config();

export default {
    PORT: process.env.PORT,

    MONGO_URI: process.env.MONGO_URI,

    ADMIN: {
        SUPERADMIN_USERNAME: process.env.SUPERADMIN_USERNAME,
        SUPERADMIN_PASSWORD: process.env.SUPERADMIN_PASSWORD,
        SUPERADMIN_EMAIL: process.env.SUPERADMIN_EMAIL,
    },

    TOKEN: {
        ACCESS_TOKEN_KEY: process.env.ACCESS_TOKEN_KEY,
        ACCESS_TOKEN_TIME: process.env.ACCESS_TOKEN_TIME,
        REFRESH_TOKEN_KEY: process.env.REFRESH_TOKEN_KEY,
        REFRESH_TOKEN_TIME: process.env.REFRESH_TOKEN_TIME,
    },

    MAIL: {
        MAIL_HOST: process.env.MAIL_HOST,
        MAIL_PORT: process.env.MAIL_PORT,
        MAIL_USER: process.env.MAIL_USER,
        MAIL_PASS: process.env.MAIL_PASS,
    },

    REDIS: {
        REDIS_HOST: process.env.REDIS_HOST,
        REDIS_PORT: process.env.REDIS_PORT,
    },

    CONFIRM_PASSWORD_URL: process.env.CONFIRM_PASSWORD_URL,
    CRYPTO_SECRET_KEY: process.env.CRYPTO_SECRET_KEY,
};
