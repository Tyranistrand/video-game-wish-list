import axios from "axios";
import { AppError } from "../utils/appError.js";

const requestPaths = Object.freeze({
  SEARCH: "Search",
  PRICE: "Prices",
});

//Request handler for multiple requests. May refactor this down the road
const nexardaRequestHandler = async (
  requestedEndpoint,
  gameIdentifier,
  next,
) => {
  let url = undefined;
  switch (requestedEndpoint) {
    case "Search":
      const formattedName = gameIdentifier.trim().replace(" ", "%20");
      url = `${process.env.NEXARDA_BASE_URL}search?type=games&q=${formattedName}`;
      break;
    case requestPaths.PRICE:
      url = `${process.env.NEXARDA_BASE_URL}prices?type=game&id=${gameIdentifier}}&currency=USD`;
      break;
    default:
      next(new AppError("Internal server error", 500));
  }
  const configuration = {
    method: "get",
    maxBodyLength: Infinity,
    url: url,
  };
  const response = await axios.request(configuration);
  if (url === undefined || !result.data.success) {
    next(new AppError(`Error processing request: ${result.data.message}`, 400));
  }
  return response.data;
};

export const getProductDetails = async (videoGameName, next) => {
  const response = await nexardaRequestHandler(
    requestPaths.SEARCH,
    videoGameName,
    next,
  );
  return response;
};

export const getProductPrice = async (videoGameID, next) => {
  const response = await nexardaRequestHandler(
    requestPaths.PRICE,
    videoGameID,
    next,
  );
  return response.data;
};
