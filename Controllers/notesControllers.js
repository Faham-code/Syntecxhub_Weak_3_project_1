import Notes from "../Model/notesModel.js";

export const createNotes = async (req, res) => {
  const { title, content } = req.body;

  try {
    const newNotes = new Notes({
      title,
      content,
      owner: req.user.id
    })
    await newNotes.save();
    res.status(201).json({ message: "Notes created successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getNotes = async (req, res) => {
  try {
    const notes = await Notes.find({
      owner: req.user.id,
      isDeleted: false
    })
      .populate("owner", "name email");
    res.status(200).json(notes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getnotesbyid = async (req, res) => {
  const { id } = req.params;
  try {
    const notes = await Notes.findOne({
      _id: id,
      owner: req.user.id,
      isDeleted: false
    }).populate("owner", "name email");
    if (!notes) {
      return res.status(404).json({ message: "Notes not found" });
    }
    res.status(200).json(notes);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

 export const updateNotes = async (req, res) => {
  const { id } = req.params;
  const { title, content } = req.body;

  try {
    const upadateNotes = await Notes.findOneAndUpdate(
      {
        _id: id,
        owner: req.user.id,
        isDeleted: false
      },
      { title, content },
      { new: true }
    );
    if (!upadateNotes) {
      return res.status(404).json({ message: "Notes not found" });
    }
    res.status(200).json(upadateNotes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteNotes = async (req, res) => {
  const { id } = req.params;

  try {
    const deletedNotes = await Notes.findOneAndDelete({
      _id: id,
      owner: req.user.id,
    },{
      isDeleted: true
    },{
      new: true
    });
    if (!deletedNotes) {
      return res.status(404).json({ message: "Notes not found" });
    }
    res.status(200).json({ message: "Notes deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};