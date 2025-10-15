const mongoose = require("mongoose");

const NoteSchema = new mongoose.Schema({
    title: String,
    content: String,
    user: String,
});

module.exports = mongoose.model("Note", NoteSchema);
