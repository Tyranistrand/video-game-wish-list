import "dotenv/config";
import express from "express";
import { usersRouter } from "./routes/usersRouter.js";
import { gamesRouter } from "./routes/gamesRouter.js";
import { wishlistRouter } from "./routes/wishlistRouter.js";
import { AppError } from "./utils/appError.js";

const app = express();

app.use(express.json());
app.use("/users", usersRouter);
app.use("/video-games", gamesRouter);
app.use("/wishlist", wishlistRouter);

app.all("/{*any}", (req, res, next) => {
  next(new AppError(`Can't find ${req.originalUrl} on this server!`, 404));
});

//Middleware error handling
app.use((error, req, res, next) => {
  error.statusCode = error.statusCode || 500;
  error.status = error.status || "error";
  res.status(error.statusCode).json({
    status: error.status,
    message: error.message,
  });
});

app.listen("8000", () => {
  console.log("Listening for requests on port 8000");
});
