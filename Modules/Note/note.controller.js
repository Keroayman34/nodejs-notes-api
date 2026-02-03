import { noteModel } from "../../Database/Models/note.model.js";

export const createNote = async (req, res) => {
  const noteData = {
    ...req.body,
    createdBy: req.authUser.id,
  };

  const note = await noteModel.create(noteData);

  res.status(201).json({
    message: "Note created successfully",
    note,
  });
};

export const getNotes = async (req, res) => {
  const notes = await noteModel
    .find({ createdBy: req.authUser.id })
    .populate("createdBy", "name email");

  res.status(200).json({
    count: notes.length,
    notes,
  });
};

export const deleteNote = async (req, res) => {
  const deleted = await noteModel.findOneAndDelete({
    _id: req.params.id,
    createdBy: req.authUser.id,
  });

  if (!deleted) {
    return res.status(404).json({
      message: "Note not found or not authorized",
    });
  }

  res.status(200).json({ message: "Note deleted" });
};
