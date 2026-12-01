import { Decimal128, Double, Int32 } from "mongodb";
import mongoose from "mongoose";

const gamesSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
  },
  summary: {
    type: String,
    required: true,
    unique: false,
  },
  dateAdded: {
    type: Date,
    default: new Date().toISOString(),
  },
  currentPrice: {
    type: Number,
    required: false,
    default: null,
  },
  overallRating: {
    type: Int32,
    required: true,
  },
});

export const Game = mongoose.model("Game", gamesSchema);
