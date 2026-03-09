import mongoose from "mongoose";

const listingSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  bookId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Book",
    required: true
  },

  listingImagesUrl: {
    type: [String]
  },

  listingType: {
    type: String,
    enum: ["sell", "rent", "exchange"],
    required: true
  },

  condition: {
    type: String,
    enum: ["new", "good", "worn"],
    required: true
  },

  price: {
    type: Number,
    default: null
  },

  rentPerDay: {
    type: Number,
    default: null
  },

  status: {
    type: String,
    enum: ["active", "reserved", "completed"],
    default: "active"
  },

  location: {
    latitude: {
      type: Number,
      required: true
    },
    longitude: {
      type: Number,
      required: true
    }
  },

  created_at: {
    type: Date,
    default: Date.now
  }
},{timestamps: true});

module.exports = mongoose.model("Listing", listingSchema);