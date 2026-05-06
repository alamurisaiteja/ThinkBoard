import Note from "../models/Note.js";

export async function getAllNotes(req, res) {
  try {
    const notes = await Note.find().sort({createdAt: -1});//  newest first 
    res.status(200).json(notes);
  } catch (error) {
    console.log("error in getAllNotes controller", error);
    res.status(500).json({ message: "internal server error" });
  }
}
export const getAllNotesById = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);  
    if (!note) return res.status(404).json({ message: "Note not found" });
    res.status(200).json(note);
  } catch (error) {
    console.log("error in getAllNotes2 controller", error);
    res.status(500).json({ message: "internal server error" });
  }
};

export async function createNotes(req, res) { 
  try {
    const { title, content } = req.body;
    const note = new Note({ title, content });
    const newNote = await note.save();
    res.status(201).json(newNote);
    // res.status(201).json({message: "Note is created successfully"});
  } catch (error) {
    console.log("error in createNotes controller", error);
    res.status(500).json({ message: "internal server error" });
  }
}

export async function updateNotes(req, res) {
  try {
    const { title, content } = req.body;
    const updatedNote = await Note.findByIdAndUpdate(
      req.params.id,
      { title, content },
      { new: true },
    );
    if (!updatedNote)
      return res.status(404).json({ message: "Note not found" });
    res.status(200).json(updatedNote);
  } catch (error) {
    console.log("error in updateNotes controller", error);
    res.status(500).json({ message: "internal server error" });
  }
}
export async function deleteNotes(req, res) {
  try {
    const deleteNote = await Note.findByIdAndDelete(req.params.id);
    if (!deleteNote)
      return res.status(404).json({ message: "Note not found " });
    res.status(200).json({ message: "Note deleted successfully" });
  } catch (error) {
    console.log("error in deleteNotes controller", error);
    res.status(500).json({ message: "internal server error" });
  }
}
