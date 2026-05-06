import userModel from "../Models/userSchema.js";


// GET PROFILE
export const getProfile = async (req, res) => {

  try {

    const userId = req.user.id;

    const user = await userModel
      .findById(userId)
      .select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    return res.status(200).json({
      message: "Profile fetched successfully",
      user
    });

  } catch (err) {

    return res.status(500).json({
      message: "Server error",
      error: err.message
    });

  }
};


// UPDATE PROFILE
export const updateProfile = async (
  req,
  res
) => {

  try {

    const userId = req.user.id;

    const {
      username,
      bio,
      avatar
    } = req.body;

    const user = await userModel.findById(
      userId
    );

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    // update fields
    if (username !== undefined) {
      user.username = username;
    }

    if (bio !== undefined) {
      user.bio = bio;
    }

    if (avatar !== undefined) {
      user.avatar = avatar;
    }

    await user.save();

    return res.status(200).json({
      message: "Profile updated successfully",

      user: {
        _id: user._id,
        email: user.email,
        role: user.role,
        username: user.username,
        bio: user.bio,
        avatar: user.avatar
      }
    });

  } catch (err) {

    return res.status(500).json({
      message: "Server error",
      error: err.message
    });

  }
};


// FOLLOW USER
export const followUser = async (
  req,
  res
) => {

  try {

    const currentUserId = req.user.id;

    const targetUserId = req.params.id;

    // cannot follow yourself
    if (currentUserId === targetUserId) {
      return res.status(400).json({
        message: "You cannot follow yourself"
      });
    }

    const currentUser =
      await userModel.findById(currentUserId);

    const targetUser =
      await userModel.findById(targetUserId);

    if (!targetUser) {
      return res.status(404).json({
        message: "Target user not found"
      });
    }

    // already following
    if (
      currentUser.following.includes(
        targetUserId
      )
    ) {
      return res.status(400).json({
        message: "Already following this user"
      });
    }

    // add following
    currentUser.following.push(
      targetUserId
    );

    // add follower
    targetUser.followers.push(
      currentUserId
    );

    await currentUser.save();
    await targetUser.save();

    return res.status(200).json({
      message: "User followed successfully"
    });

  } catch (err) {

    return res.status(500).json({
      message: "Server error",
      error: err.message
    });

  }
};


// UNFOLLOW USER
export const unfollowUser = async (
  req,
  res
) => {

  try {

    const currentUserId = req.user.id;

    const targetUserId = req.params.id;

    const currentUser =
      await userModel.findById(currentUserId);

    const targetUser =
      await userModel.findById(targetUserId);

    if (!targetUser) {
      return res.status(404).json({
        message: "Target user not found"
      });
    }

    // remove following
    currentUser.following =
      currentUser.following.filter(
        (id) =>
          id.toString() !== targetUserId
      );

    // remove follower
    targetUser.followers =
      targetUser.followers.filter(
        (id) =>
          id.toString() !== currentUserId
      );

    await currentUser.save();
    await targetUser.save();

    return res.status(200).json({
      message:
        "User unfollowed successfully"
    });

  } catch (err) {

    return res.status(500).json({
      message: "Server error",
      error: err.message
    });

  }
};


// GET FOLLOWERS
export const getFollowers = async (
  req,
  res
) => {

  try {

    const userId = req.params.id;

    const user = await userModel
      .findById(userId)
      .populate(
        "followers",
        "username email avatar role"
      );

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    return res.status(200).json({
      count: user.followers.length,
      followers: user.followers
    });

  } catch (err) {

    return res.status(500).json({
      message: "Server error",
      error: err.message
    });

  }
};


// GET FOLLOWING
export const getFollowing = async (
  req,
  res
) => {

  try {

    const userId = req.params.id;

    const user = await userModel
      .findById(userId)
      .populate(
        "following",
        "username email avatar role"
      );

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    return res.status(200).json({
      count: user.following.length,
      following: user.following
    });

  } catch (err) {

    return res.status(500).json({
      message: "Server error",
      error: err.message
    });

  }
};