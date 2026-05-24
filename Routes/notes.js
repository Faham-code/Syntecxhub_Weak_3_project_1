import express from "express";
import { getNotes, createNotes, getnotesbyid, updateNotes, deleteNotes } from "../Controllers/notesControllers.js";
import auth from "../Middleware/authmiddleware.js";
import verifyNoteOwner from "../Middleware/acess.js";

const router = express.Router();

router.post ("/", auth, createNotes);
router.get ("/", auth, getNotes);
router.get ("/:id", auth, verifyNoteOwner, getnotesbyid);
router.put ("/:id", auth, verifyNoteOwner, updateNotes);
router.delete("/:id", auth, verifyNoteOwner, deleteNotes);

export default router;