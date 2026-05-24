import Note from "../Model/notesModel.js";

const verifyNoteOwner = async (req, res, next) => {

  try {

    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({
        message: "Note not found"
      });
    }

    // Correct field name
    if (note.owner.toString() !== req.user.id) {
      return res.status(403).json({
        message: "Access denied"
      });
    }

    req.note = note;

    next();

  } catch (error) {

    res.status(500).json({
      message: error.message
    });
  }
};

export default verifyNoteOwner;