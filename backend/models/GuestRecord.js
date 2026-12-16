
import mongoose from "mongoose";

const guestRecordSchema = new mongoose.Schema(
  {
    // Related booking
    booking: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Booking",
      required: true,
      index: true,
    },

    bookingId: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },

    // Guest information
    fullName: {
      type: String,
      required: [true, "Guest name is required"],
      trim: true,
      maxlength: 120,
    },

    age: {
      type: Number,
      required: true,
      min: 0,
      max: 120,
    },

    gender: {
      type: String,
      enum: ["Male", "Female", "Other"],
      required: true,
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

    phone: {
      type: String,
      trim: true,
      default: "",
    },

    email: {
      type: String,
      trim: true,
      lowercase: true,
      default: "",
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

    // ID proof metadata (never store public image URLs)
    idProofType: {
      type: String,
      enum: [
        "Aadhaar",
        "Passport",
        "Voter ID",
        "Driving Licence",
        "Other",
      ],
      required: true,
    },

    idLastFour: {
      type: String,
      trim: true,
      maxlength: 4,
      default: "",
    },

    // GridFS file IDs for encrypted documents
    documents: {
      frontFileId: {
        type: mongoose.Schema.Types.ObjectId,
        default: null,
      },
      backFileId: {
        type: mongoose.Schema.Types.ObjectId,
        default: null,
      },
    },

    ownerNotes: {
      type: String,
      trim: true,
      maxlength: 1000,
      default: "",
    },

    registeredBy: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

guestRecordSchema.index({ booking: 1, createdAt: -1 });
guestRecordSchema.index({ fullName: "text", bookingId: "text" });

const GuestRecord = mongoose.model("GuestRecord", guestRecordSchema);

export default GuestRecord;
