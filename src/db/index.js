import { connect } from "mongoose";
import config from "../config/index.js";

export const connectDB = async () => {
    try {
        await connect(config.MONGO_URI);
        console.log("Connected to database");
    } catch (error) {
        console.log("Error on connecting to database: ", error);
        process.exit(1);
    }
};
