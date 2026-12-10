import { User } from "../models/userModel.js";
import { Game } from "../models/gameModel.js";
import slugify from "slugify";
import axios from "axios";

const getFormattedVideoGameName = (videoGameName) => {
  if (videoGameName.includes(":")) {
    videoGameName = videoGameName.replace(":", "");
  }
  const formattedName = slugify(videoGameName, {
    lower: true,
    trim: true,
  });
  return formattedName;
};

export const getWishList = async (req, res) => {
  //TODO: Get the signed in user's wishlist
  try {
    const user = await User.findById(req.user.id);
    res.status(200).json({
      status: "Success",
      wishlist: user.wishlist,
    });
  } catch (error) {
    res.status(404).json({
      status: "Failure",
      message: "Resource not found",
    });
  }
};

export const addVideoGameToWishlist = async (req, res) => {
  const videoGameName = getFormattedVideoGameName(req.body.name);
  try {
    const config = {
      method: "get",
      maxBodyLength: Infinity,
      url: `https://api.gg.deals/v1/prices/by-slug/?slugs=${videoGameName}&key=${process.env.DEALS_API_KEY}&region=us`,
    };
    const response = await axios.request(config);

    const currentPrice =
      response.data.data[videoGameName]?.prices.currentRetail;

    const game = await Game.create({
      name: req.body.name,
      userID: req.user.id,
      storyline: req.body.storyline,
      overallRating: req.body.overallRating,
      currentPrice: currentPrice,
      priceThreshold: req.body.priceThreshold,
    });

    await User.updateOne(
      { _id: req.user.id },
      {
        $push: {
          wishlist: {
            game,
          },
        },
      },
    );

    res.status(200).json({
      status: "Success. Game added!",
      data: game,
    });
  } catch (error) {
    res.status(400).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

export const deleteVideoGame = async (req, res) => {
  try {
    //TODO THIS PART
    // await User.updateOne(
    //   { _id: req.user.id },
    //   {
    //     $pull: {
    //       wishlist: {
    //         _id: req.params.id,
    //       },
    //     },
    //   },
    // );

    res.status(200).json({
      status: "Success",
      message: "Delete resource",
      data: null,
    });
  } catch (error) {
    res.status(404).json({
      status: "Failure",
      message: "Could not find game to delete",
    });
  }
};
