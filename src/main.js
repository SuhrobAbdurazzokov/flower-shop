import express from "express";
import config from "./config/index.js";
import { connectDB } from "./db/index.js";
import { globalError } from "./error/globalError.js";
import expressWinston from "express-winston";
import logger from "./helpers/log/logger.js";
import router from "./routes/index.js";

const app = express();

const PORT = config.PORT;

app.use(express.json());

await connectDB();

app.use("/api", router);

app.use(globalError);

app.use(
    expressWinston.errorLogger({
        winstonInstance: logger,
    })
);

app.listen(PORT, () => console.log("Server running on port: ", PORT));
