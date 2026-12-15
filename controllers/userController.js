import { User } from "../models/userModel.js";
import { globalErrorHandler } from "./errorController.js";
import { catchAsync } from "../utils/catchAsync.js";
import { AppError } from "../utils/appError.js";

export const getUsers = catchAsync(async (req, res, next) => {
  const users = await User.find({});
  res.status(200).json({
    message: "success",
    data: users,
  });
});

export const getUser = catchAsync(async (req, res, next) => {
  const user = await User.findById(req.params.id);
  if (!user) {
    return next(new AppError("User not found", 404));
  }
  res.status(200).json({
    status: "Success",
    message: user,
  });
});

export const deleteUser = catchAsync(async (req, res, next) => {
  await User.findByIdAndDelete(req.user.id);
  res.status(200).json({
    status: "Success!",
    data: null,
  });
});
