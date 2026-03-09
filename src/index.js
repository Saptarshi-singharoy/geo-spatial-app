import app from "./app.js";
import dotenv from "dotenv";
import mongoose from "mongoose";
import http from "http";
import { initializeWebSocket } from "./services/websocket.js";
import "./models/book.model.js";

dotenv.config();

const server = http.createServer(app);
initializeWebSocket(server);


(async () => {
  try {
      mongoose.connect(
      process.env.MONGO_URL,
      { serverSelectionTimeoutMS: 5000, retryWrites: true },
    );
    console.log(`Mongo DB server connected with host`);
    
    server.listen(process.env.PORT, () => {
      console.log("Server Running at PORT ", process.env.PORT);
    });
  } catch (error) {
    console.log("Failed to connect to database", error);
  }
})();
