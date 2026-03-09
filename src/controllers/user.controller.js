import User from "../models/user.model.js";
import { ApiError } from "../utils/apiError.js";
import { ApiResponse } from "../utils/apiResponse.js";
import crypto from 'node:crypto'


const registerUser = async (req, res) => {
  try {
    const { name, email, location, phone, passwordHash } = req.body;

    // latitude = location[1], longitude = location[0]

    if (!name || !email || !location)
      res.json({ message: "all feilds are required" });

    const user = await User.create({
      id: crypto.randomUUID(),
      name,
      email,
      phone,
      passwordHash,
      followers: req.body.followers || [],
      following: req.body.following || [],
      location,
    });

    res.status(201).json({ user, message: "success" });
  } catch (error) {
    console.log("ERROR REGISTERING");
    console.log(error);
  }
};

export { registerUser };
