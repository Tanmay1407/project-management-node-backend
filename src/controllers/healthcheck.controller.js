import { ApiResponse } from "../utils/api-response.js";
import { asyncHandler } from "../utils/async-handler.js";

/*
const healthCheck = (req,res) => {
    try {
        res.status(200).json(new ApiResponse(200,{message: "Server is Healthy & Running"}));
    } catch (error) {
        console.error("healthCheck controller error", error)
    }
}
*/

// Better Approach
const healthCheck = asyncHandler(async (req, res) => {
  res
    .status(200)
    .json(new ApiResponse(200, { message: "Server is Healthy & Running" }));
});

export { healthCheck };
