import mongoose from "mongoose";

const songSchema = new mongoose.Schema(

  {
    title: {
      type: String,
      required: true
    },

    audioUrl: {
      type: String,
      required: true
    },

    coverImage: {
      type: String,
      default: ""
    },

    duration: {
      type: Number,
      default: 0
    },

    artist: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },

  // schema options
  {
    timestamps: true
  }

);

export default mongoose.model(
  "Song",
  songSchema
);