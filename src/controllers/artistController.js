import userModel from "../Models/userSchema.js";
import songModel from "../Models/songSchema.js";

export const getArtistProfile = async (
  req,
  res
) => {

  try {

    const artistId = req.params.id;

    // find artist
    const artist = await userModel
      .findById(artistId)
      .select("-password");

    if (!artist) {
      return res.status(404).json({
        message: "Artist not found"
      });
    }

    // check role
    if (artist.role !== "artist") {
      return res.status(400).json({
        message: "This user is not an artist"
      });
    }

    // get artist songs
    const songs = await songModel.find({
      artist: artistId
    });

    return res.status(200).json({

      artist: {
        _id: artist._id,
        username: artist.username,
        bio: artist.bio,
        avatar: artist.avatar,
        followersCount:
          artist.followers.length,
        role: artist.role
      },

      songs

    });

  } catch (err) {

    return res.status(500).json({
      message: "Server error",
      error: err.message
    });

  }
};
export const getArtistSongs = async (
  req,
  res
) => {

  try {

    const artistId = req.params.id;

    // check artist exists
    const artist = await userModel.findById(
      artistId
    );

    if (!artist) {
      return res.status(404).json({
        message: "Artist not found"
      });
    }

    // verify role
    if (artist.role !== "artist") {
      return res.status(400).json({
        message: "User is not an artist"
      });
    }

    // fetch songs
    const songs = await songModel
      .find({
        artist: artistId
      })

      .populate(
        "artist",
        "username avatar"
      )

      .sort({
        createdAt: -1
      });

    return res.status(200).json({
      totalSongs: songs.length,
      songs
    });

  } catch (err) {

    return res.status(500).json({
      message: "Server error",
      error: err.message
    });

  }
};