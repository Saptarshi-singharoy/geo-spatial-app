import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  email: { type: String, unique: true, required: true },
  passwordHash:{type:String, required: true},
  id: {type: String, required: true},
  phone:{type:String, required: true},
  profilePhotoUrl:{type: String},
  rating_avg:{type: Number},
  location: {
    type: {
      type: String,
      enum: ["Point"],
      required: true,
    },
    coordinates: {
      type: [Number],
      required: true,
      validate: {
        validator: function (coords) {
          return coords.length === 2;
        },
        message:
          "Coordinates should contain two elements (longitude and latitude).",
      },
    },
  },
  collections: [
    {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Book"
    }
  ]
}, {timestamps: true});

userSchema.index({ location: "2dsphere" });

const User = mongoose.model("User", userSchema);
export default User;
