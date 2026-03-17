import { ApiError } from "../utils/apiError.js";
import { ApiResponse } from "../utils/apiResponse.js";

const addBookByUserId = async (req, res) => {
  console.log("API TRIGGERED!!!");

  try {
    // const { title, author, genre, description } = req.body;
    const body = req.body;
    const files = req.files;
    console.log("BODY", body);
    console.log("files", files);

    if (!body)
      return res
        .status(400)
        .json(new ApiError(400, "Latitude and longitude are required"));

    res.status(200).json(new ApiResponse(200, body, "book added"));
  } catch (error) {
    res.json({ error });
  }
};

export { addBookByUserId };
