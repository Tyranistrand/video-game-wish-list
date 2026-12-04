import mongoose, { Schema } from "mongoose";

const gamesSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
  },
  storyline: {
    type: String,
    required: true,
    unique: false,
  },
  dateAdded: {
    type: Date,
    default: new Date().toISOString(),
  },
  currentPrice: {
    type: Schema.Types.Mixed,
    default: "No price available",
    validate: {
      validator: function (value) {
        return (
          typeof value !== String ||
          typeof value !== Number ||
          typeof value === NaN
        );
      },
      message: "Invalid data type",
    },
  },
  overallRating: {
    type: Number,
    required: true,
  },
  priceThreshold: {
    type: Number,
    required: true,
  },
});

export const Game = mongoose.model("Game", gamesSchema);
