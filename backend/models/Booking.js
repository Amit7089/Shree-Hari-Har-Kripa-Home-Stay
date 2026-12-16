
import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    // Unique Booking ID
    bookingId: {
      type: String,
      unique: true,
      required: true,
      trim: true,
    },

    // Guest Details
    name: {
      type: String,
      required: [true, "Guest name is required"],
      trim: true,
    },

    phone: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
    },

    email: {
      type: String,
      trim: true,
      lowercase: true,
      default: "",
    },

    gender: {
      type: String,
      enum: ["Male", "Female", "Other", ""],
      default: "",
    },

    nationality: {
      type: String,
      enum: ["Indian", "Foreign National"],
      default: "Indian",
    },

    country: {
      type: String,
      trim: true,
      default: "India",
    },

    address: {
      type: String,
      trim: true,
      default: "",
    },

    city: {
      type: String,
      trim: true,
      default: "",
    },

    state: {
      type: String,
      trim: true,
      default: "",
    },

    pincode: {
      type: String,
      trim: true,
      default: "",
    },

    idType: {
      type: String,
      trim: true,
      default: "",
    },

    idLastFour: {
      type: String,
      trim: true,
      maxlength: 4,
      default: "",
    },

    // Room Details
    room: {
      type: String,
      required: [true, "Room selection is required"],
    },

    roomName: {
      type: String,
      required: true,
    },

    pricePerNight: {
      type: Number,
      required: true,
      min: 0,
    },

    // Guest Count
    adults: {
      type: Number,
      required: true,
      min: 1,
    },

    children: {
      type: Number,
      default: 0,
      min: 0,
    },

    // Stay Details
    checkIn: {
      type: Date,
      required: true,
    },

    checkOut: {
      type: Date,
      required: true,
    },

    arrivalTime: {
      type: String,
      default: "",
    },

    purpose: {
      type: String,
      default: "",
    },

    specialRequest: {
      type: String,
      default: "",
    },

    // Booking Management
    totalNights: {
      type: Number,
      required: true,
      min: 1,
    },

    estimatedTotal: {
      type: Number,
      required: true,
      min: 0,
    },

    status: {
      type: String,
      enum: ["Pending", "Confirmed", "Cancelled"],
      default: "Pending",
    },
  },
  {
    timestamps: true,
  }
);

const Booking = mongoose.model("Booking", bookingSchema);

export default Booking;
