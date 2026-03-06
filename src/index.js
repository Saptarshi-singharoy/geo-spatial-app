import app from "./app.js";
import dotenv from "dotenv";
import mongoose from "mongoose";
import http from "http";
import { initializeWebSocket } from "./services/websocket.js";
import {MongoClient} from 'mongodb'

dotenv.config();

const server = http.createServer(app);
initializeWebSocket(server);

(async () => {
  try {
        const connectionInstance = mongoose.connect(
      process.env.MONGO_URL,
      { serverSelectionTimeoutMS: 5000, retryWrites: true },
    );
    console.log(`Mongo DB server connected with host`);
    server.listen(process.env.PORT, () => {
      console.log("Server Running at PORT ", process.env.PORT);
      console.log("Mongo instance: ", Promise.resolve(connectionInstance));
    });
  } catch (error) {
    console.log("Failed to connect to database", error);
  }
})();
