import "dotenv/config";
import mongoose from "mongoose";

const mongoURI = process.env.MONGODB_URI.replace(
  "USERNAME",
  process.env.MONGODB_USERNAME,
).replace("PASSWORD", process.env.MONGODB_PASSWORD);

await mongoose
  .connect(`${mongoURI}/wish-list`)
  .then(() => {
    console.log("Successfully connected to DB...");
  })
  .catch((err) => {
    console.log(`Error encountered when connecting to DB: ${err}`);
  });
