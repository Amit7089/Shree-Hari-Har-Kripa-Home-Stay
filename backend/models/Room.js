import mongoose from "mongoose";

const roomSchema = new mongoose.Schema(
  {
    roomId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    subtitle: {
      type: String,
      default: "",
    },
    description: {
      type: String,
      required: true,
    },
    longDescription: {
      type: String,
      default: "",
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    guests: {
      type: String,
      default: "2 Guests",
    },
    maxGuests: {
      type: Number,
      default: 2,
      min: 1,
    },
    beds: {
      type: String,
      default: "1 Double Bed",
    },
    badge: {
      type: String,
      default: "",
    },
    size: {
      type: String,
      default: "",
    },
    category: {
      type: String,
      enum: ["balcony", "vaibhav", "standard"],
      required: true,
      trim: true,
    },
    images: {
      type: [String],
      default: [],
    },
    imagePublicIds: {
      type: [String],
      default: [],
    },
    facilities: {
      type: [{ name: String }],
      default: [],
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true },
);

const Room = mongoose.model("Room", roomSchema);

export default Room;
