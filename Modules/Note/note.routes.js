import express from "express";
import { createNote, deleteNote, getNotes } from "./note.controller.js";
import { verifyToken } from "../../Middleware/verifyToken.js";

const noteRouter = express.Router();

noteRouter.use(verifyToken);

noteRouter.post("/notes", createNote);
noteRouter.get("/notes", getNotes);
noteRouter.delete("/notes/:id", deleteNote);

export default noteRouter;
