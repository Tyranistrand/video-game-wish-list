import express from "express";
import { getWishList } from "../controllers/wishlistController.js";
import { protect } from "../controllers/authController.js";

export const wishlistRouter = express.Router();

wishlistRouter.route("/").get(protect, getWishList);

export default wishlistRouter;
