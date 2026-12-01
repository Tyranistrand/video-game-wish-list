import { User } from "../models/userModel.js";
import { Game } from "../models/gameModel.js";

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
  const videoGameName = getFormattedVideoGameName(req.body.videoGameName);
  try {
    const config = {
      method: "get",
      maxBodyLength: Infinity,
      url: `https://api.gg.deals/v1/prices/by-slug/?slugs=${videoGameName}&key=${process.env.DEALS_API_KEY}&region=us`,
    };
    const response = await axios.request(config);

    //TODO: Add better logic dealing with null titles
    let name = "";
    let currentPrice = "";

    if (response.data.data[videoGameName] === null) {
      throw new Error("No deals for this title. Add to wishlist? ");
    } else {
      name = response.data.data[videoGameName].title;
      currentPrice = parseFloat(
        response.data.data[videoGameName].prices.currentRetail.toFixed(2),
      );
    }

    //TODO - Add data to meet Game Schema's requirements
    const game = await Game.create({
      name: name,
      summary: req.body.summary,
      overallRating: req.body.overallRating,
      currentPrice: currentPrice,
    });

    res.status(200).json({
      data: game,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};
