import mongoose from "mongoose";

const commentSchema = new mongoose.Schema(
  {
    content: {
      type: String,
      required: true,
    },
    createdBy: {
      type: mongoose.Types.ObjectId,
      ref: "User",
      required: true,
    },
    noteId: {
      type: mongoose.Types.ObjectId,
      ref: "Note",
      required: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

export const commentModel = mongoose.model("Comment", commentSchema);
