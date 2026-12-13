import "dotenv/config";
import mongoose from "mongoose";
import { app } from "./app.js";

const mongoURI = process.env.MONGODB_URI.replace(
  "USERNAME",
  process.env.MONGODB_USERNAME,
).replace("PASSWORD", process.env.MONGODB_PASSWORD);

const connectToDB = async () => {
  try {
    await mongoose.connect(`${mongoURI}/wish-list`);
    console.log("Server successfully connected to DB...");
  } catch (error) {
    console.log(`Error encountered tyring to connect to DB ${error}`);
  }
};

connectToDB();

const PORT = "8000";
app.listen(PORT, () => {
  console.log(`Listening for requests on port ${PORT}}`);
});
