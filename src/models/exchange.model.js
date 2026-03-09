import mongoose from "mongoose";

const exchangeSchema = new mongoose.Schema({
  id: { type: String, required: true },
  listingId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Listing",
  },
  exchangedFrom: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  exchangedFromBook: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Book",
  },
  exchangedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  exchangedToBook: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Book",
  },
  date: Date,
},{timestamps: true});

const Exchange = mongoose.model("Exchange", exchangeSchema);

export default Exchange;
