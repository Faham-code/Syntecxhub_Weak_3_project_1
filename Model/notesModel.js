import mongoose from "mongoose";
import User from "./userModel.js";

const noteschema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  content: {
    type: String,
    required: true
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  isDeleted: {
   type: Boolean,
   default: false
}
})
export default mongoose.model("Note", noteschema)