import { commentModel } from "../../Database/Models/comment.model.js";

const createComment = async (req, res) => {
  const { content, noteId } = req.body;

  const comment = await commentModel.create({
    content,
    noteId,
    createdBy: req.user._id,
  });

  res.status(201).json({ message: "Comment created", data: comment });
};

const getCommentsByNote = async (req, res) => {
  const { noteId } = req.params;

  const comments = await commentModel
    .find({ noteId })
    .populate("createdBy", "name email");

  res.status(200).json({ message: "Success", data: comments });
};

const deleteComment = async (req, res) => {
  const { id } = req.params;

  const deletedComment = await commentModel.findOneAndDelete({
    _id: id,
    createdBy: req.user._id,
  });

  if (!deletedComment) {
    return res
      .status(404)
      .json({ message: "Comment not found or you are not the owner" });
  }

  res.status(200).json({ message: "Comment deleted", data: deletedComment });
};

export { createComment, getCommentsByNote, deleteComment };
