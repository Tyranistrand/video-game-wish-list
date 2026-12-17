import express from "express";
import { getVideoGameByName } from "../controllers/gameController.js";

export const gamesRouter = express.Router();

gamesRouter.route("/:name").get(getVideoGameByName);

export default gamesRouter;
