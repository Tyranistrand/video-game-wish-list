import express from "express";
import {
  addVideoGameToWishlist,
  getWishList,
} from "../controllers/wishlistController.js";
import { protect } from "../controllers/authController.js";

export const wishlistRouter = express.Router();

wishlistRouter
  .route("/")
  .get(protect, getWishList)
  .post(protect, addVideoGameToWishlist);

export default wishlistRouter;
