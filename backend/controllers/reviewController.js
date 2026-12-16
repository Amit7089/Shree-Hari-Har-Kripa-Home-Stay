
import mongoose from "mongoose";
import Review from "../models/Review.js";
import Room from "../models/Room.js";
import Booking from "../models/Booking.js";

// CREATE REVIEW
export const createReview = async (req, res) => {
  try {
    const {
      guestName,
      email,
      rating,
      title,
      comment,
      roomId,
      bookingId,
    } = req.body;

    if (
      !guestName?.trim() ||
      !rating ||
      !comment?.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Name, rating and comment are required.",
      });
    }

    const numericRating = Number(rating);

    if (
      !Number.isInteger(numericRating) ||
      numericRating < 1 ||
      numericRating > 5
    ) {
      return res.status(400).json({
        success: false,
        message: "Rating must be between 1 and 5.",
      });
    }

    if (guestName.trim().length > 80 || comment.trim().length > 1000) {
      return res.status(400).json({
        success: false,
        message: "Review details exceed the allowed length.",
      });
    }

    let selectedRoom = null;
    let verified = false;
    let booking = null;

    // VERIFY BOOKING IF BOOKING ID IS PROVIDED
    if (bookingId) {
      if (!mongoose.isValidObjectId(bookingId)) {
        return res.status(400).json({
          success: false,
          message: "Invalid booking reference.",
        });
      }

      booking = await Booking.findById(bookingId);

      if (!booking) {
        return res.status(404).json({
          success: false,
          message: "Booking not found.",
        });
      }

      if (booking.status !== "Confirmed") {
        return res.status(400).json({
          success: false,
          message: "Only confirmed guests can submit verified reviews.",
        });
      }

      if (
        booking.name.trim().toLowerCase() !==
        guestName.trim().toLowerCase()
      ) {
        return res.status(400).json({
          success: false,
          message: "Guest name does not match the booking.",
        });
      }

      const existingReview = await Review.findOne({
        booking: booking._id,
      });

      if (existingReview) {
        return res.status(409).json({
          success: false,
          message: "A review has already been submitted for this booking.",
        });
      }

      verified = true;
    }

    // OPTIONAL ROOM SELECTION
    if (roomId) {
      if (!mongoose.isValidObjectId(roomId)) {
        return res.status(400).json({
          success: false,
          message: "Invalid room reference.",
        });
      }

      selectedRoom = await Room.findById(roomId);

      if (!selectedRoom) {
        return res.status(404).json({
          success: false,
          message: "Room not found.",
        });
      }
    } else if (booking) {
      selectedRoom = await Room.findOne({
        roomId: booking.room,
      });
    }

    const review = await Review.create({
      guestName: guestName.trim(),
      email: email?.trim() || "",
      rating: numericRating,
      title: title?.trim() || "",
      comment: comment.trim(),
      room: selectedRoom?._id || null,
      roomName: selectedRoom?.name || booking?.roomName || "",
      booking: booking?._id || null,
      isVerified: verified,
      status: "Pending",
    });

    return res.status(201).json({
      success: true,
      message: "Review submitted successfully. It will appear after approval.",
      review,
    });
  } catch (error) {
    console.error("Create Review Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to submit review.",
    });
  }
};

// GET APPROVED REVIEWS - PUBLIC
export const getApprovedReviews = async (req, res) => {
  try {
    const reviews = await Review.find({
      status: "Approved",
    })
      .sort({ createdAt: -1 })
      .limit(100)
      .select("-email -booking");

    const stats = await Review.aggregate([
      {
        $match: {
          status: "Approved",
        },
      },
      {
        $group: {
          _id: null,
          averageRating: { $avg: "$rating" },
          totalReviews: { $sum: 1 },
        },
      },
    ]);

    return res.status(200).json({
      success: true,
      total: reviews.length,
      stats: {
        averageRating: stats[0]
          ? Number(stats[0].averageRating.toFixed(1))
          : 0,
        totalReviews: stats[0]?.totalReviews || 0,
      },
      reviews,
    });
  } catch (error) {
    console.error("Get Reviews Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch reviews.",
    });
  }
};

// GET ALL REVIEWS - ADMIN
export const getAllReviews = async (req, res) => {
  try {
    const reviews = await Review.find()
      .populate("room", "name roomId")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      total: reviews.length,
      reviews,
    });
  } catch (error) {
    console.error("Get All Reviews Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch reviews.",
    });
  }
};

// UPDATE REVIEW STATUS - ADMIN
export const updateReviewStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = [
      "Pending",
      "Approved",
      "Rejected",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid review status.",
      });
    }

    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid review ID.",
      });
    }

    const review = await Review.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!review) {
      return res.status(404).json({
        success: false,
        message: "Review not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Review status updated successfully.",
      review,
    });
  } catch (error) {
    console.error("Update Review Status Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to update review status.",
    });
  }
};

// DELETE REVIEW - ADMIN
export const deleteReview = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid review ID.",
      });
    }

    const review = await Review.findByIdAndDelete(req.params.id);

    if (!review) {
      return res.status(404).json({
        success: false,
        message: "Review not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Review deleted successfully.",
    });
  } catch (error) {
    console.error("Delete Review Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to delete review.",
    });
  }
};
