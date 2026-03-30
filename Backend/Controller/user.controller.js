import { uploadOnCloudinary } from "../Config/cloudinary.js";
import User from "../models/user.model.js";
// import User from "../Models/user.model.js"
export const getCurrentUser = async (req, res) => {
  try {
    let id = req.userId;
    // console.log(id)
    const user = await User.findById(id).select("-password");
    if (!user) {
      return res.status(400).json({ message: "No user found! " });
    }
    return res.status(200).json(user);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Get current user error" });
  }
};
export const updateProfile = async (req, res) => {
  try {
    let {
      firstName,
      lastName,
      userName,
      email,
      headline,

      location,
      gender,
    } = req.body;
    let skills = req.body.skills ? JSON.parse(req.body.skills) : [];
    let education = req.body.education ? JSON.parse(req.body.education) : [];
    let experience = req.body.experience ? JSON.parse(req.body.experience) : [];

    let profileImage;
    let coverImage;
    if (req.files && req.files.profileImage) {
      profileImage = await uploadOnCloudinary(req.files.profileImage[0].path);
    }

    if (req.files && req.files.coverImage) {
      coverImage = await uploadOnCloudinary(req.files.coverImage[0].path);
    }
    let updateData = {
      firstName,
      lastName,
      userName,
      email,
      headline,
      skills,
      education,
      location,
      gender,
      experience,
    };

    if (profileImage) updateData.profileImage = profileImage;
    if (coverImage) updateData.coverImage = coverImage;

    let user = await User.findByIdAndUpdate(req.userId, updateData, {
      new: true,
      runValidators: true
    }).select("-password");

    // if no new profile/cover uploaded, keep existing values
    if (!profileImage) updateData.profileImage = user.profileImage;
    if (!coverImage) updateData.coverImage = user.coverImage;

    return res.status(200).json(user);
    return res.status(200).json(user);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Upload server error" });
  }
};
