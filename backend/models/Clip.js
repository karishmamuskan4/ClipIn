import mongoose from "mongoose";

const clipSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    type: {
      type: String,
      enum: ["link", "text", "note"],
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      default: "General",
      trim: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    isShared: {
      type: Boolean,
      default: false,
    },
    shareId: {
      type: String,
      default: null,
    },
  },
  { timestamps: true },
);

export default mongoose.model("Clip", clipSchema);
