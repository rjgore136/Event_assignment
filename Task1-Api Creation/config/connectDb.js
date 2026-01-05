import { MongoClient } from "mongodb";
import dotenv from "dotenv";
import APIError from "./ApiError.js";
dotenv.config();

const client = new MongoClient(process.env.MONGO_URL);
let eventDb;

export const connectDB = async (url) => {
  try {
    await client.connect();
    console.log("Connected to db successfully.");
    eventDb = client.db("eventDb");
    return;
  } catch (error) {
    console.log("Error while connecting to db:", error.message);
  }
};

export const getDb = () => {
  if (!eventDb) {
    throw new APIError("Database not initialized yet!", 400);
  }
  return eventDb;
};
