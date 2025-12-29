import mongoose from "mongoose";

const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      maxLength: 100,
    },
    content: {
      type: String,
      required: true,
      maxLength: 100,
    },
  },
  { timeseries: true }
);

const Note = mongoose.model("Note", noteSchema);

export default Note;
