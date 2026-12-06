import express from "express";
import {
  deleteUser,
  getUser,
  getUsers,
} from "../controllers/userController.js";
import { login, signup } from "../controllers/authController.js";
import { protect } from "../controllers/authController.js";

export const usersRouter = express.Router();

usersRouter.route("/").get(getUsers);
usersRouter.route("/:id").get(getUser);
usersRouter.route("/signup").post(signup);
usersRouter.route("/login").post(login);
usersRouter.route("/delete").delete(protect, deleteUser);

export default usersRouter;
