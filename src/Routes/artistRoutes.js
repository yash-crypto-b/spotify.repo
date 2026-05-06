import express from "express";

import {
  getArtistProfile,
  getArtistSongs
} from "../controllers/artistController.js";

const router = express.Router();


// GET artist profile
router.get(
  "/:id",
  getArtistProfile
);


// GET artist uploaded songs
router.get(
  "/:id/songs",
  getArtistSongs
);


export default router;