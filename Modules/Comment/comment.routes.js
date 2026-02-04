import express from "express";
import {
  createComment,
  getCommentsByNote,
  deleteComment,
} from "./comment.controller.js";
import { verifyToken } from "../../Middleware/verifyToken.js";

const commentRouter = express.Router();

commentRouter.use(verifyToken);

commentRouter.post("/comments", createComment);

commentRouter.get("/notes/:noteId/comments", getCommentsByNote);

commentRouter.delete("/comments/:id", deleteComment);

export default commentRouter;
