const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    bookId: { type: String, required: true, unique: true },
    name: { type: String, required: true, unique: true },
    author: { type: String, required: true },
    genre: { type: String, required: true },
    quantity: { type: Number, required: true },
    price: { type: Number, required: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "users" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Book", bookSchema);
