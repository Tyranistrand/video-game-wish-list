import "dotenv/config";
import express from "express";
import { usersRouter } from "./routes/usersRouter.js";
import { gamesRouter } from "./routes/gamesRouter.js";
import { wishlistRouter } from "./routes/wishlistRouter.js";
import { AppError } from "./utils/appError.js";
import { globalErrorHandler } from "./controllers/errorController.js";

export const app = express();

app.use(express.json());
app.use("/users", usersRouter);
app.use("/video-games", gamesRouter);
app.use("/wishlist", wishlistRouter);

app.all("/{*any}", (req, res, next) => {
  next(new AppError(`Can't find ${req.originalUrl} on this server!`, 404));
});

//Middleware error handling
app.use(globalErrorHandler);
