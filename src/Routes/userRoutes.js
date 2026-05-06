import express from "express";

import {
  getProfile,
  updateProfile,
  followUser,
  unfollowUser,
  getFollowers,
  getFollowing
} from "../controllers/userController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();


// GET user profile
router.get(
  "/profile",
  protect,
  getProfile
);


// UPDATE user profile
router.put(
  "/profile",
  protect,
  updateProfile
);


// FOLLOW user
router.put(
  "/follow/:id",
  protect,
  followUser
);


// UNFOLLOW user
router.put(
  "/unfollow/:id",
  protect,
  unfollowUser
);


// GET followers list
router.get(
  "/followers/:id",
  getFollowers
);


// GET following list
router.get(
  "/following/:id",
  getFollowing
);


export default router;