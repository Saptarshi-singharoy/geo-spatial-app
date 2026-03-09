import mongoose from "mongoose";

const rentSchema = new mongoose.Schema({
  id: { type: String, required: true },
  listingId: {
          type: mongoose.Schema.Types.ObjectId,
      ref: "Listing",

  },
  renter: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  startDate: {
    type: Date,
    required: true,
  },
  endDate: {
    type: Date,
    required: true,
  },
  totalPrice: Number,
},{timestamps: true});

const Rent = mongoose.model("Rent", rentSchema);
export default Rent;
