import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
  id: {type: String},
  title: {type: String},
  author:{type: String},
  genre: {type: String},
  isbn: {type: String},
  description: {type: String},
  images:{type: [String]}
}, {timestamps: true});

bookSchema.index({ title: 1, author: 1 });
bookSchema.index({ title: 1 });

const Book = mongoose.model("Book", bookSchema);
export default Book;
