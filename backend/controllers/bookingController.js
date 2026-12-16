
import mongoose from "mongoose";
import Booking from "../models/Booking.js";
import Room from "../models/Room.js";

// Generate a unique booking ID
const generateBookingId = () => {
  return `SHHK-${Date.now()}-${Math.floor(
    1000 + Math.random() * 9000
  )}`;
};

// CREATE BOOKING
export const createBooking = async (req, res) => {
  try {
    const {
      name,
      phone,
      email,
      gender,
      nationality,
      country,
      address,
      city,
      state,
      pincode,
      idType,
      idLastFour,
      room,
      adults,
      children,
      checkIn,
      checkOut,
      arrivalTime,
      purpose,
      specialRequest,
    } = req.body;

    // 1. REQUIRED FIELD VALIDATION
    if (
      !name?.trim() ||
      !phone ||
      !room ||
      !checkIn ||
      !checkOut ||
      adults === undefined
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required booking details.",
      });
    }

    // 2. VALIDATE PHONE NUMBER
    if (!/^[6-9]\d{9}$/.test(String(phone))) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid 10-digit Indian mobile number.",
      });
    }

    // 3. FIND ROOM FROM MONGODB
    const roomConditions = [
      { roomId: String(room).trim() },
    ];

    if (mongoose.isValidObjectId(room)) {
      roomConditions.push({
        _id: new mongoose.Types.ObjectId(room),
      });
    }

    const selectedRoom = await Room.findOne({
      $or: roomConditions,
    });

    if (!selectedRoom) {
      return res.status(404).json({
        success: false,
        message: "Selected room was not found. Please choose another room.",
      });
    }

    if (!selectedRoom.isAvailable) {
      return res.status(400).json({
        success: false,
        message: "This room is currently unavailable.",
      });
    }

    // 4. VALIDATE DATES
    const startDate = new Date(`${checkIn}T00:00:00.000Z`);
    const endDate = new Date(`${checkOut}T00:00:00.000Z`);

    if (
      Number.isNaN(startDate.getTime()) ||
      Number.isNaN(endDate.getTime()) ||
      endDate <= startDate
    ) {
      return res.status(400).json({
        success: false,
        message: "Check-out date must be after check-in date.",
      });
    }

    // 5. CALCULATE TOTAL NIGHTS
    const totalNights = Math.round(
      (endDate.getTime() - startDate.getTime()) /
        (1000 * 60 * 60 * 24)
    );

    // 6. VALIDATE GUEST DETAILS
    const adultCount = Number(adults);
    const childCount = Number(children ?? 0);
    const totalGuests = adultCount + childCount;

    if (
      !Number.isInteger(adultCount) ||
      adultCount < 1 ||
      !Number.isInteger(childCount) ||
      childCount < 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide valid guest details.",
      });
    }

    if (
      Number.isFinite(selectedRoom.maxGuests) &&
      totalGuests > selectedRoom.maxGuests
    ) {
      return res.status(400).json({
        success: false,
        message: `This room allows a maximum of ${selectedRoom.maxGuests} guests.`,
      });
    }

    // 7. GET REAL PRICE FROM DATABASE
    const actualPrice = Number(selectedRoom.price);

    if (!Number.isFinite(actualPrice) || actualPrice < 0) {
      return res.status(400).json({
        success: false,
        message: "Room price is not configured correctly.",
      });
    }

    const estimatedTotal = actualPrice * totalNights;

    // 8. GENERATE BOOKING ID
    const bookingId = generateBookingId();

    // 9. SAVE BOOKING
    const booking = await Booking.create({
      bookingId,

      name: name.trim(),
      phone: String(phone),
      email: email?.trim() || "",
      gender: gender || "",
      nationality: nationality || "Indian",
      country: country?.trim() || "",
      address: address?.trim() || "",
      city: city || "",
      state: state || "",
      pincode: pincode || "",

      idType: idType || "",
      idLastFour: idLastFour || "",

      room: selectedRoom.roomId || selectedRoom._id.toString(),
      roomName: selectedRoom.name,
      pricePerNight: actualPrice,

      adults: adultCount,
      children: childCount,

      checkIn: startDate,
      checkOut: endDate,
      arrivalTime: arrivalTime || "",
      purpose: purpose || "",
      specialRequest: specialRequest?.trim() || "",

      totalNights,
      estimatedTotal,
    });

    return res.status(201).json({
      success: true,
      message: "Booking enquiry submitted successfully!",
      booking,
    });

  } catch (error) {
    console.error("Create Booking Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to submit booking enquiry.",
    });
  }
};

// GET ALL BOOKINGS
export const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      total: bookings.length,
      bookings,
    });

  } catch (error) {
    console.error("Get Bookings Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch bookings.",
    });
  }
};

// UPDATE BOOKING STATUS
export const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = [
      "Pending",
      "Confirmed",
      "Cancelled",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking status.",
      });
    }

    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking ID.",
      });
    }

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      {
        returnDocument: "after",
        runValidators: true,
      }
    );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Booking status updated successfully.",
      booking,
    });

  } catch (error) {
    console.error("Update Booking Status Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to update booking status.",
    });
  }
};
