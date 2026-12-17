// import axios from "axios";
// import slugify from "slugify";
// import { Game } from "../models/gameModel.js";
// import { generalGameQuery } from "../utils/gameQueries.js";
// import { catchAsync } from "../utils/catchAsync.js";
import * as nexardaAPIHandler from "../handlers/nexardaAPIHandler.js";
import { AppError } from "../utils/appError.js";

// const tokenStorage = {
//   token: null,
//   expiration: 0,
// };

// const getAuthToken = async () => {
//   try {
//     const response = await axios.post(
//       `${process.env.AUTH_BASE_URL}?client_id=${process.env.CLIENT_ID}&client_secret=${process.env.CLIENT_SECRET}&grant_type=client_credentials`,
//     );
//     return response.data.access_token;
//   } catch (firstError) {
//     throw new Error("Error getting auth token", {
//       cause: firstError,
//     });
//   }
// };

// const capitalizeGameName = (videoGameName) => {
//   return videoGameName[0].toUpperCase() + videoGameName.slice(1);
// };

// export const getVideoGamesByName = catchAsync(async (req, res) => {
//   const videoGameName = capitalizeGameName(req.params.name);
//   if (tokenStorage.token === null) {
//     tokenStorage.token = await getAuthToken();
//   }
//   const data = generalGameQuery(videoGameName);
//   const config = {
//     method: "post",
//     maxBodyLength: Infinity,
//     url: "https://api.igdb.com/v4/games",
//     headers: {
//       "Client-ID": process.env.CLIENT_ID,
//       Authorization: `Bearer ${tokenStorage.token}`,
//     },
//     data: data,
//   };
//   const response = await axios.request(config);
//   if (response.status === 401) {
//     tokenStorage.token = await getAuthToken();
//   }
//   res.status(200).json({
//     message: "success",
//     data: response.data,
//   });
// });

// NEXARDA API implementation

export const getVideoGameByName = async (req, res, next) => {
  const result = await nexardaAPIHandler.getProductDetails(
    req.params.name,
    next,
  );
  res.status(200).json({
    status: "Success",
    data: result,
  });
};

export const getVideoGamePrice = async (req, res, next) => {
  const result = await nexardaAPIHandler.getProductPrice();
  console.log(result);
};
