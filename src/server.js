import dotenv from 'dotenv';
import app from "./app.js"
import { connectDB } from "./config/db.js"
import logger from './utils/logger.js';

dotenv.config();

const PORT = Number(process.env.PORT) || 3000;

let server;

const startServer = async () => {
    try {
        await connectDB();

        server = app.listen(PORT, () => {
            logger.info(`Server running on port ${PORT}`);
        })

    } catch (error) {
        logger.error({errr: error}, "Error starting server");
        process.exit(1);
    }
}

const shutdown = (signal) => {
    logger.info({signal}, "Shutting down server");
    try {
        server.close(() => {
        logger.info("Server closed");
        process.exit(0);
    })
    } catch (error) {
        logger.error({error}, "Error shutting down server");
        process.exit(1);
    }
}

process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);


startServer();